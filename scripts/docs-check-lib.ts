/**
 * Deterministic documentation & Mermaid validator library.
 *
 * Pure validation rules are kept separate from filesystem traversal so every
 * rule is fast to unit-test under `bun run test:no-db`.
 */

import fs from "node:fs";
import path from "node:path";

export interface DocsCheckIssue {
  rule: string;
  file: string;
  line?: number;
  message: string;
}

export interface DocsMapping {
  name: string;
  codeGlobs: string[];
  docs: string[];
}

export interface DocsMapConfig {
  indexedDocsDir: string;
  ignoredDocsPaths: string[];
  indexFile: string;
  checkedMarkdownFiles: string[];
  mappings: DocsMapping[];
}

export interface MarkdownFile {
  /** Repo-relative POSIX path. */
  path: string;
  content: string;
}

const MAX_BRACE_EXPANSIONS = 100;

const ALLOWED_MERMAID_TYPES = [
  "graph",
  "flowchart",
  "sequenceDiagram",
  "erDiagram",
  "stateDiagram-v2",
  "stateDiagram",
  "classDiagram",
] as const;

const MERMAID_BLOCK_OPENER_RE = /^\s*(subgraph|alt|opt|loop|par|critical|break|rect)\b/;
const MERMAID_BLOCK_CLOSER_RE = /^\s*end\s*$/;
const MERMAID_HTML_TAG_RE = /<\/?[a-zA-Z_][a-zA-Z0-9_-]*>/;
const MARKDOWN_LINK_RE = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const BACKTICK_PATH_RE =
  /`((?:(?:src|prisma|scripts|docs|tests|\.github|\.agents)\/[^`\s]+)|(?:cloudflare|vite|prisma|playwright)\.config\.ts)`/g;
const FENCE_OPEN_RE = /^(\s*)(`{3,}|~{3,})(.*)$/;

const REPO_MODEL_RE = /^\s*model\s+([A-Za-z0-9_]+)\s*\{/gm;
const REPO_ENUM_RE = /^\s*native_enum\s+([A-Za-z0-9_]+)\s*\{/gm;

/** Normalizes a path to POSIX separators without a leading `./`. */
export function normalizeRepoPath(filePath: string): string {
  const posix = path.posix.normalize(filePath.replace(/\\/g, "/"));
  return posix.startsWith("./") ? posix.slice(2) : posix;
}

/**
 * Iteratively expands `{a,b}` brace groups (including empty alternatives like
 * `import{,/preview}` and nested groups), capped to prevent runaway expansion.
 */
export function expandBraces(pattern: string): string[] {
  const queue: string[] = [pattern];
  const results: string[] = [];

  while (queue.length > 0 && results.length < MAX_BRACE_EXPANSIONS) {
    const current = queue.shift()!;
    const match = current.match(/\{([^{}]+)\}/);
    if (!match || match.index === undefined) {
      results.push(current);
      continue;
    }

    const prefix = current.slice(0, match.index);
    const suffix = current.slice(match.index + match[0].length);
    const options = match[1]!.split(",");
    for (const option of options) {
      if (queue.length + results.length >= MAX_BRACE_EXPANSIONS) break;
      queue.push(`${prefix}${option}${suffix}`);
    }
  }

  return results;
}

/** Replaces lines inside fenced code blocks with empty lines while keeping line numbers intact. */
function stripFencedCodeBlocks(markdown: string): string[] {
  const lines = markdown.split(/\r?\n/);
  const output: string[] = [];
  let activeFence: { char: string; length: number } | null = null;

  for (const line of lines) {
    if (!activeFence) {
      const open = line.match(FENCE_OPEN_RE);
      if (open) {
        activeFence = { char: open[2]![0]!, length: open[2]!.length };
        output.push("");
        continue;
      }
      output.push(line);
      continue;
    }

    output.push("");
    const trimmed = line.trimStart();
    if (
      trimmed.startsWith(activeFence.char.repeat(activeFence.length)) &&
      trimmed.slice(activeFence.length).replaceAll(activeFence.char, "").trim() === ""
    ) {
      activeFence = null;
    }
  }

  return output;
}

/** Validates relative Markdown links resolve to existing files or directories. */
export function checkMarkdownLinks(
  files: readonly MarkdownFile[],
  exists: (relPath: string) => boolean,
): DocsCheckIssue[] {
  const issues: DocsCheckIssue[] = [];

  for (const file of files) {
    const baseDir = path.posix.dirname(file.path);
    const lines = stripFencedCodeBlocks(file.content);

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i]!;
      MARKDOWN_LINK_RE.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = MARKDOWN_LINK_RE.exec(line)) !== null) {
        const rawTarget = match[1]!;
        if (
          rawTarget.startsWith("http://") ||
          rawTarget.startsWith("https://") ||
          rawTarget.startsWith("mailto:") ||
          rawTarget.startsWith("#") ||
          rawTarget.startsWith("conversation://")
        ) {
          continue;
        }

        const pathPart = rawTarget.split("#", 1)[0]!;
        if (!pathPart) continue;
        const resolved = normalizeRepoPath(
          pathPart.startsWith("/") ? pathPart.slice(1) : path.posix.join(baseDir, pathPart),
        );
        if (!exists(resolved)) {
          issues.push({
            rule: "broken-link",
            file: file.path,
            line: i + 1,
            message: `Broken relative link "${rawTarget}" (resolved to "${resolved}")`,
          });
        }
      }
    }
  }

  return issues;
}

