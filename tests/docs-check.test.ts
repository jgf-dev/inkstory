import { describe, expect, it } from "vite-plus/test";
import {
  checkBacktickRepoPaths,
  checkMarkdownLinks,
  checkMermaidBlocks,
  checkStructuralParity,
  expandBraces,
  extractCraftToolIds,
  extractDocumentedApiRoutes,
  extractPrismaEntities,
  runRepoDocsCheck,
  type DocsMapConfig,
} from "../scripts/docs-check-lib";
import {
  DRIFT_COMMENT_MARKER,
  analyzeDocsDrift,
  formatDriftComment,
  matchGlob,
} from "../scripts/docs-drift-lib";

const SAMPLE_MAP: DocsMapConfig = {
  indexedDocsDir: "docs",
  ignoredDocsPaths: ["docs/design/"],
  indexFile: "docs/README.md",
  checkedMarkdownFiles: ["README.md", "docs/*.md"],
  mappings: [
    {
      name: "Story Codex",
      codeGlobs: ["src/lib/codex/**", "src/app/api/codex/**"],
      docs: ["docs/story-codex-and-context.md", "ARCHITECTURE.md"],
    },
    {
      name: "Public Tools",
      codeGlobs: ["src/lib/tools/**", "src/app/api/tools/**"],
      docs: ["docs/public-tools-seo-and-analytics.md", "README.md"],
    },
  ],
};

describe("docs-check-lib", () => {
  it("expands simple, empty, and nested brace groups", () => {
    expect(expandBraces("/api/billing/{checkout,portal,webhook}")).toEqual([
      "/api/billing/checkout",
      "/api/billing/portal",
      "/api/billing/webhook",
    ]);
    expect(expandBraces("/api/prompts/components/import{,/preview}")).toEqual([
      "/api/prompts/components/import",
      "/api/prompts/components/import/preview",
    ]);
    expect(expandBraces("src/lib/{a,b}/{x,y}.ts")).toEqual([
      "src/lib/a/x.ts",
      "src/lib/a/y.ts",
      "src/lib/b/x.ts",
      "src/lib/b/y.ts",
    ]);
  });

  it("reports broken relative markdown links while ignoring external links and fenced code", () => {
    const existing = new Set(["docs/real.md", "README.md"]);
    const issues = checkMarkdownLinks(
      [
        {
          path: "docs/guide.md",
          content: [
            "See [real](./real.md) and [root](../README.md#top).",
            "External [web](https://example.com) and [anchor](#sec).",
            "Missing [nope](./missing.md#foo).",
            "```md",
            "[ignored](./inside-code-fence.md)",
            "```",
          ].join("\n"),
        },
      ],
      (p) => existing.has(p),
    );

    expect(issues).toEqual([
      {
        rule: "broken-link",
        file: "docs/guide.md",
        line: 3,
        message: 'Broken relative link "./missing.md#foo" (resolved to "docs/missing.md")',
      },
    ]);
  });

  it("validates backticked repo paths including brace expansion and glob parents", () => {
    const existing = new Set([
      "src/lib/supabase/server.ts",
      "src/lib/supabase/middleware.ts",
      "src/lib/codex",
      "vite.config.ts",
    ]);
    const issues = checkBacktickRepoPaths(
      [
        {
          path: "README.md",
          content: [
            "Valid: `src/lib/supabase/{server,middleware}.ts`, `src/lib/codex/*`, `vite.config.ts`.",
            "Skipped placeholders: `tests/<feature>-api.test.ts`, `src/lib/codex/{a,...}.ts`.",
            "Missing: `src/lib/ghost/missing.ts` and `src/lib/nowhere/*`.",
            "```text",
            "`src/lib/inside-fence.ts`",
            "```",
          ].join("\n"),
        },
      ],
      (p) => existing.has(p),
    );

    expect(issues).toHaveLength(2);
    expect(issues.map((i) => i.line)).toEqual([3, 3]);
    expect(issues[0]?.message).toContain("src/lib/ghost/missing.ts");
    expect(issues[1]?.message).toContain("src/lib/nowhere");
  });

  it("validates mermaid headers, raw HTML tags, and block balance without flagging comparisons", () => {
    const issues = checkMermaidBlocks([
      {
        path: "docs/ok.md",
        content: [
          "```mermaid",
          "stateDiagram-v2",
          '  Verified --> InFlight : "existing processing < 5m -> return 409"',
          "```",
          "```mermaid",
          "flowchart TD",
          "  subgraph One",
          "    A --> B",
          "  end",
          "```",
        ].join("\n"),
      },
      {
        path: "docs/bad.md",
        content: [
          "```mermaid",
          "mindmap",
          "  root",
          "```",
          "```mermaid",
          "sequenceDiagram",
          "  A->>B: <codex_context> XML",
          "  alt happy",
          "    B-->>A: ok",
          "```",
        ].join("\n"),
      },
    ]);

    expect(issues.map((i) => ({ rule: i.rule, file: i.file, line: i.line }))).toEqual([
      { rule: "mermaid-type", file: "docs/bad.md", line: 2 },
      { rule: "mermaid-html-tag", file: "docs/bad.md", line: 7 },
      { rule: "mermaid-unbalanced", file: "docs/bad.md", line: 8 },
    ]);
  });

  it("extracts Prisma models/enums, documented API routes, and Craft tool IDs", () => {
    const prisma = `
      namespace public {
        model User { id String @id }
        model Novel { id String @id }
        native_enum PlanTier { FREE = "FREE" }
      }
    `;
    expect(extractPrismaEntities(prisma)).toEqual({
      models: ["User", "Novel"],
      enums: ["PlanTier"],
    });

    const readme = `
## Stack
Ignore \`/api/ignored-outside-section\`

## REST API overview
All routes except \`/api/auth/*\`:
| POST | \`/api/billing/{checkout,portal}\` | billing |
| POST | \`/api/prompts/components/import{,/preview}\` | import |

## Scripts
Ignore \`/api/scripts-section\`
`;
    expect(extractDocumentedApiRoutes(readme)).toEqual([
      "/api/billing/checkout",
      "/api/billing/portal",
      "/api/prompts/components/import",
      "/api/prompts/components/import/preview",
    ]);

    const tools = `export const CRAFT_TOOL_IDS = [\n  "describe",\n  "expand",\n] as const;`;
    expect(extractCraftToolIds(tools)).toEqual(["describe", "expand"]);
  });

  it("reports structural parity mismatches across models, enums, routes, tools, counts, index, and map", () => {
    const issues = checkStructuralParity({
      docsMap: SAMPLE_MAP,
      prismaSource: `
        model User {}
        model Ghost {}
        native_enum PlanTier {}
        native_enum GhostEnum {}
      `,
      actualApiRoutes: ["/api/health", "/api/new"],
      craftToolIds: ["describe", "missing_tool"],
      topLevelDocFiles: ["docs/README.md", "docs/story-codex-and-context.md", "docs/unlisted.md"],
      docsByPath: new Map([
        ["docs/runtime-and-data.md", "1 models, 1 enums, User, PlanTier"],
        ["ARCHITECTURE.md", "User"],
        ["README.md", "describe\n## REST API overview\n`/api/health`\n`/api/stale`\n"],
        ["docs/ai-prompts-and-craft.md", "describe"],
        ["docs/README.md", "[Codex](./story-codex-and-context.md)"],
      ]),
      exists: (p) => p !== "docs/public-tools-seo-and-analytics.md",
    });

    const rules = issues.map((i) => i.rule).sort();
    expect(rules).toEqual([
      "api-route-stale",
      "api-route-undocumented",
      "craft-tool-undocumented",
      "craft-tool-undocumented",
      "docs-index-missing",
      "docs-map-missing-doc",
      "prisma-enum-undocumented",
      "prisma-model-undocumented",
      "prisma-model-undocumented",
      "stale-count",
      "stale-count",
    ]);
  });

  it("passes live runRepoDocsCheck against the current repository", () => {
    const result = runRepoDocsCheck(process.cwd());
    expect(result.issues).toEqual([]);
    expect(result.models).toBeGreaterThan(0);
    expect(result.enums).toBeGreaterThan(0);
    expect(result.apiRoutes).toBeGreaterThan(0);
    expect(result.craftTools).toBeGreaterThan(0);
  });
});

