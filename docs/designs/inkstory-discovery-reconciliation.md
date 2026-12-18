# InkStory (`syncodex.xyz`) — Discovery, Linear Reconciliation & Phase 1 Core Hypothesis

**Date:** 2026-12-07  
**Author:** EGM Elephant  
**Issue:** `JGF-10` (Discovery and intake for `jgf-dev/inkstory` and reconciliation with Linear `STO-xxxx`)  
**Repository Baseline:** `jgf-dev/inkstory` `main` @ `08f069f` (`Update vp openspec code graph (#255)`)  
**Linear Baseline:** Team `STO` (`jgf-dev-team`), Project **Novel writing app** (`0f44cf47-88a4-4067-99c0-dc6a81bdb773`) — 137 issues, 18 documents  
**Companion Repo Check:** `jgf-dev/linear-story` contains only a 2-line `README.md` stub (no specs or code).

---

## 1. Executive Summary

`jgf-dev/inkstory` is far closer to a V1 launch than Linear's 53.8% completion metric (71/137 Done) or the repo's stale `docs/LAUNCH_READINESS_REVIEW.md` (dated 2026-10-08, estimating 35–40% readiness) suggest. Direct inspection of `main` (`08f069f`) shows that the entire core authoring loop—Supabase auth, Prisma 8 Postgres schema with RLS, Stripe billing/entitlements, TipTap rich-text scene editor, hierarchical Act/Chapter/Scene outliner + Architect planning grid, full Codex engine (entries, aliases, tags, relations, progressions, mention detection, token-budgeted context assembly, Context Inspector), BYOK + gateway AI generation with capability-gated controls, 5 of 6 Craft Studio tools, Markdown/DOCX import/export, scene revision history, Better Stack analytics, SEO metadata/robots/sitemap, and 3 free marketing generators—is **already implemented and covered by 134 test suites** (131 unit/DOM `*.test.*` + 3 Playwright E2E `*.spec.*`, plus 8 helper files in `tests/` = 142 files total; live pass/fail execution is deferred to Wave 1A QA).