/** Validates backticked repository file paths resolve on disk (supporting brace expansion and globs). */
export function checkBacktickRepoPaths(
  files: readonly MarkdownFile[],
  exists: (relPath: string) => boolean,
): DocsCheckIssue[] {
  const issues: DocsCheckIssue[] = [];

  for (const file of files) {
    const lines = stripFencedCodeBlocks(file.content);

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i]!;
      BACKTICK_PATH_RE.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = BACKTICK_PATH_RE.exec(line)) !== null) {
        const raw = match[1]!.replace(/[.,:;)]+$/, "");
        if (raw.includes("<") || raw.includes(">") || raw.includes("...")) {
          continue;
        }

        for (const expanded of expandBraces(raw)) {
          if (expanded.includes("*")) {
            const prefix = expanded.split("*", 1)[0]!.replace(/\/+$/, "");
            if (prefix && !exists(prefix)) {
              issues.push({
                rule: "missing-path",
                file: file.path,
                line: i + 1,
                message: `Referenced glob parent path "${prefix}" (from \`${raw}\`) does not exist`,
              });
            }
            continue;
          }

          const normalized = normalizeRepoPath(expanded);
          if (!exists(normalized)) {
            issues.push({
              rule: "missing-path",
              file: file.path,
              line: i + 1,
              message: `Referenced path \`${raw}\` (expanded to "${normalized}") does not exist`,
            });
          }
        }
      }
    }
  }

  return issues;
}

/** Validates Mermaid fenced blocks for supported diagram types, raw HTML tags, and balanced blocks. */
export function checkMermaidBlocks(files: readonly MarkdownFile[]): DocsCheckIssue[] {
  const issues: DocsCheckIssue[] = [];

  for (const file of files) {
    const lines = file.content.split(/\r?\n/);
    let inMermaid = false;
    let fenceLen = 0;
    let startLine = 0;
    let blockLines: Array<{ line: number; text: string }> = [];

    const validateBlock = () => {
      const firstMeaningful = blockLines.find((entry) => {
        const trimmed = entry.text.trim();
        return trimmed.length > 0 && !trimmed.startsWith("%%");
      });

      if (!firstMeaningful) {
        issues.push({
          rule: "mermaid-empty",
          file: file.path,
          line: startLine,
          message: "Mermaid diagram block is empty",
        });
        return;
      }

      const firstTrimmed = firstMeaningful.text.trim();
      const validType = ALLOWED_MERMAID_TYPES.some(
        (type) => firstTrimmed === type || firstTrimmed.startsWith(`${type} `),
      );
      if (!validType) {
        issues.push({
          rule: "mermaid-type",
          file: file.path,
          line: firstMeaningful.line,
          message: `Unsupported Mermaid diagram header "${firstTrimmed}"`,
        });
      }

      const stack: Array<{ keyword: string; line: number }> = [];
      for (const entry of blockLines) {
        const trimmed = entry.text.trim();
        if (trimmed.startsWith("%%")) continue;

        if (MERMAID_HTML_TAG_RE.test(entry.text)) {
          issues.push({
            rule: "mermaid-html-tag",
            file: file.path,
            line: entry.line,
            message: `Raw HTML-like tag in Mermaid label may be stripped by GitHub sanitizer: ${trimmed}`,
          });
        }

        const opener = entry.text.match(MERMAID_BLOCK_OPENER_RE);
        if (opener) {
          stack.push({ keyword: opener[1]!, line: entry.line });
          continue;
        }

        if (MERMAID_BLOCK_CLOSER_RE.test(entry.text)) {
          if (stack.length === 0) {
            issues.push({
              rule: "mermaid-unbalanced",
              file: file.path,
              line: entry.line,
              message: "Unexpected `end` with no matching Mermaid block opener",
            });
          } else {
            stack.pop();
          }
        }
      }

      for (const unclosed of stack) {
        issues.push({
          rule: "mermaid-unbalanced",
          file: file.path,
          line: unclosed.line,
          message: `Unclosed Mermaid \`${unclosed.keyword}\` block (missing \`end\`)`,
        });
      }
    };

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i]!;
      if (!inMermaid) {
        const open = line.match(/^(\s*)(`{3,})\s*mermaid\s*$/);
        if (open) {
          inMermaid = true;
          fenceLen = open[2]!.length;
          startLine = i + 1;
          blockLines = [];
        }
        continue;
      }

      const trimmed = line.trimStart();
      if (
        trimmed.startsWith("`".repeat(fenceLen)) &&
        trimmed.slice(fenceLen).replaceAll("`", "").trim() === ""
      ) {
        validateBlock();
        inMermaid = false;
        continue;
      }

      blockLines.push({ line: i + 1, text: line });
    }

    if (inMermaid) {
      issues.push({
        rule: "mermaid-unclosed-fence",
        file: file.path,
        line: startLine,
        message: "Unclosed ```mermaid code fence",
      });
    }
  }

  return issues;
}