describe("docs-drift-lib", () => {
  it("matches globs with *, ?, and ** accurately", () => {
    expect(matchGlob("src/lib/codex/service.ts", "src/lib/codex/**")).toBe(true);
    expect(matchGlob("src/lib/codex/interchange/png.ts", "src/lib/codex/**")).toBe(true);
    expect(matchGlob("src/lib/writing/service.ts", "src/lib/codex/**")).toBe(false);
    expect(matchGlob("docs/README.md", "docs/*.md")).toBe(true);
    expect(matchGlob("docs/design/a.md", "docs/*.md")).toBe(false);
    expect(matchGlob("cloudflare.config.ts", "cloudflare.config.ts")).toBe(true);
  });

  it("classifies covered vs needs-review subsystems and formats sticky PR comments", () => {
    const report = analyzeDocsDrift(
      [
        "src/lib/codex/service.ts",
        "docs/story-codex-and-context.md",
        "src/app/api/tools/trope-premise/route.ts",
      ],
      SAMPLE_MAP,
    );

    expect(report.covered.map((e) => e.name)).toEqual(["Story Codex"]);
    expect(report.needsReview.map((e) => e.name)).toEqual(["Public Tools"]);

    const reviewComment = formatDriftComment(report);
    expect(reviewComment).toContain(DRIFT_COMMENT_MARKER);
    expect(reviewComment).toContain("Public Tools");
    expect(reviewComment).toContain("/oc sync-docs");
    expect(reviewComment).toContain("no-docs-needed");

    const skippedComment = formatDriftComment(report, { noDocsNeeded: true });
    expect(skippedComment).toContain(DRIFT_COMMENT_MARKER);
    expect(skippedComment).toContain("skipped");
  });
});
