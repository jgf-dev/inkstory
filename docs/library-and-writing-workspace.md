# Library, Manuscript Structure & Writing Workspace

InkStory models manuscripts as a strict tree (**User → Series → Novel → Act → Chapter → Scene → SceneRevision**) with advisory-locked structural concurrency, dual-format TipTap 3 storage, revision checkpoints, and a multi-mode React workspace.

## Library & Onboarding (`src/lib/library/*`, `/dashboard`)

- **`src/app/dashboard/layout.tsx` & `page.tsx`**: authenticates the user, calls `syncAuthUser(user)`, loads library metrics, novels, and series via `src/lib/library/service.ts`, and renders `LibraryCreator` + `OnboardingWizard`.
- **Starter Bible (`OnboardingWizard`)**: lets new authors either create an empty book (quota-checked with `ensureNovelQuota`) or seed _The Glass Weaver_ starter bible (novel, acts, chapters, scenes, and sample Codex entries/relations/progressions including `Mara Vance`, `Kaelen Ashwright`, and `Glass Needles`).
- **Server Actions (`src/lib/library/actions.ts`)**: wrap mutations in `ActionResult<T>` (`{ success: true, data } | { success: false, error, code, status }`) so UI forms never receive unhandled server exceptions.

## Writing Workspace Component Architecture (`/dashboard/novels/[id]`)

`WritingWorkspace.tsx` coordinates three progressive-disclosure operating modes (persisted in `localStorage` via `src/lib/ui/preferences.ts` and gated by `NEXT_PUBLIC_INKSTORY_OPERATING_MODES !== "0"`):

- **Writer**: distraction-free prose column (`SceneEditor` + `RichTextEditor`) with hover outline/tools access.
- **Stage**: split scene editor + `StageConsolePanel` (currently backed by typed static fixtures in `src/lib/stage/fixtures.ts`).
- **Architect**: left `Outliner`, center pane toggling between the scene `SceneEditor` (`editor`) and `PlanningGrid` (`grid`, powered by `buildPlanningGrid` in `src/lib/writing/planning-grid.ts`), plus the right `ArchitectRail` with `MentionsPanel`, `TokenBudgetBar`, and Codex tooling.

```mermaid
flowchart TD
    Page["src/app/dashboard/novels/[id]/page.tsx (RSC)"] -->|"initialOutline + maxContextTokens"| WS["WritingWorkspace.tsx"]

    subgraph Header["Workspace Header Controls"]
        MS["ModeSwitcher (Writer / Stage / Architect)"]
        AV["Architect View Toggle (Editor / Grid)"]
        Font["ProseFontToggle (serif / sans)"]
        Theme["ThemeToggle (Parchment / Obsidian)"]
        Status["StatusPill (Saved / Saving / Error)"]
        InspBtn["Context Inspector Trigger"]
        ImpBtn["Import Manuscript Trigger"]
    end

    WS --> Header
    WS --> Left["Outliner.tsx (Act -> Chapter -> Scene CRUD & reorder)"]

    subgraph Center["Center Pane (Mode & View Dependent)"]
        Editor["SceneEditor.tsx + RichTextEditor.tsx (TipTap 3 + draft recovery)"]
        Craft["CraftPanel.tsx (useCraftTools + useCraftRun)"]
        Grid["PlanningGrid.tsx (buildPlanningGrid Act bands / Chapter columns)"]
        Stage["StageConsolePanel.tsx (fixture rehearsal beats)"]
    end

    WS --> Center
    Editor --- Craft

    subgraph Right["Right Rail & Drawers"]
        Rail["ArchitectRail.tsx"]
        Mentions["MentionsPanel.tsx (debounced /api/codex/mentions)"]
        Budget["TokenBudgetBar.tsx (useCodexBudget)"]
        AI["AiAssistantDrawer.tsx (generate / preview / BYOK)"]
    end

    WS --> Right
    Rail --> Mentions
    Rail --> Budget

    subgraph Overlays["Drawers & Modals"]
        Inspector["ContextInspectorDrawer.tsx"]
        Timeline["ProgressionTimelineDrawer.tsx"]
        RelModal["RelationLinkerModal.tsx"]
        ImportModal["ImportManuscriptDialog.tsx"]
    end

    WS --> Overlays
```

## Scene Persistence, Draft Recovery & Revisions (`src/lib/writing/service.ts`)

1. **Dual-Format Content (`tiptap.ts`, `word-count.ts`)**: `Scene.content` holds the authoritative plain-text extract (used for AI, word counts, mention detection, and export), while `Scene.contentDoc` holds optional TipTap 3 JSON (`PLAIN` | `TIPTAP_JSON`). When both are supplied on `PATCH /api/scenes/[id]`, `updateScene` verifies plain text matches the text extracted from `contentDoc`.
2. **Local Draft Recovery (`draft.ts`)**: client edits buffer to `localStorage` so unsaved prose survives navigation or transient failures until debounced autosave confirms persistence.
3. **Revision Snapshots**:
   - `AUTOSAVE` revisions collapse if the previous autosave is within 60 seconds; total revisions per scene are pruned to the newest **50**.
   - `MANUAL` revisions can be created via `POST /api/scenes/[id]/revisions` or automatically via `checkpointScene` right before applying Craft Studio output to the manuscript.
   - `POST /api/scenes/[id]/revisions/[revisionId]/restore` captures a `RESTORE` snapshot of live prose before reverting the scene.

```mermaid
sequenceDiagram
    participant User as Author (RichTextEditor)
    participant Local as localStorage Draft
    participant WS as WritingWorkspace / SceneEditor
    participant API as PATCH /api/scenes/[id]
    participant Service as writing/service.ts
    participant DB as Postgres (Scene + SceneRevision)

    User->>Local: buffer prose + TipTap JSON
    WS->>API: debounced save (content, contentDoc, metadata)
    API->>Service: updateScene(userId, sceneId, input)
    Service->>Service: verify ownership & derive plain text + wordCount
    Service->>DB: snapshot SceneRevision (collapse AUTOSAVE < 60s, cap 50)
    Service->>DB: update Scene
    DB-->>API: updated EditorScene
    API-->>WS: 200 { scene }
    WS->>Local: clear confirmed draft

    Note over WS,DB: Explicit Restore Flow
    WS->>API: POST /api/scenes/[id]/revisions/[revisionId]/restore
    API->>DB: snapshot current live scene (reason: RESTORE)
    API->>DB: overwrite Scene from target SceneRevision
    DB-->>WS: restored EditorScene
```

## Structural Concurrency & Reading Order

Any mutation that creates, deletes, reorders, or imports Acts, Chapters, or Scenes runs inside `db.transaction` and acquires `lockNovelStructure(tx, novelId)` (`src/lib/writing/novel-lock.ts`) as its **first statement**:

```mermaid
flowchart LR
    Mut["Outline Mutation or Import Confirm"] --> Tx["db.transaction(...)"]
    Tx --> Lock["1st Statement: pg_advisory_xact_lock(hashtext('novel-import:' + novelId))"]
    Lock --> Read["Read sibling rows ordered by byPositionThenCreated (position, createdAt, id)"]
    Read --> Calc["sibling-reorder.ts / outline-tree.ts compute new positions"]
    Calc --> Write["Commit Act / Chapter / Scene mutations"]
    Write --> Rollup["flattenScenesInReadingOrder & word-count rollups"]
```