/** Extracts model and `native_enum` names from `prisma/contract.prisma`. */
export function extractPrismaEntities(prismaSource: string): { models: string[]; enums: string[] } {
  const models: string[] = [];
  const enums: string[] = [];

  REPO_MODEL_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = REPO_MODEL_RE.exec(prismaSource)) !== null) {
    models.push(match[1]!);
  }

  REPO_ENUM_RE.lastIndex = 0;
  while ((match = REPO_ENUM_RE.exec(prismaSource)) !== null) {
    enums.push(match[1]!);
  }

  return { models, enums };
}

/** Extracts expanded concrete `/api/...` routes listed under `## REST API overview` in `README.md`. */
export function extractDocumentedApiRoutes(readmeSource: string): string[] {
  const marker = "## REST API overview";
  const start = readmeSource.indexOf(marker);
  if (start === -1) return [];

  const rest = readmeSource.slice(start + marker.length);
  const nextSection = rest.indexOf("\n## ");
  const section = nextSection === -1 ? rest : rest.slice(0, nextSection);

  const routes = new Set<string>();
  const re = /`(\/api\/[^`\s]+)`/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(section)) !== null) {
    const raw = match[1]!;
    if (raw.includes("*")) continue;
    for (const expanded of expandBraces(raw)) {
      routes.add(expanded);
    }
  }

  return [...routes].sort();
}

/** Extracts tool IDs from `export const CRAFT_TOOL_IDS = [...] as const;` in `src/lib/craft/tools.ts`. */
export function extractCraftToolIds(toolsSource: string): string[] {
  const match = toolsSource.match(
    /export\s+const\s+CRAFT_TOOL_IDS\s*=\s*\[([\s\S]*?)\]\s*as\s+const/,
  );
  if (!match) return [];

  const ids: string[] = [];
  const idRe = /["']([a-z0-9_]+)["']/g;
  let idMatch: RegExpExecArray | null;
  while ((idMatch = idRe.exec(match[1]!)) !== null) {
    ids.push(idMatch[1]!);
  }
  return ids;
}

export interface StructuralParityInput {
  docsMap: DocsMapConfig;
  prismaSource: string;
  actualApiRoutes: readonly string[];
  craftToolIds: readonly string[];
  topLevelDocFiles: readonly string[];
  docsByPath: ReadonlyMap<string, string>;
  exists: (relPath: string) => boolean;
}

function lineNumberAt(text: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function checkCitedCounts(
  docsByPath: ReadonlyMap<string, string>,
  expected: { models: number; enums: number; apiRoutes: number },
): DocsCheckIssue[] {
  const issues: DocsCheckIssue[] = [];
  const filesToCheck = [
    "README.md",
    "ARCHITECTURE.md",
    "docs/README.md",
    "docs/runtime-and-data.md",
  ];

  const checks: Array<{ regex: RegExp; expected: number; label: string }> = [
    { regex: /\b(\d+)\s+models\b/g, expected: expected.models, label: "Prisma models" },
    {
      regex: /\b(\d+)\s+(?:`native_enum`\s+types|enums)\b/g,
      expected: expected.enums,
      label: "Prisma enums",
    },
    {
      regex: /\b(\d+)\s+(?:API\s+)?route\s+handler(?:s|\s+files)\b/gi,
      expected: expected.apiRoutes,
      label: "API route handlers",
    },
  ];

  for (const filePath of filesToCheck) {
    const content = docsByPath.get(filePath);
    if (!content) continue;

    for (const check of checks) {
      check.regex.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = check.regex.exec(content)) !== null) {
        const cited = Number(match[1]);
        if (cited !== check.expected) {
          issues.push({
            rule: "stale-count",
            file: filePath,
            line: lineNumberAt(content, match.index),
            message: `Cited ${cited} ${check.label}, but repository has ${check.expected}`,
          });
        }
      }
    }
  }

  return issues;
}

/** Validates structural parity across Prisma schema, API routes, Craft tools, docs index, and docs map. */
export function checkStructuralParity(input: StructuralParityInput): DocsCheckIssue[] {
  const issues: DocsCheckIssue[] = [];
  const { models, enums } = extractPrismaEntities(input.prismaSource);

  const runtimeDoc = input.docsByPath.get("docs/runtime-and-data.md") ?? "";
  const archDoc = input.docsByPath.get("ARCHITECTURE.md") ?? "";
  const readmeDoc = input.docsByPath.get("README.md") ?? "";
  const aiDoc = input.docsByPath.get("docs/ai-prompts-and-craft.md") ?? "";
  const indexDoc = input.docsByPath.get(input.docsMap.indexFile) ?? "";

  for (const model of models) {
    if (!runtimeDoc.includes(model)) {
      issues.push({
        rule: "prisma-model-undocumented",
        file: "docs/runtime-and-data.md",
        message: `Prisma model \`${model}\` is missing from docs/runtime-and-data.md`,
      });
    }
    if (!archDoc.includes(model)) {
      issues.push({
        rule: "prisma-model-undocumented",
        file: "ARCHITECTURE.md",
        message: `Prisma model \`${model}\` is missing from ARCHITECTURE.md`,
      });
    }
  }

  for (const enumName of enums) {
    if (!runtimeDoc.includes(enumName)) {
      issues.push({
        rule: "prisma-enum-undocumented",
        file: "docs/runtime-and-data.md",
        message: `Prisma native_enum \`${enumName}\` is missing from docs/runtime-and-data.md`,
      });
    }
  }

  const actualSet = new Set(input.actualApiRoutes);
  const documentedRoutes = extractDocumentedApiRoutes(readmeDoc);
  const documentedSet = new Set(documentedRoutes);

  for (const route of [...actualSet].sort()) {
    if (!documentedSet.has(route)) {
      issues.push({
        rule: "api-route-undocumented",
        file: "README.md",
        message: `API route \`${route}\` exists in src/app/api/ but is missing from README.md REST API overview`,
      });
    }
  }

  for (const route of [...documentedSet].sort()) {
    if (!actualSet.has(route)) {
      issues.push({
        rule: "api-route-stale",
        file: "README.md",
        message: `API route \`${route}\` is documented in README.md but does not exist in src/app/api/`,
      });
    }
  }

  for (const toolId of input.craftToolIds) {
    if (!aiDoc.includes(toolId)) {
      issues.push({
        rule: "craft-tool-undocumented",
        file: "docs/ai-prompts-and-craft.md",
        message: `Craft tool \`${toolId}\` from CRAFT_TOOL_IDS is missing from docs/ai-prompts-and-craft.md`,
      });
    }
    if (!readmeDoc.includes(toolId)) {
      issues.push({
        rule: "craft-tool-undocumented",
        file: "README.md",
        message: `Craft tool \`${toolId}\` from CRAFT_TOOL_IDS is missing from README.md`,
      });
    }
  }

  const indexDir = path.posix.dirname(input.docsMap.indexFile);
  for (const docPath of input.topLevelDocFiles) {
    if (docPath === input.docsMap.indexFile) continue;
    const rel = path.posix.relative(indexDir, docPath);
    if (!indexDoc.includes(`./${rel}`) && !indexDoc.includes(`(${rel})`)) {
      issues.push({
        rule: "docs-index-missing",
        file: input.docsMap.indexFile,
        message: `Doc guide \`${docPath}\` is not linked from ${input.docsMap.indexFile}`,
      });
    }
  }

  for (const mapping of input.docsMap.mappings) {
    for (const docPath of mapping.docs) {
      if (!input.exists(docPath)) {
        issues.push({
          rule: "docs-map-missing-doc",
          file: "docs/docs-map.json",
          message: `Mapped doc \`${docPath}\` for subsystem "${mapping.name}" does not exist`,
        });
      }
    }
  }

  issues.push(
    ...checkCitedCounts(input.docsByPath, {
      models: models.length,
      enums: enums.length,
      apiRoutes: actualSet.size,
    }),
  );

  return issues;
}

