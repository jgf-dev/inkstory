/**
 * Pure PR subsystem documentation drift analyzer.
 *
 * Uses `docs/docs-map.json` to map changed source files to their owning docs
 * and formats a single sticky PR comment body.
 */

import type { DocsMapConfig } from "./docs-check-lib";

export const DRIFT_COMMENT_MARKER = "<!-- inkstory-docs-drift -->";

export interface SubsystemDriftEntry {
  name: string;
  triggeredBy: string[];
  docs: string[];
  updatedDocs: string[];
}

export interface DriftReport {
  covered: SubsystemDriftEntry[];
  needsReview: SubsystemDriftEntry[];
}

function normalize(filePath: string): string {
  const posix = filePath.replace(/\\/g, "/");
  return posix.startsWith("./") ? posix.slice(2) : posix;
}

/**
 * Matches a single path segment against a glob segment supporting `*` and `?`
 * without regex compilation or backtracking.
 */
function matchSegment(segment: string, pattern: string): boolean {
  let s = 0;
  let p = 0;
  let starIdx = -1;
  let matchIdx = 0;

  while (s < segment.length) {
    if (p < pattern.length && (pattern[p] === "?" || pattern[p] === segment[s])) {
      s += 1;
      p += 1;
    } else if (p < pattern.length && pattern[p] === "*") {
      starIdx = p;
      matchIdx = s;
      p += 1;
    } else if (starIdx !== -1) {
      p = starIdx + 1;
      matchIdx += 1;
      s = matchIdx;
    } else {
      return false;
    }
  }

  while (p < pattern.length && pattern[p] === "*") {
    p += 1;
  }

  return p === pattern.length;
}

/**
 * Segment-based glob matcher supporting exact paths, `*`, `?`, and `**`.
 * Uses iterative segment DP so matching is strictly polynomial (no ReDoS).
 */
export function matchGlob(filePath: string, pattern: string): boolean {
  const pathSegments = normalize(filePath).split("/");
  const patternSegments = normalize(pattern).split("/");
  const n = pathSegments.length;
  const m = patternSegments.length;

  const dp: boolean[][] = Array.from({ length: n + 1 }, () =>
    Array.from({ length: m + 1 }, () => false),
  );
  dp[0]![0] = true;

  for (let j = 1; j <= m; j += 1) {
    if (patternSegments[j - 1] === "**") {
      dp[0]![j] = dp[0]![j - 1]!;
    }
  }

  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      const pat = patternSegments[j - 1]!;
      if (pat === "**") {
        dp[i]![j] = dp[i]![j - 1]! || dp[i - 1]![j]!;
      } else if (matchSegment(pathSegments[i - 1]!, pat)) {
        dp[i]![j] = dp[i - 1]![j - 1]!;
      }
    }
  }

  return dp[n]![m]!;
}

/** Classifies impacted subsystems as `covered` or `needsReview` based on changed files. */
export function analyzeDocsDrift(changedFiles: readonly string[], map: DocsMapConfig): DriftReport {
  const normalized = [...new Set(changedFiles.map(normalize).filter(Boolean))].sort();
  const changedSet = new Set(normalized);
  const covered: SubsystemDriftEntry[] = [];
  const needsReview: SubsystemDriftEntry[] = [];

  for (const mapping of map.mappings) {
    const triggeredBy = normalized.filter((filePath) =>
      mapping.codeGlobs.some((glob) => matchGlob(filePath, glob)),
    );
    if (triggeredBy.length === 0) continue;

    const updatedDocs = mapping.docs.filter((docPath) => changedSet.has(normalize(docPath)));
    const entry: SubsystemDriftEntry = {
      name: mapping.name,
      triggeredBy,
      docs: [...mapping.docs],
      updatedDocs,
    };

    if (updatedDocs.length > 0) {
      covered.push(entry);
    } else {
      needsReview.push(entry);
    }
  }

  return { covered, needsReview };
}

function formatFileSample(files: readonly string[], limit = 3): string {
  const shown = files.slice(0, limit).map((file) => `\`${file}\``);
  if (files.length <= limit) return shown.join(", ");
  return `${shown.join(", ")} (+${files.length - limit} more)`;
}

/** Renders the sticky PR comment Markdown body for `docs-drift.yml`. */
export function formatDriftComment(
  report: DriftReport,
  options: { noDocsNeeded?: boolean } = {},
): string {
  const lines: string[] = [DRIFT_COMMENT_MARKER];

  if (options.noDocsNeeded) {
    lines.push(
      "### Documentation Check",
      "",
      "Marked with `no-docs-needed` — subsystem documentation drift checks are skipped for this PR.",
    );
    return lines.join("\n");
  }

  if (report.needsReview.length === 0) {
    lines.push("### Documentation Check", "");
    if (report.covered.length === 0) {
      lines.push("No mapped architectural subsystems were changed in this PR.");
    } else {
      lines.push(
        `All ${report.covered.length} impacted subsystem(s) have companion doc updates in this PR:`,
      );
      for (const entry of report.covered) {
        lines.push(`- **${entry.name}**: updated ${formatFileSample(entry.updatedDocs, 5)}`);
      }
    }
    return lines.join("\n");
  }

  lines.push(
    "### Documentation Review Suggested",
    "",
    "This PR changes files mapped in `docs/docs-map.json` without updating their companion docs or diagrams:",
    "",
    "| Subsystem | Changed files | Docs to review |",
    "| --- | --- | --- |",
  );

  for (const entry of report.needsReview) {
    lines.push(
      `| **${entry.name}** | ${formatFileSample(entry.triggeredBy)} | ${entry.docs.map((doc) => `\`${doc}\``).join(", ")} |`,
    );
  }

  if (report.covered.length > 0) {
    lines.push("", "Already updated in this PR:");
    for (const entry of report.covered) {
      lines.push(`- **${entry.name}**: ${formatFileSample(entry.updatedDocs, 5)}`);
    }
  }

  lines.push(
    "",
    "**Next steps (non-blocking):**",
    "- Run the `sync-docs` skill locally (`.agents/skills/sync-docs/SKILL.md`), or comment `/oc sync-docs` on this PR to audit changed source files against the mapped docs and Mermaid diagrams.",
    "- Run `bun run docs:check` to verify links, paths, Mermaid syntax, and schema/API/Craft-tool parity.",
    "- Add the `no-docs-needed` label if this change does not affect behavior, APIs, schema, or architecture.",
  );

  return lines.join("\n");
}
