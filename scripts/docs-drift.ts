/**
 * PR subsystem documentation drift CLI (`bun run docs:drift`).
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import type { DocsMapConfig } from "./docs-check-lib";
import { analyzeDocsDrift, formatDriftComment } from "./docs-drift-lib";

interface CliOptions {
  base: string;
  head: string;
  json: boolean;
  markdown: boolean;
  strict: boolean;
  noDocsNeeded: boolean;
}

function parseArgs(argv: readonly string[]): CliOptions {
  const options: CliOptions = {
    base: "origin/main",
    head: "HEAD",
    json: false,
    markdown: false,
    strict: false,
    noDocsNeeded: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]!;
    if (arg === "--base" && argv[i + 1]) {
      options.base = argv[i + 1]!;
      i += 1;
    } else if (arg === "--head" && argv[i + 1]) {
      options.head = argv[i + 1]!;
      i += 1;
    } else if (arg === "--json") {
      options.json = true;
    } else if (arg === "--markdown") {
      options.markdown = true;
    } else if (arg === "--strict") {
      options.strict = true;
    } else if (arg === "--no-docs-needed") {
      options.noDocsNeeded = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return options;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const mapPath = path.join(process.cwd(), "docs/docs-map.json");
  const docsMap = JSON.parse(fs.readFileSync(mapPath, "utf8")) as DocsMapConfig;

  const diffOutput = execFileSync(
    "git",
    ["diff", "--name-only", `${options.base}...${options.head}`],
    { encoding: "utf8" },
  );
  const changedFiles = diffOutput
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const report = analyzeDocsDrift(changedFiles, docsMap);

  if (options.json) {
    console.log(JSON.stringify({ ...report, noDocsNeeded: options.noDocsNeeded }, null, 2));
  } else if (options.markdown) {
    console.log(formatDriftComment(report, { noDocsNeeded: options.noDocsNeeded }));
  } else {
    console.log(
      `docs:drift (${options.base}...${options.head}): ${report.needsReview.length} subsystem(s) need review, ${report.covered.length} covered`,
    );
    for (const entry of report.needsReview) {
      console.log(
        `  [needs-review] ${entry.name}: ${entry.triggeredBy.join(", ")} -> check ${entry.docs.join(", ")}`,
      );
    }
    for (const entry of report.covered) {
      console.log(`  [covered] ${entry.name}: updated ${entry.updatedDocs.join(", ")}`);
    }
  }

  if (options.strict && !options.noDocsNeeded && report.needsReview.length > 0) {
    process.exit(1);
  }
}

main();