function collectFilesMatchingPattern(repoRoot: string, pattern: string): string[] {
  if (!pattern.includes("*")) {
    return fs.existsSync(path.join(repoRoot, pattern)) ? [pattern] : [];
  }

  const parts = pattern.split("/");
  const results: string[] = [];

  const walk = (dirRel: string, partIdx: number) => {
    const absDir = dirRel ? path.join(repoRoot, dirRel) : repoRoot;
    if (!fs.existsSync(absDir)) return;
    const segment = parts[partIdx]!;
    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    const isLast = partIdx === parts.length - 1;

    for (const entry of entries) {
      const nextRel = dirRel ? `${dirRel}/${entry.name}` : entry.name;
      if (segment === "*") {
        if (isLast && entry.isFile()) {
          results.push(nextRel);
        } else if (!isLast && entry.isDirectory()) {
          walk(nextRel, partIdx + 1);
        }
        continue;
      }

      if (segment.startsWith("*.")) {
        const ext = segment.slice(1);
        if (isLast && entry.isFile() && entry.name.endsWith(ext)) {
          results.push(nextRel);
        }
        continue;
      }

      if (entry.name === segment) {
        if (isLast && entry.isFile()) {
          results.push(nextRel);
        } else if (!isLast && entry.isDirectory()) {
          walk(nextRel, partIdx + 1);
        }
      }
    }
  };

  walk("", 0);
  return results.sort();
}