The gap preventing the SWE squad from executing cleanly is **tracking, scope, and compliance drift across four sources of truth**:
1. **Linear vs. `main` drift:** Multiple issues marked `Todo` or `In Progress` (`STO-1266` Craft Studio, `STO-1165` Revision History, `STO-1164` Series Shared Codex, `STO-1284` Progressive Disclosure modes, `STO-1317` Free Generators) are already 50–95% shipped on `main` or sitting on ready branches (`origin/feat/sto-1272-craft-brainstorm`, open PR #256 for `STO-1209`).
2. **Marketing Strategy vs. `main` drift:** `/tools/adult-writing-prompt-generator` (`STO-1315`) and `/waitlist` (`STO-1320` / D2) are live on `main` despite `InkStory Marketing Strategy - Latest` marking them held/not-to-merge; `src/app/page.tsx` and `src/app/_components/PricingTable.tsx` still advertise `"Multi-series sharing"` (`STO-1166`, 0% built); Better Stack analytics is live while Google Tag Manager (PR #253) was reverted in PR #254.
3. **Compliance gap:** `/privacy` and `/terms` (`STO-1338`) return 404 and no 18+ gate (`STO-1340`/`STO-1343`) exists, while `/tools/adult-writing-prompt-generator` is publicly reachable on `main` (currently `noindex` and omitted from `sitemap.xml`).
4. **Unscoped V1 vs. V1.1 boundary:** Six heavy greenfield capabilities (`STO-1283` semantic retrieval/Workshop Chat, `STO-1273` EPUB/PDF export, `STO-1274` AI scene summaries, `STO-1166` collaboration, `STO-1262`/`STO-1263` SillyTavern UI, `STO-1212` rich import) remain `Todo` without a locked V1 cut in `STO-1287`.

---

## 2. Inventory Snapshot

### 2.1 Linear Issues (`STO` — "Novel writing app")

| State | Count | Notes |
| --- | ---: | --- |
| Done | 71 | Epics 0–3, core Epic 4, core Epic 5, Context Inspector (`STO-1264`), Capability controls (`STO-1265`), SEO basics (`STO-1324`, `STO-1325`, `STO-1331`) |
| Check Completion | 1 | `STO-1302` (QA acceptance criteria sweep) |
| Pull request | 2 | `STO-1209` (open PR #256), `STO-1342` (analytics — contradicted by GTM revert #254 / Better Stack #236) |
| In Progress | 8 | `STO-1146`, `STO-1147`, `STO-1262`, `STO-1263`, `STO-1304`, `STO-1317`, `STO-1339`, `STO-1354` |
| Todo | 35 | Mix of partially-built features, true greenfield V1 items, compliance/decision blockers, and SEO/AEO tasks |
| Backlog | 20 | 13 Post-V1 (`V1.1: extras features`) + 7 stale/retired marketing copy issues (`STO-1357`–`STO-1363`) |
| **Total** | **137** | |

### 2.2 Authoritative Linear Documents Reconciled

| Document | Updated | Role in Reconciliation |
| --- | --- | --- |
| `Syncodex (Inkstory) V1 Launch: Remaining Work` (`393748baf810`) | 2026-12-07 | Most recent launch snapshot; identifies 3 human decision chains and V1 scope ambiguity |
| `Inkstory PRD 1` (`766561fca049`) | 2026-12-07 | Baseline product requirements (Modules 1–4, NFRs, interoperability matrix) |
| `PRD Amendments v1.1 — decisions and draft changes (Nov 8, 2026)` (`89e7965a2948`) | 2026-12-07 | Authoritative V1 vs. Post-V1 placements (Stage Post-V1; Craft Studio, Context Inspector, Samplers, Semantic Retrieval, Progressive Disclosure, EPUB/PDF, Summaries placed in V1) |
| `InkStory Marketing Strategy - Latest` (`a722447ccb31`) | 2026-12-07 | Approved claims table, retired counter-moves, and Jeremy's 10 decisions (`D1`–`D10`) |

---

## 3. Spec-vs-Code & Linear Reconciliation Matrix

### 3.1 Implemented on `main` (or Ready Branch) but Mis-tracked / Partially Complete in Linear

| Linear ID(s) | Linear Status | Codebase Reality (`main` @ `08f069f`) | Remaining Delta |
| --- | --- | --- | --- |
| `STO-1266` (Six-tool Craft Studio) | Todo (High) | **5/6 tools shipped** (`describe`, `expand`, `rewrite`, `show_dont_tell`, `transition`) in `src/lib/craft/tools.ts`, `/api/craft/tools`, `/api/craft/[tool]`, `CraftPanel.tsx`, 14 test files. | **1 tool left (backend-only + conflicted):** `brainstorm` (`STO-1272`) on `origin/feat/sto-1272-craft-brainstorm` (+506/-21 lines, 9 files) has **content conflicts in 6 of 9 files** against `origin/main` and introduces `{ kind: "options", options: string[], text: string }` with **zero UI files modified** (`CraftPanel.tsx` lacks an `options` picker/insert flow). |
| `STO-1209` (Per-plan AI token budgets) | Pull request (High) | Backend clamping exists (`resolveContextTokenBudget`); workspace UI ceiling is in **open PR #256** (`feat/sto-1209-per-plan-ai-token-budgets`). | Review and merge PR #256. |
| `STO-1165` (6.1 Revision History) | Todo (Medium) | **Scene revisions fully shipped:** `SceneRevision` model (`prisma/contract.prisma:175`), `GET/POST /api/scenes/[id]/revisions`, `POST /api/scenes/[id]/revisions/[revisionId]/restore`, `SceneEditor.tsx` browse/restore UI + `MANUAL` checkpoints before Craft Apply. | **CodexEntry revisions missing** (no `CodexRevision` model, API, or UI). Decide if Scene-only suffices for V1. |
| `STO-1164` (5.3 Series Shared Codex) | Todo (Medium) | **Backend & editor shipped:** `seriesScoped` + `seriesId` inheritance in `src/lib/codex/service.ts:488-515`, `CodexCreateModal.tsx`, `CodexEditor.tsx`, `CodexManager.tsx` badge. | **UI filter tabs missing:** `CodexManager.tsx` lacks `All / Series / Book-only` scope filter tabs required by acceptance criteria. |
| `STO-1262`, `STO-1263` (SillyTavern Lorebook & Character Card V2) | In Progress (Medium) | **100% Backend shipped:** `src/lib/codex/interchange/*` + 7 API routes (`/api/codex/interchange/{card,lorebook}/{preview,import,export}` and `/matrix`). | **0% Dashboard UI wired** (`src/app/dashboard/` has zero references to `/api/codex/interchange`). Note Marketing D8 marks export UI lower priority. |
| `STO-1284` (Progressive Disclosure Modes) | Todo (High) | **`ModeSwitcher.tsx` shipped** (`Writer`, `Architect`, `Stage` modes per `JGF-128`). `ArchitectRail.tsx` & `PlanningGrid.tsx` are live. | **`StageConsolePanel.tsx` uses fixture data** (`src/lib/stage/fixtures.ts`) because Stage backend is Post-V1 (`STO-1276`–`STO-1279`). Needs explicit V1 decision: hide/flag Stage tab or keep labeled preview. |
| `STO-1317` (Marketing free generators) | In Progress (Medium) | **All 3 generators shipped on `main`:** `/tools/character-name-generator` (+ AI backstory), `/tools/story-trope-generator` (+ AI premise), `/tools/adult-writing-prompt-generator` (`STO-1315`, `noindex`). | Adult generator is publicly accessible without 18+ gate or `/privacy`/`/terms` (contradicts Marketing D3). |
| `STO-1320` / D2 (Waitlist) | Retired / D2: do not merge | `/waitlist` and `/api/waitlist` **are merged on `main`**, listed in `PUBLIC_PAGES` (`src/lib/seo/site.ts:36`), and hardcoded in `WaitlistCta` (`src/app/_components/tools/ToolPage.tsx:167`) across all 3 public generators. | Retarget `WaitlistCta` to `/signup` and remove `/waitlist` from `PUBLIC_PAGES` (or keep explicitly as an updates list). |
| `STO-1339` (Choose analytics account) | In Progress (No priority) | Better Stack browser analytics live (`src/lib/analytics/betterstack.ts`, PR #236); GTM (PR #253) reverted in PR #254. | Confirm Better Stack as canonical analytics stack and close `STO-1339`. |
| `STO-1342` (Connect analytics account) | Pull request (Medium) | Better Stack client script already wired in `src/app/layout.tsx` (no server-side error tracking on `main`). | Reconcile PR state with `main` and pair with server observability (`origin/add-sentry` or Better Stack server logging). |
| `STO-1353` (Add Google Analytics tag) | Done | GTM PR #253 was **reverted** in PR #254. | Reopen/cancel or annotate as superseded by Better Stack so Linear matches `main`. |
| `STO-1355` (Verify analytics events) | Todo (Medium) | Not yet verified in live production. | Verify Better Stack live event transmission in Wave 1A. |
| `STO-1304` (7.2 UI Design tokens) | In Progress (Medium) | Semantic light/dark design tokens shipped in `src/app/globals.css` (`JGF-128`). | Brand identity doc (`STO-1303`, `STO-1307`) and logo/media (`STO-1305`, `STO-1306`) remain Todo. |

### 3.2 Truly Missing V1 Engineering & Launch Items (`0%` Implemented on `main`)

#### A. Launch-Blocking Compliance, Claims & Verification
| Linear ID(s) | Priority | Gap Description | Codebase Evidence |
| --- | --- | --- | --- |
| `STO-1338` | Medium (P0 risk) | `/privacy` and `/terms` pages missing (404). | No `src/app/privacy` or `src/app/terms` routes. |
| `STO-1340` → `STO-1343` | Medium (P0 risk) | Adult-content policy decision & 18+ age gate missing while `/tools/adult-writing-prompt-generator` is live. | `src/app/tools/adult-writing-prompt-generator/page.tsx` exists with no age gate. |
| `STO-1341` → `STO-1344` | Medium (P0 risk) | Homepage pricing & claims mismatch: `PricingTable.tsx` & `page.tsx` advertise `"Multi-series sharing"` (unbuilt `STO-1166`) and fixed $15/$35 tiers not yet signed off against Marketing D5. | `src/app/page.tsx:64`, `src/app/_components/PricingTable.tsx:51`, `src/lib/billing/plans.ts`. |
| `STO-1302`, `STO-1309` | High / Low | Acceptance-criteria QA sweep & E2E coverage audit. | Parked in `Check Completion` / `Todo`. |

#### B. Heavy Greenfield V1-Tagged Product Features (Candidates for V1 vs. V1.1 Scope Cut in `STO-1287`)
| Linear ID | Priority | Feature | Codebase Evidence |
| --- | --- | --- | --- |
| `STO-1283` | High | Separate semantic retrieval for Codex Search & Workshop Chat (`pgvector` proposed). | 0% built; `src/lib/prompts/contracts.ts:57` explicitly notes `No semantic-retrieval slice in v1`. |
| `STO-1273` | High | EPUB and PDF manuscript export. | 0% built; `src/lib/export/types.ts:8` supports only `"md" \| "docx"`. |
| `STO-1274` | High | AI-generated scene summaries for context compaction. | 0% built; `scene.summary` is manual/import-only (`src/lib/writing/service.ts`). |
| `STO-1212` | No priority | Manuscript import preservation of inline formatting & embedded images. | 0% built; `src/lib/import/` flattens rich inline formatting/images. |
| `STO-1148` / `STO-1166` | Medium | Basic Collaboration (Specialist/Studio tier). | 0% built (no collaborator/share tables in `prisma/contract.prisma`). |

#### C. SEO, AEO & Agent-Facing Surface
| Linear ID(s) | Priority | Feature | Codebase Evidence |
| --- | --- | --- | --- |
| `STO-1354`, `STO-1322`, `STO-1349` | Low–Med | SEO audit fixes, `www` → bare `syncodex.xyz` 301 redirect, Search Console sitemap submission. | `robots.ts` and `sitemap.ts` exist; `www` redirect is infra/Cloudflare config. |
| `STO-1345`, `STO-1346`, `STO-1347`, `STO-1348` | Medium | Context-inspector demo asset, story-bible SEO page, AEO question map, credits explainer section. | 0% built. |
| `STO-1326`, `STO-1327`, `STO-1329`, `STO-1330` | Low–Med | AI-crawler robots rules, clean text delivery for agents, `auth.md` discovery, `Link` response headers. | `buildRobots()` in `src/lib/seo/site.ts` currently has only generic `userAgent: "*"`. |

### 3.3 Post-V1 Backlog & Stale/Retired Issues (Do Not Implement in V1)

- **Post-V1 (`V1.1: extras features`, 13 issues):** Stage & Enact-to-Prose (`STO-1276`–`STO-1279`), Structured narrative state & dual-pass generation (`STO-1280`), Shareable Prompt Components (`STO-1281`), Scrivener/Novelcrafter import (`STO-1282`), Conditional prompt macros (`STO-1259`), API Catalog (`STO-1328`), Positioning experiments (`STO-1350`–`STO-1352`), umbrella `STO-1292`.
- **Stale/Retired Marketing Backlog (`STO-1357`–`STO-1363`, 7 issues):** Directly contradict `InkStory Marketing Strategy - Latest` (which explicitly retired plain-English prompt autocomplete `STO-1359`, unsourced ChatGPT claim `STO-1361`, and Janitor AI export `STO-1357`). Recommend cancelling/archiving these 7 issues in Linear.
- **Unmerged/Stale Remote Branches Cleanup:** ~35 remote branches remain ahead of `main` (most are merged PRs with merge-back commits or old Dependabot branches). **Three** represent active/candidate work: `origin/feat/sto-1209-per-plan-ai-token-budgets` (open PR #256), `origin/feat/sto-1272-craft-brainstorm` (backend-only + 6-file conflicts), and `origin/add-sentry` (+3 commits adding `src/instrument.server.ts` and `src/app/global-error.tsx` for server-side error tracking).

> **Note:** Phase 1 Goldfish `BRAINSTORM` challenges (platform AI spend guards, `STUDIO` tier zero-differentiation, server observability, Wave 1A/1B slicing, `Stage` flag + preference coercion, `WaitlistCta` coupling, Prisma 8 RC skew, and 100% open-ticket disposition accounting) are consolidated into the authoritative Phase 1 brief at `concepts_brief.md`.

---

## 4. Phase 1 Core Hypothesis (For Goldfish `BRAINSTORM` Gate)

### Core Hypothesis
**InkStory (`syncodex.xyz`) should NOT enter greenfield feature implementation across all 35 open `Todo` tickets at once. Instead, we should execute a two-wave V1 delivery plan preceded by an immediate Linear & compliance reconciliation:**

1. **Wave 1 — V1 Launch Gate (Minimal, High-Confidence Ship):**
   - **Compliance & Claims Hygiene:** Ship `/privacy` and `/terms` (`STO-1338`), enforce the approved 18+ gate or temporarily gate `/tools/adult-writing-prompt-generator` (`STO-1340`/`STO-1343`), and fix homepage pricing/claims (`STO-1341`/`STO-1344`, specifically removing unbuilt `"Multi-series sharing"`).
   - **Finish In-Flight / 90%-Done Work:** Merge PR #256 (`STO-1209` per-plan AI token budgets), rebase and merge `origin/feat/sto-1272-craft-brainstorm` (completing 6/6 Craft Studio tools `STO-1266`), add `All / Series / Book-only` scope filter tabs to `CodexManager.tsx` (`STO-1164`), and verify Better Stack analytics telemetry (`STO-1355`).
   - **Progressive Disclosure Safety (`STO-1284`):** Hide or clearly feature-flag the fixture-only `Stage` mode tab (`StageConsolePanel.tsx`) in production V1 so paying authors do not encounter mock data.
   - **Verification & SEO Readiness:** Close `STO-1302`/`STO-1309` QA sweep, verify `www` → bare 301 redirect, and submit `sitemap.xml` (`STO-1349`).

2. **Wave 2 — V1.1 Fast-Follow (Scoped After V1 Launch Cut in `STO-1287`):**
   - Prioritize and spec individually (one EGM design doc per capability): `STO-1274` (AI scene summaries for context compaction), `STO-1273` (EPUB/PDF export), `STO-1283` (separate semantic retrieval + Workshop Chat), `STO-1262`/`STO-1263` (SillyTavern interchange UI), `STO-1212` (rich import formatting/images), `STO-1165` delta (CodexEntry revision history), and `STO-1166` (Basic Collaboration).

### Risks & Counter-Arguments (Stress-Test Targets for Goldfish)
1. **Risk — PRD v1.1 Commitment vs. Launch Speed:** `PRD Amendments v1.1` explicitly placed `STO-1283` (semantic retrieval), `STO-1273` (EPUB/PDF), and `STO-1274` (scene summaries) in V1. Deferring them to Wave 2 requires explicit Human Owner sign-off in `STO-1287`; otherwise, Engineering builds against a contradicted PRD.
2. **Risk — Live Compliance Exposure:** Leaving `/tools/adult-writing-prompt-generator` reachable while `/privacy`, `/terms`, and an 18+ gate are absent creates immediate Stripe/legal exposure even though the page is `noindex`.
3. **Risk — Fixture UI Eroding Trust:** Shipping `StageConsolePanel.tsx` with hardcoded Mara/Harbormaster Qhu fixtures on a paid SaaS product risks confusing users even with a "fixture preview" label.
4. **Counter-Argument — Why Not Finish `STO-1273` (EPUB/PDF) or `STO-1274` (Scene Summaries) Before Launch?** Both are core novel-writing workflow expectations (exporting to ebook/PDF and compacting long manuscripts). If the Human Owner views either as a hard V1 requirement, it should be pulled into Wave 1 with a dedicated Phase 2 spec; `STO-1283` (vector infra + Workshop Chat) and `STO-1166` (multi-user authz/collaboration) carry disproportionate architectural blast radius and are the strongest candidates to defer.

### Explicit Non-Goals (Phase 1)
- No production code, test, schema, or dependency edits during discovery/planning.
- No speculative implementation of Post-V1 Stage/Enact-to-Prose (`STO-1276`–`STO-1279`), structured narrative state (`STO-1280`), or Scrivener/Novelcrafter import (`STO-1282`).
- No mutating Linear issue states until the Human Owner approves the V1 scope cut and reconciliation decisions.

---

## 5. Open Decisions Required from Human Owner

Before advancing to Phase 2 spec authoring and Phase 5 Engineering handoff, four concise decisions are needed from **Jeremy Georges-Filteau**:

1. **V1 Launch Gate Cut (`STO-1287`):** Do you approve splitting Wave 1 (Launch Gate: compliance, homepage fixes, PR #256, `STO-1272` Brainstorm, `STO-1164` Series filter tabs, QA/SEO) from Wave 2 (V1.1: `STO-1283` semantic retrieval, `STO-1273` EPUB/PDF, `STO-1274` AI scene summaries, `STO-1166` collaboration, `STO-1262`/`STO-1263` SillyTavern UI, `STO-1212` rich import, Codex revisions)? If any Wave 2 item is a hard V1 launch blocker, which one(s)?
2. **Adult Generator & Legal Pages (`STO-1340`, `STO-1338`):** `/tools/adult-writing-prompt-generator` is currently live on `main` (noindex) with no 18+ gate and 404 `/privacy` & `/terms`. Should Wave 1 temporarily gate/unpublish that route until Stripe + 18+ policy is finalized, or ship `/privacy`, `/terms`, and an 18+ gate immediately?
3. **Homepage Pricing, Claims & Waitlist (`STO-1341`, D2, D5):** Confirm whether to (a) remove `"Multi-series sharing"` from `PricingTable.tsx` / `page.tsx`, (b) keep or revise the current Free ($0) / Pro ($15/mo, $144/yr) / Studio ($35/mo) tiers, and (c) keep or remove `/waitlist` from `sitemap.ts`.
4. **Analytics & Stage Preview (`STO-1342`, `STO-1284`):** Confirm that **Better Stack** (currently live on `main`; GTM was reverted) is the approved V1 analytics stack, and whether the fixture-only **Stage** mode tab should be hidden behind a feature flag for V1.
