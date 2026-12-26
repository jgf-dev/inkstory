# Story Codex, Pure Engines & Context Assembly

The **Story Codex** (`src/lib/codex/*`, `/dashboard/codex`) is InkStory's deterministic story bible. Pure domain engines are separated from database loading so matching, graph expansion, temporal progression resolution, token budgeting, and XML formatting execute identically across Generate, Preview, Craft Studio, and the [Context Inspector](./context-inspector.md).

## Codex UI & Module Architecture

- **Codex Dashboard (`src/app/dashboard/codex/_components/*`)**: `CodexManager.tsx` coordinates search, type filter pills, the scrollable entries list (`data-testid="codex-entry-list"`), `CodexCreateModal` (via `useCodexCreateForm.ts`), `CodexEditor`, `CodexEditorSections` (aliases, tags, relations, progressions), `RelationEditorModal`, and `ProgressionEditorModal`.
- **Workspace Integration**: `ArchitectRail`, `MentionsPanel`, `RelationLinkerModal`, `ProgressionTimelineDrawer`, `TokenBudgetBar` (`src/lib/codex/budget-segments.ts`), and `ContextInspectorDrawer` surface Codex state inline inside `WritingWorkspace`.
- **Domain Service & Actions**: `src/lib/codex/service.ts` validates book vs. series scope (`SCOPING_ERROR`), enforces `ensureCodexEntryQuota` (`402 QUOTA_EXCEEDED`), manages CRUD for entries/aliases/tags/relations/progressions, and exports `assembleCodexContextForScene`. Server Actions (`src/lib/codex/actions.ts`) and Route Handlers (`/api/codex/*`, `/api/context/assemble`) share `CodexError` and `handleCodexApiError`.

```mermaid
flowchart TD
    subgraph UI["UI Consumers"]
        CodexPage["/dashboard/codex (CodexManager + CodexEditor + Modals)"]
        WorkUI["WritingWorkspace (MentionsPanel + TokenBudgetBar + ContextInspectorDrawer)"]
    end

    subgraph Routes["API Routes & Server Actions"]
        CodexAPI["/api/codex/{entries,aliases,tags,relations,progressions,mentions}"]
        CtxAPI["POST /api/context/assemble"]
        InterAPI["/api/codex/interchange/{matrix,lorebook,card}/*"]
        Actions["src/lib/codex/actions.ts (ActionResult)"]
    end

    Service["src/lib/codex/service.ts (ownership, scope, quota, DB load)"]

    subgraph Engines["Pure Domain Engines (No DB IO)"]
        Mention["mention-detection.ts"]
        Relation["relation-engine.ts"]
        Progress["progression-engine.ts"]
        Assembler["context-assembler.ts"]
        Budget["token-budgeter.ts & tokens.ts"]
        Format["prompt-formatter.ts"]
        Inspect["context-inspection.ts"]
    end

    Interchange["src/lib/codex/interchange/* (Lorebook, Card v2, PNG, Validate)"]

    CodexPage --> CodexAPI
    CodexPage --> Actions
    WorkUI --> CtxAPI
    WorkUI --> CodexAPI
    CodexAPI --> Service
    Actions --> Service
    CtxAPI --> Service
    CtxAPI --> Inspect
    InterAPI --> Interchange
    Interchange --> Service

    Service --> Mention
    Service --> Progress
    Service --> Assembler
    Assembler --> Mention
    Assembler --> Relation
    Assembler --> Progress
    Inspect --> Budget
    Inspect --> Format
```

## Deterministic Context Assembly & Budgeting Pipeline

`assembleCodexContextForScene` loads eligible entries, relations, progressions, and scene reading order from Postgres, then feeds pure functions shared by `/api/context/assemble`, `/api/ai/generate`, `/api/ai/preview`, and `/api/craft/[tool]`:

1. **Scope & Exclusion Filter**: includes novel-scoped entries plus parent-series entries when `seriesScoped` is enabled, dropping `NEVER`-tracked entries unless manually attached.
2. **Seed Selection**: seeds from (1) explicit manual entry IDs, (2) `ALWAYS` entries, and (3) `mention-detection.ts` matches against entry names and aliases (case-insensitive, word-boundary, longer-match wins).
3. **Relation Graph Expansion (`relation-engine.ts`)**: runs cycle-safe BFS from seeded entries up to default depth `2`, deduplicating visited entries and tagging relation depth.
4. **Deterministic Ranking & Truncation (`context-assembler.ts`)**: sorts by priority (`manual > ALWAYS > detected mention > relation depth`) and caps at default `40` entries.
5. **Temporal Progressions (`progression-engine.ts`)**: orders scene anchors by Act → Chapter → Scene reading order (`reading-order.ts`), keeps progressions at or before the active scene, and applies `ADDITION` / `REPLACEMENT` text updates.
6. **Token Budgeting & Formatting**: `applyTokenBudget` (`token-budgeter.ts`) enforces the plan ceiling resolved via `resolveContextTokenBudget` (`4,000` Free / `6,000` Pro & Studio), and `formatAssembledContext` (`prompt-formatter.ts`) emits `<codex_context>` XML. `inspectAssembledContext` (`context-inspection.ts`) wraps budgeting + formatting with per-source telemetry.

```mermaid
flowchart LR
    Load["assembleCodexContextForScene (DB load)"] --> Scope["Scope Filter (book + seriesScoped)"]
    Scope --> Seeds["Seed Selection: Manual > ALWAYS > MentionDetection"]
    Seeds --> BFS["RelationEngine (cycle-safe BFS, max depth 2)"]
    BFS --> Rank["Rank & Cap (default max 40 entries)"]
    Rank --> Prog["ProgressionEngine (Act -> Chapter -> Scene: ADDITION / REPLACEMENT)"]
    Prog --> Budget["applyTokenBudget (clamp to plan ceiling: 4k or 6k)"]
    Budget --> Format["formatAssembledContext (codex_context XML)"]
    Budget --> Telemetry["inspectAssembledContext (per-entry & bySource estimates)"]
```

## Third-Party Interchange (`src/lib/codex/interchange/*`)

- Supports SillyTavern Lorebooks (`JSON`) and Character Card v2 (`JSON`, import-only `YAML`, and `PNG` uncompressed `tEXt` chunks — `chara` / `ccv3` — via `png.ts`; compressed `zTXt` and `iTXt` card chunks are explicitly rejected to prevent decompression bombs) across `preview`, `import`, `export`, and capability `matrix` routes.
- Lossless third-party metadata is stored inside `CodexEntry.customFields._inkstoryInterchange`.
- Generic Codex CRUD writes pass through `stripReservedEnvelope` and `protectReservedEnvelope` (`validate.ts`) so client edits can never forge, corrupt, or erase stored interchange metadata.

```mermaid
sequenceDiagram
    participant Client as Interchange Caller
    participant Route as /api/codex/interchange/{lorebook,card}/{preview,import,export}
    participant Parser as lorebook.ts / character-card.ts / png.ts
    participant Validate as validate.ts (Envelope Guard)
    participant Service as interchange/service.ts & card-service.ts
    participant DB as CodexEntry.customFields

    Client->>Route: upload JSON / YAML / PNG
    Route->>Parser: extract payload & normalize entries
    alt preview
        Parser-->>Client: diff, warnings & mapping preview (no DB write)
    else import
        Parser->>Service: apply inside transaction + quota checks
        Service->>DB: store CodexEntry + _inkstoryInterchange envelope
        DB-->>Client: 201 imported entries
    else generic Codex PATCH
        Client->>Validate: protectReservedEnvelope(incoming, stored)
        Validate-->>DB: preserve stored _inkstoryInterchange untouched
    end
```
