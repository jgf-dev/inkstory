# Concepts Brief — InkStory (`syncodex.xyz`) V1 Launch Reconciliation & Delivery Plan

**Phase:** Phase 1 — Consolidated Concepts Brief (ready for Human Owner sign-off before Phase 2 Spec Authoring)  
**Issue:** `JGF-10`  
**Repository Baseline:** `jgf-dev/inkstory` `main` @ `08f069f` (`branch: agent/egm-elephant/6f178c91110b`)  
**Linear Baseline:** Team `STO` (`jgf-dev-team`), Project **Novel writing app** — 137 issues as recorded at discovery (`71 Done`, `66 non-Done`), 18 documents. Re-checked `2026-12-27`: **145** active project issues (`74 Done`, `71 non-Done`) — see the drift reconciliation in §3.1.

**Supporting Audit:** `docs/designs/inkstory-discovery-reconciliation.md` (updated with Phase 1 Goldfish factual corrections)

---

## 1. Canonical Brand, Deployment Topology & Domain Glossary

### 1.1 Canonical Naming & Product Identity

- **Canonical Public Brand:** **Syncodex** (`https://syncodex.xyz`) — currently transitioning from the working codebase/repo name **InkStory** (`jgf-dev/inkstory`, Linear project _"Novel writing app"_). Final brand naming across comparison/SEO pages remains an open marketing decision (`D9`); engineering copy defaults to the product's current `syncodex.xyz` metadata until `D9` is locked.
- **Deployment Topology:** Hosted on **Cloudflare Workers** via `vinext-cloudflare deploy` (`package.json:31`, `cloudflare.config.ts`) backed by **Supabase Auth + Postgres** (Prisma 8 contract-first ORM) and **Stripe** billing. GitHub Actions (`.github/workflows/ci.yml`) runs lint/typecheck/tests on `main` and `feat/**`, while production deploys to `syncodex.xyz` occur outside GitHub Actions (Cloudflare Workers Git integration / manual `bun run deploy`). Anything merged to `main` is treated as live or imminently live on `syncodex.xyz`.
- **Baseline Test Suite Inventory:** `tests/` contains **142 files** (**131** unit/DOM `*.test.*` suites, **3** Playwright E2E `*.spec.*` suites, and **8** test helper files). Live execution (`bun run test:no-db`, `bun run test:e2e`) was not run during Phase 1 read-only discovery and is a mandatory Wave 1A verification gate (`STO-1302`, `STO-1309`).

### 1.2 Inline Summary of External Linear Decisions Referenced Below