function discoverApiRoutes(repoRoot: string): string[] {
  const apiRoot = path.join(repoRoot, "src/app/api");
  if (!fs.existsSync(apiRoot)) return [];

  const routes: string[] = [];
  const walk = (dirAbs: string) => {
    for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
      const full = path.join(dirAbs, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && entry.name === "route.ts") {
        const relDir = normalizeRepoPath(path.relative(path.join(repoRoot, "src/app"), dirAbs));
        routes.push(`/${relDir}`);
      }
    }
  };

  walk(apiRoot);
  return routes.sort();
}

/** Loads repository documentation and sources and executes all deterministic checks. */
export function runRepoDocsCheck(repoRoot: string): {
  issues: DocsCheckIssue[];
  checkedFiles: number;
  apiRoutes: number;
  models: number;
  enums: number;
  craftTools: number;
} {
  const mapPath = path.join(repoRoot, "docs/docs-map.json");
  const docsMap = JSON.parse(fs.readFileSync(mapPath, "utf8")) as DocsMapConfig;

  const mdPaths = new Set<string>();
  for (const pattern of docsMap.checkedMarkdownFiles) {
    for (const filePath of collectFilesMatchingPattern(repoRoot, pattern)) {
      mdPaths.add(normalizeRepoPath(filePath));
    }
  }

  const markdownFiles: MarkdownFile[] = [...mdPaths].sort().map((relPath) => ({
    path: relPath,
    content: fs.readFileSync(path.join(repoRoot, relPath), "utf8"),
  }));

  const docsByPath = new Map(markdownFiles.map((file) => [file.path, file.content]));
  const exists = (relPath: string) => fs.existsSync(path.join(repoRoot, relPath));

  const prismaSource = fs.readFileSync(path.join(repoRoot, "prisma/contract.prisma"), "utf8");
  const { models, enums } = extractPrismaEntities(prismaSource);
  const actualApiRoutes = discoverApiRoutes(repoRoot);
  const craftToolsSource = fs.readFileSync(path.join(repoRoot, "src/lib/craft/tools.ts"), "utf8");
  const craftToolIds = extractCraftToolIds(craftToolsSource);

  const topLevelDocFiles = fs
    .readdirSync(path.join(repoRoot, docsMap.indexedDocsDir), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => `${docsMap.indexedDocsDir}/${entry.name}`)
    .sort();

  const issues = [
    ...checkMarkdownLinks(markdownFiles, exists),
    ...checkBacktickRepoPaths(markdownFiles, exists),
    ...checkMermaidBlocks(markdownFiles),
    ...checkStructuralParity({
      docsMap,
      prismaSource,
      actualApiRoutes,
      craftToolIds,
      topLevelDocFiles,
      docsByPath,
      exists,
    }),
  ].sort((a, b) => {
    if (a.file !== b.file) return a.file.localeCompare(b.file);
    return (a.line ?? 0) - (b.line ?? 0);
  });

  return {
    issues,
    checkedFiles: markdownFiles.length,
    apiRoutes: actualApiRoutes.length,
    models: models.length,
    enums: enums.length,
    craftTools: craftToolIds.length,
  };
}