- **`STO-1287` (Release V1 requirements):** Umbrella Linear issue intended to lock the exact V1 launch cut vs. post-V1 deferrals. **Not part of the 66-issue non-Done inventory below:** it was archived (trashed) on 2026-12-07 while still in state `In Progress`, so it no longer appears in the project's active issue list. Its scope question is therefore carried by **Decision 1** in §4 rather than by an open ticket; re-open `STO-1287` (or file a replacement cut-line issue) if the Human Owner wants the approved cut tracked in Linear.
- **`D2` (Marketing Strategy — Waitlist PR #235):** Recommended _not_ merging `/waitlist` while public `/signup` is open (or using it solely as an updates list with no "coming soon" copy). Contrary to `D2`, `/waitlist` is already merged on `main`, listed in `sitemap.xml` (`src/lib/seo/site.ts:36`), and hardcoded in `WaitlistCta` (`src/app/_components/tools/ToolPage.tsx:167`) across all 3 public generator pages.
- **`D3` (Marketing Strategy — Adult Positioning Readiness):** Requires an approved 18+ gate design, published `/privacy` and `/terms` pages, and written Stripe restricted-business policy clearance before any adult-branded page goes live (`STO-1315` was marked "held", then closed as `Done` and archived on 2026-12-07 despite the blockers below). Contrary to `D3`, `/tools/adult-writing-prompt-generator` is already merged on `main` (`noindex`, omitted from sitemap, but publicly reachable with `<WaitlistCta>`).
- **`D5` (Marketing Strategy — Homepage Corrections):** Requires Human Owner sign-off on homepage pricing tiers, training/privacy claims, pinned-entry claims, and removing unbuilt `"Multi-series sharing"` (`STO-1166`).
- **`D8` (Marketing Strategy — SillyTavern Export UI Priority):** Recommends treating Character Card V2 / Lorebook export UI (`STO-1262`, `STO-1263`) as a lower-priority post-launch unlock rather than a V1 launch wedge, because roleplay writers cite memory/continuity first.

### 1.3 Domain & Cross-Tracker Glossary

- **Codex:** The author's structured story bible (Characters, Locations, Items, Lore, Factions, Concepts) with aliases, tags, relations, and scene-linked **Progressions** (chronological attribute updates that evolve as reading order advances).
- **Context Inspector (`STO-1264`):** UI drawer showing exact Codex entries, scene data, and per-source token counts injected into an AI prompt within the plan's token budget.
- **Craft Studio (`STO-1266`):** Six code-owned inline prose tools (`describe`, `expand`, `rewrite`, `show_dont_tell`, `transition`, `brainstorm`). Five are live on `main`; `brainstorm` (`STO-1272`) is backend-only on a conflicted branch.
- **Operating Modes (`STO-1284`, designed in prior tracker `JGF-128`):** Progressive-disclosure workspace modes — **Writer** (distraction-free drafting), **Architect** (outliner + planning grid + Codex/AI drawers), and **Stage** (multi-character interactive rehearsal). **Stage** and **Enact-to-Prose** (`STO-1276`–`STO-1279`) are Post-V1; `StageConsolePanel.tsx` currently renders hardcoded mock fixtures (`Mara` / `Harbormaster Qhu` in `src/lib/stage/fixtures.ts`).
- **Capability-Gated Controls / Samplers (`STO-1265`):** Provider-aware model parameters (temperature, top-p, penalties, etc.) gated by each model's declared capability profile.
- **Workshop Chat (`STO-1283`):** Planned conversational brainstorming/search surface backed by separate semantic retrieval (distinct from deterministic scene generation context).
- **Dual-Pass Generation (`STO-1280`):** Post-V1 architecture separating structured narrative-state updates from prose generation.
- **SillyTavern Lorebook / Character Card V2 (`STO-1262`, `STO-1263`):** Community JSON/PNG interchange formats for portable characters and worldbuilding entries.
- **AEO (Answer Engine Optimization):** Structuring public pages and question maps (`STO-1347`) for citation by AI answer engines.

---

## 2. Agreed Strategic Direction & Sliced Wave Plan

### Core Hypothesis

`jgf-dev/inkstory` is **~80–85% built** for a paid V1 launch, not 54% as Linear reports. Rather than dispatching Engineering into all 38 open `Todo` tickets at once, we slice remaining work into **three execution waves** with strict launch-gate isolation:

### 2.1 Wave 1A — Hard V1 Launch Gate (Must Ship Before Paid Public Launch)

**V1 Launch Exit Criteria:** Public paid SaaS launch at `syncodex.xyz` where (1) Stripe checkout matches real enforced entitlements, (2) legal/compliance risk is zeroed out, (3) platform AI gateway spend cannot be drained by Free or scripted accounts, (4) server-side errors in billing/AI/DB are observable, (5) no mock/fixture UI or broken waitlist funnels are exposed, and (6) the full Vitest suite (`bun run test` — all 131 unit/DOM suites, including the 21 DB-backed suites that `bun run test:no-db` skips) plus Playwright E2E (`bun run test:e2e` — 3 suites) pass on `main`.

1. **Unconditional Legal Pages (`STO-1338`):** Publish `/privacy` and `/terms` (copy supplied/approved by Human Owner) and link them in global footer/signup/checkout.
2. **Adult Generator Risk Removal (`STO-1340`):** Unpublish (404/remove) `/tools/adult-writing-prompt-generator` from `syncodex.xyz` and remove cross-links from sibling `MoreToolsSection` components until Stripe restricted-business policy is cleared in writing (a client-side 18+ modal alone does not cure Stripe merchant-domain risk).
3. **Billing & Pricing Integrity (`STO-1341`, `STO-1344`):**
   - Remove unbuilt `"Multi-series sharing"` from `src/app/_components/PricingTable.tsx:51`, and correct the privacy FAQ claim at `src/app/page.tsx:64` (`"Studio's series sharing is opt-in per series"` — series sharing is not built, so this is a false privacy/feature claim).
   - **Collapse Wave 1 to 2 tiers (`Free` + `Author Pro`)** by hiding `STUDIO` ($35/mo) in `PricingTable.tsx` and rejecting `plan: "STUDIO"` in `src/app/api/billing/checkout/route.ts` — because `src/lib/billing/plans.ts:29-48` gives `PRO` and `STUDIO` identical limits (`UNLIMITED` novels/entries, `6000` context tokens) and `seriesSharing: true` is dead code referenced nowhere in `src/`.
4. **Platform AI Spend Guard (New P0 Gate):**
   - Per-request context ceilings (4k Free / 6k Pro) already shipped in PR #256 (`STO-1209`, merged 2026-12-13) — no merge step remains.
   - Eliminate unmetered `AI_GATEWAY_API_KEY` (`anthropic/claude-sonnet-4.6`, up to `MAX_OUTPUT_TOKENS = 4096`) exposure on `/api/ai/generate` and `/api/craft/[tool]` by either **(Option A)** restricting Free tier to BYOK/copy-prompt + adding burst rate-limiting (reusing `createRateLimiter` in `src/lib/tools/shared/rate-limit.ts`) and a DB-backed monthly cap for Pro, OR **(Option B)** launching Wave 1A with `AI_GATEWAY_API_KEY` unset (already handled by `platformUnconfigured()` in `src/lib/ai/execute.ts:90`, enabling BYOK + prompt copy/paste at zero COGS).
5. **Server-Side Observability & DB Readiness (New P0 Gate):**
   - Wire server-side error capture around `/api/billing/webhook`, `/api/ai/*`, `/api/craft/*`, and DB errors. **Update (2026-12-27):** `cloudflare.config.ts` now exports production Workers Observability logs/traces to **New Relic (`newr`) and Sentry (`sentry`, `sentry-traces`) OTLP destinations** (PR #232, merged 2026-11-26), and `origin/add-sentry` no longer exists (`add-sentry` PR #231 was **closed**, not merged). That covers platform-level request errors, uncaught exceptions, and invocations — it does **not** provide application-level context (which billing customer, which plan, which AI route/credits state). Remaining Wave 1A work: assert an alert actually fires for a forced `/api/billing/webhook` failure, and add a **DB readiness probe** (separate from the static liveness probe in `src/app/api/health/route.ts`, which touches no DB).
   - Verify `STO-1355` (Better Stack client telemetry) and reconcile `STO-1339` (`Pull request`) / `STO-1342` (`Done`) / `STO-1353` (`Done` despite GTM revert) so Linear matches `main`.
6. **Stage Mode Isolation (`STO-1284`):** Add a dedicated `STAGE_MODE_ENABLED` flag (default `false` for V1) in `ModeSwitcher.tsx` — _not_ the coarse `NEXT_PUBLIC_INKSTORY_OPERATING_MODES=0` toggle (`WritingWorkspace.tsx:57`) which hides `Writer` mode too — and coerce persisted `"stage"` values in `src/lib/ui/preferences.ts:11,37` / `WritingWorkspace.tsx:102` to `"architect"` so `Writer` and `Architect` stay live and no user is stranded in fixture mode.
7. **Waitlist Funnel Fix (`STO-1320` / D2):** Swap `WaitlistCta` (`src/app/_components/tools/ToolPage.tsx:167`) on kept public generators (`/tools/character-name-generator`, `/tools/story-trope-generator`) to a direct `/signup` CTA, and remove `/waitlist` from `PUBLIC_PAGES` (`src/lib/seo/site.ts:36`) (or redirect `/waitlist` → `/signup`).
8. **Prisma 8 RC Safety Hygiene:** Before any Wave 1A/Wave 2 production schema change, align `package.json` Prisma versions (`@prisma/orm-postgres: 8.0.0-rc.24` vs `prisma`/`@prisma/cli: 8.0.0-rc.34` — 10-RC skew) and document a verified Supabase snapshot + `db:verify` / rollback procedure for contract-only `prisma/contract.prisma`.
9. **QA & Search Console Readiness (`STO-1302`, `STO-1309`, `STO-1349`):** Run and pass the full Vitest suite (`bun run test` — `131` unit/DOM suites, including the `21` DB-backed suites that `test:no-db` excludes) + Playwright E2E (`bun run test:e2e` — `3` suites), verify `www` → bare `syncodex.xyz` 301 redirect, and submit `sitemap.xml` in Search Console. Note: CI's `build` job only runs `test:no-db`; the DB-backed suites run through `scripts/test-db.ts` against a disposable Postgres, so a green `build` job alone does not satisfy this gate.

### 2.2 Wave 1B — Immediate Post-Gate V1 Fast-Follows (Non-Blocking)

- `STO-1164`: Add `All / Series / Book-only` scope filter tabs in `CodexManager.tsx` (backend scoping already live).
- `STO-1266` / `STO-1272` (`brainstorm` Craft tool) — **re-scoped 2026-12-27:** `STO-1272` is `Done` in Linear and its branch `feat/sto-1272-craft-brainstorm` is gone; PR #199 was **closed unmerged** on 2026-11-22, and `brainstorm` is **not** registered in `src/lib/craft/tools.ts` on `main` (`CRAFT_TOOL_IDS` still has 5 entries; `tests/craft-tools.test.ts` asserts `isCraftToolId("brainstorm") === false`). The prompt-contract keys (`craft.brainstorm_kind`, `craft.brainstorm_count`) already exist in `src/lib/prompts/contracts.ts`, so the remaining work is (a) register the tool in the `CraftToolDefinition` registry, (b) build the `CraftPanel.tsx` `kind: "options"` picker/insert UI, and (c) reopen `STO-1272` (or accept it as a knowingly-deferred Wave 2 item per Decision 9). The old "resolve 6-file conflicts" plan is obsolete.
- SEO/AEO content & demo assets (`STO-1354`, `STO-1322`, `STO-1345`, `STO-1346`, `STO-1347`, `STO-1348`) and brand/logo deliverables (`STO-1303`–`STO-1307`).
- `STO-1343`: Implement 18+ gate _only after_ `STO-1340` obtains written Stripe clearance.

### 2.3 Wave 2 — V1.1 Capabilities (Scoped Individually via EGM Phase 2 Specs)

Ordered by architectural risk and value:

1. **Low blast radius (recommended first):** `STO-1274` (AI scene summaries — populates existing `scene.summary` already read by `/api/ai/generate` and `CONTEXT_SLICES`), `STO-1165` delta (CodexEntry revision history; Scene revisions are already shipped), `STO-1256` (planning view polish).
2. **Medium blast radius / runtime constraints:** `STO-1273` (EPUB/PDF export — **Cloudflare Workers isolate constraint**: headless browser/heavy PDF libs cannot run in Workers; recommend pure-JS EPUB first, print-CSS or external worker for PDF), `STO-1262` & `STO-1263` (SillyTavern Lorebook & Character Card V2 dashboard UI; backend 100% done, low priority per `D8`), `STO-1212` (rich import formatting/images).
3. **High blast radius (firmly V1.1+):** `STO-1283` (separate semantic retrieval + Workshop Chat — requires vector storage/embeddings/index sync; `src/lib/prompts/contracts.ts:57` explicitly bans semantic slice in v1), `STO-1166` (Basic Collaboration / Studio tier — multi-user authz & sharing), and agent-facing discovery cluster (`STO-1326`, `STO-1327`, `STO-1329`, `STO-1330`).

### 2.4 Explicit Non-Goals & Housekeeping Rules

- **Post-V1 Backlog (13 issues):** Keep `STO-1259`, `STO-1276`–`STO-1282`, `STO-1292`, `STO-1328`, `STO-1350`–`STO-1352` deferred.
- **Linear Reconciliation Mechanics (Time-Boxed):** Do **not** block Wave 1A on re-auditing the whole project (145 issues, 71 non-Done as of 2026-12-27 — see the drift note in §3). After Human Owner sign-off, time-box Linear updates (executed by Human Owner or an authorized Linear sync step) to: (a) locking Wave 1A/1B tickets + `STO-1287`, (b) closing `STO-1339` / annotating `STO-1353` (GTM revert), (c) splitting `STO-1165` (Scene Done / CodexEntry Wave 2), and (d) cancelling the 7 retired marketing issues (`STO-1357`–`STO-1363`).
- **`jgf-dev/linear-story` & Stale Remote Branches:** Explicitly **out of scope** for Wave 1A; archive `linear-story` (still a non-empty repo) asynchronously post-launch. The "~35 stale remote branches" concern from discovery no longer applies: `jgf-dev/inkstory` now has only **3** branches (`main`, `preview`, `agent/egm-elephant/6f178c91110b`), and the three candidate branches named in the audit doc are gone — PR #256 merged 2026-12-13, PR #199 (`feat/sto-1272-craft-brainstorm`) was **closed unmerged** on 2026-11-22, and `add-sentry` (PR #231) was **closed unmerged** on 2026-11-24 with the observability need later covered by PR #232. No branch pruning is required.

---

## 3. Open-Ticket Disposition Table (66 Dispositioned IDs of 71 Non-Done at Discovery Baseline)

Every non-Done issue captured in the discovery snapshot of Linear project **Novel writing app** (`2026-12-07`: `1 Check Completion + 2 Pull request + 8 In Progress + 35 Todo + 20 Backlog = 66`) is dispositioned below. `STO-1287` is **excluded by construction** — it was archived on `2026-12-07` and is not part of the active project inventory (see §1.2). The snapshot itself was incomplete: five further baseline-open issues were omitted when it was taken — see §3.1.

### 3.1 Drift Since the Discovery Baseline (re-checked `2026-12-27`)

The project now holds **145 active issues** (`74 Done`, `71 non-Done`). The identity is:

> 66 non-Done **in the discovery snapshot** − 4 completed (`STO-1146`, `STO-1209`, `STO-1342`, `STO-1354`) + 9 non-Done **not in the snapshot** = **71 non-Done**
> 71 `Done` in the snapshot + 4 newly completed − 1 archived-`Done` (`STO-1315`, archived `2026-12-07` but still counted in the snapshot's 71) = **74 Done**
> 137 in the snapshot + 9 filed since − 1 archived-`Done` (`STO-1315`) = **145 total**

The "9 not in the snapshot" is the important number: only 4 of them (`STO-1515`–`STO-1518`) postdate `2026-12-07`; the other 5 already existed and were simply omitted from the snapshot.

The disposition rows below remain the correct plan, but they are _not_ an accurate description of current Linear state until the reconciliation in Decision 10 runs.

| Drift                                                | IDs                                                                                                                                                                                                       | Effect on this plan                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Completed since baseline                             | `STO-1209` (`Pull request` → `Done`; PR #256 merged 2026-12-13), `STO-1146` (Epic 4 umbrella), `STO-1342` (analytics account), `STO-1354` (SEO audit fixes)                                               | Wave 1A items 4 and 5 are partly discharged. The **spend guard itself is still unbuilt**: PR #256 only added the per-plan context ceiling, so the Wave 1A platform-AI-spend gate in §2.1 item 4 remains open and must be re-ticketed.                                                                                                                                                                      |
| State moved                                          | `STO-1339` `In Progress` → `Pull request`                                                                                                                                                                 | Still open; close it as part of Wave 1A analytics reconciliation.                                                                                                                                                                                                                                                                                                                                          |
| Newly filed **before** baseline, never dispositioned | `STO-1162` (`5.1 – Import Pipeline`, child of `STO-1147`), `STO-1193` (`General: Testing and CI`, umbrella) + children `STO-1300`, `STO-1301`, `STO-1308` (Supabase migration / `workerd` Prisma defects) | **These are the real gap in the 66/66 claim.** All five were created on or before `2026-12-07` and are non-Done today, so the baseline snapshot of 66 undercounts open work by at least 5 — the "0 orphans, 100% coverage" line was not true when written. `STO-1300`/`STO-1301`/`STO-1308` are **defects, not planning polish**, and belong in Wave 1A review. `STO-1162` follows `STO-1147` into Wave 2. |
| Opened **after** baseline                            | `STO-1515`–`STO-1518` (E2E coverage children of `STO-1309`); `STO-1512` (already `Done`)                                                                                                                  | `STO-1515`–`STO-1518` extend the Wave 1A QA gate (`STO-1309`). `STO-1512` adds a `Done` ticket and needs no disposition.                                                                                                                                                                                                                                                                                   |

The table below is therefore accurate as a **plan** for the 66 IDs it names, and inaccurate as a **census** of open work: 9 open issues (`STO-1162`, `STO-1193`, `STO-1300`, `STO-1301`, `STO-1308`, `STO-1515`–`STO-1518`) carry no disposition. Note that 5 of those 9 were never in the snapshot at all, so the count of open work has been **71 or more** the whole time. Decision 10's Linear cleanup should add all 9.

| Disposition                              |  Count | Linear IDs & Target Action                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------- | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Wave 1A (Hard Launch Gate)**           |     14 | `STO-1338` (`/privacy` & `/terms`), `STO-1340` (unpublish adult generator pending Stripe), `STO-1341` & `STO-1344` (homepage claims + collapse `STUDIO`), `STO-1209` (PR #256 **merged 2026-12-13** — remaining work is the spend guard itself, re-ticket), `STO-1284` (Stage-only flag + pref coercion), `STO-1339` (close: Better Stack chosen), `STO-1342` (**Done** — verify server observability), `STO-1355` (verify live telemetry), `STO-1302` & `STO-1309` (QA & E2E pass, incl. `STO-1515`–`STO-1518`), `STO-1349` (Search Console sitemap + 301), `STO-1146` (**Done** — Epic 4 umbrella), `STO-1317` (Free generators umbrella — closes after `WaitlistCta` & adult disposition) |
| **Wave 1B (Post-Gate Fast-Follow)**      |     14 | `STO-1164` (`CodexManager` filter tabs), `STO-1266` (6th Craft tool `brainstorm` — or Wave 2 per Decision 9), `STO-1354`, `STO-1322`, `STO-1345`, `STO-1346`, `STO-1347`, `STO-1348` (SEO/AEO/demo/credits), `STO-1303`, `STO-1304`, `STO-1305`, `STO-1306`, `STO-1307` (brand/logo — Paperclip dep), `STO-1343` (18+ gate — blocked on `STO-1340` Stripe clearance)                                                                                                                                                                                                                                                                                                                         |
| **Wave 2 (V1.1 Fast-Follow)**            |     15 | `STO-1274` (AI scene summaries), `STO-1273` (EPUB/PDF — Workers constraint), `STO-1262`, `STO-1263` (SillyTavern UI), `STO-1212` (rich import), `STO-1165` (CodexEntry revisions delta; Scene portion Done), `STO-1256` (planning polish), `STO-1147` (Epic 5 umbrella), `STO-1283` (semantic retrieval + Workshop Chat), `STO-1148`, `STO-1166` (Collaboration / Studio), `STO-1326`, `STO-1327`, `STO-1329`, `STO-1330` (agent-facing surface)                                                                                                                                                                                                                                             |
| **Post-V1 / Backlog (Keep Deferred)**    |     13 | `STO-1259`, `STO-1276`, `STO-1277`, `STO-1278`, `STO-1279`, `STO-1280`, `STO-1281`, `STO-1282`, `STO-1292`, `STO-1328`, `STO-1350`, `STO-1351`, `STO-1352`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Planning / Meta (Close via `JGF-10`)** |      3 | `STO-1195` (Planning & Requirements), `STO-1206` & `STO-1207` (HF repo planning/recommendations — superseded by `STO-1189`–`STO-1191` & `STO-1262`/`STO-1263`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Cancel / Archive (Retired Marketing)** |      7 | `STO-1357`, `STO-1358`, `STO-1359`, `STO-1360`, `STO-1361`, `STO-1362`, `STO-1363` (retired in `InkStory Marketing Strategy - Latest`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Total Non-Done Accounted**             | **66** | **All 66 IDs that this table names are accounted for; there are 0 orphans among them.** This is **not** a census of open work: the true baseline was **71** non-Done, and `STO-1162`, `STO-1193`, `STO-1300`, `STO-1301`, `STO-1308` were already open when this ledger was written without receiving a disposition — see §3.1. _(`STO-1287` is excluded: archived `2026-12-07` while `In Progress` — see §1.2. `STO-1353` is `Done` in Linear despite PR #254 reverting GTM and must be annotated alongside `STO-1339`/`STO-1342`.)_                                                                                                                                                        |

> **Reading the counts:** the `Count` column counts **tickets assigned to that disposition**, not every `STO-` ID mentioned in the cell. Parenthetical cross-references (`STO-1340` in Wave 1B, `STO-1189`–`STO-1191` and `STO-1262`/`STO-1263` in Planning/Meta) point at tickets owned by another row and are not double-counted.

---

## 4. Atomic Human Owner Decisions Required for Phase 1 Sign-Off

Each decision below is single-topic and independent. Approving **Option A** across all 10 locks the Wave 1A / Wave 1B / Wave 2 plan for Phase 2 Spec Authoring.

> **Numbering note:** §2.2 and the Wave 1B row say "per Decision 9" for the optional Wave 2 deferral of `brainstorm`; older drafts (and `docs/designs/inkstory-discovery-reconciliation.md` §5) said "Decision 8". The consolidated list below is authoritative.

1. **V1 Launch Scope Cut (`STO-1287` — archived; re-open or replace to track the result):**
   - **Option A (Recommended):** Approve the Wave 1A (Hard Launch Gate) → Wave 1B (Non-Blocking Polish) → Wave 2 (V1.1: `STO-1274`, `STO-1273`, `STO-1283`, `STO-1166`, `STO-1262`/`STO-1263` UI, `STO-1212`, Codex revisions) split.
   - **Option B:** Pull specific Wave 2 item(s) into Wave 1A before paid launch (specify exact IDs; note `STO-1283` and `STO-1166` add multi-week architectural scope).

2. **Legal Pages (`/privacy` & `/terms`, `STO-1338`):**
   - **Option A (Recommended):** Unconditionally ship `/privacy` and `/terms` in Wave 1A using legal copy supplied/approved by Jeremy before enabling public Stripe checkout.
   - **Option B:** Draft standard template copy in Phase 2 for Jeremy's legal review/sign-off before Wave 1A deploy.

3. **Adult Writing Prompt Generator (`STO-1315`, `STO-1340`, `D3`):**
   - **Option A (Recommended):** Unpublish (404/remove) `/tools/adult-writing-prompt-generator` from `syncodex.xyz` and remove sibling `MoreToolsSection` links in Wave 1A until written Stripe restricted-business clearance is obtained (or host adult acquisition on a separate non-merchant domain).
   - **Option B:** Keep the route live on `syncodex.xyz` and implement a defined 18+ gate in Wave 1A (must specify exact gate mechanism—modal click-through vs. account DOB vs. ID verification—and accept Stripe underwriting risk).

4. **`STUDIO` Tier ($35/mo) & Homepage Claims (`STO-1341`, `STO-1344`, `D5`):**
   - **Option A (Recommended):** Collapse Wave 1A to **2 tiers (`Free` $0 + `Author Pro` $15/mo or $144/yr)** by hiding `STUDIO` in `PricingTable.tsx`, rejecting `plan: "STUDIO"` in `/api/billing/checkout`, and removing the unbuilt series-sharing claims (`PricingTable.tsx:51` feature bullet and the `page.tsx:64` privacy FAQ) until Wave 2 delivers real Studio entitlements.
   - **Option B:** Keep `STUDIO` ($35/mo) live in Wave 1A by defining and enforcing a real software entitlement delta (e.g., higher monthly AI quota or series-scoped Codex gating) before launch.

5. **Platform AI Gateway Spend Protection (New Wave 1A Gate):**
   - **Option A (Recommended):** Restrict `Free` tier to BYOK + copy-prompt (zero platform AI spend), add burst rate limiting (`createRateLimiter`) + a DB-backed monthly generation/token cap for `Author Pro` on `/api/ai/generate` and `/api/craft/[tool]`. (The per-plan context ceiling from `STO-1209`/PR #256 already shipped and is not part of this decision.)
   - **Option B:** Launch Wave 1A with `AI_GATEWAY_API_KEY` unset (BYOK + copy-prompt only via `platformUnconfigured()`, zero COGS risk) until full credits/metering (`STO-1348`) ships.

6. **Server-Side Observability & Analytics (`STO-1339`, `STO-1342`, `STO-1353`, `STO-1355`):**
   - **Option A (Recommended):** Confirm **Better Stack** as the canonical client analytics stack, verify live events (`STO-1355`), and close out the Wave 1A **server-side** gap: production Workers Observability already exports logs and traces to New Relic and Sentry OTLP destinations (`cloudflare.config.ts`, PR #232), so no Sentry SDK is needed — instead add application-level error context for `/api/billing/webhook`, `/api/ai/*`, and `/api/craft/*`, plus a DB-dependent readiness probe alongside the existing DB-free liveness probe in `src/app/api/health/route.ts`.
   - **Option B:** Re-introduce Google Tag Manager / GA4 instead of Better Stack, and specify the server-side error tracking tool for Wave 1A.

7. **Fixture `Stage` Mode Visibility (`STO-1284`):**
   - **Option A (Recommended):** Add a dedicated `STAGE_MODE_ENABLED=false` flag in `ModeSwitcher.tsx` (keeping `Writer` and `Architect` live) and coerce persisted `"stage"` preferences (`src/lib/ui/preferences.ts:37`, `WritingWorkspace.tsx:102`) to `"architect"` for Wave 1A.
   - **Option B:** Keep `Stage` mode visible in Wave 1A as a labeled fixture preview (`Mara` / `Harbormaster Qhu`).

8. **Waitlist Route & Generator CTAs (`STO-1320`, `D2`):**
   - **Option A (Recommended):** Swap `WaitlistCta` (`src/app/_components/tools/ToolPage.tsx:167`) on kept generators to point directly to `/signup`, and remove `/waitlist` from `PUBLIC_PAGES` (`src/lib/seo/site.ts:36`) (redirecting `/waitlist` → `/signup`).
   - **Option B:** Keep `/waitlist` live as a product-updates list with updated copy (no "coming soon" wording) and keep `WaitlistCta` pointing to it.

9. **6th Craft Studio Tool — `brainstorm` (`STO-1266` / `STO-1272`):**
   - **Option A (Recommended):** Reopen `STO-1272` and place it in **Wave 1B** (immediately after Wave 1A launch gate), scoped as (a) registering the tool in `src/lib/craft/tools.ts` (contract keys `craft.brainstorm_kind` / `craft.brainstorm_count` already exist) and (b) building the `CraftPanel.tsx` `kind: "options"` picker UI. The original branch is gone — this is a fresh implementation, not a rebase.
   - **Option B:** Leave `STO-1272` `Done` and ship V1 with the 5 live Craft Studio tools, accepting that Linear over-reports this feature as shipped.

10. **Time-Boxed Linear Cleanup & Prisma 8 RC Hygiene:**
    - **Option A (Recommended):** Authorize the time-boxed Linear reconciliation after sign-off (update Wave 1A/1B tickets + `STO-1287`, split `STO-1165`, annotate `STO-1353`, close `STO-1195`/`STO-1206`/`STO-1207`/`STO-1339`, cancel `STO-1357`–`STO-1363`) and require aligning `package.json` Prisma 8 RC versions + DB snapshot/rollback verification before any Wave 1A/Wave 2 schema change.
    - **Option B:** Hold all Linear mutations until Wave 1A code ships; keep current Prisma 8 RC pin skew as-is for Wave 1A.
