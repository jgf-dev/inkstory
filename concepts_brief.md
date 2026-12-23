# Concepts Brief — InkStory (`syncodex.xyz`) V1 Launch Reconciliation & Delivery Plan

**Phase:** Phase 1 — Consolidated Concepts Brief (ready for Human Owner sign-off before Phase 2 Spec Authoring)  
**Issue:** `JGF-10`  
**Repository Baseline:** `jgf-dev/inkstory` `main` @ `08f069f` (`branch: agent/egm-elephant/6f178c91110b`)  
**Linear Baseline:** Team `STO` (`jgf-dev-team`), Project **Novel writing app** — 137 issues (71 Done, 66 non-Done), 18 documents  
**Supporting Audit:** `docs/designs/inkstory-discovery-reconciliation.md` (updated with Phase 1 Goldfish factual corrections)

---

## 1. Canonical Brand, Deployment Topology & Domain Glossary

### 1.1 Canonical Naming & Product Identity
- **Canonical Public Brand:** **Syncodex** (`https://syncodex.xyz`) — currently transitioning from the working codebase/repo name **InkStory** (`jgf-dev/inkstory`, Linear project *"Novel writing app"*). Final brand naming across comparison/SEO pages remains an open marketing decision (`D9`); engineering copy defaults to the product's current `syncodex.xyz` metadata until `D9` is locked.
- **Deployment Topology:** Hosted on **Cloudflare Workers** via `vinext-cloudflare deploy` (`package.json:31`, `cloudflare.config.ts`) backed by **Supabase Auth + Postgres** (Prisma 8 contract-first ORM) and **Stripe** billing. GitHub Actions (`.github/workflows/ci.yml`) runs lint/typecheck/tests on `main` and `feat/**`, while production deploys to `syncodex.xyz` occur outside GitHub Actions (Cloudflare Workers Git integration / manual `bun run deploy`). Anything merged to `main` is treated as live or imminently live on `syncodex.xyz`.
- **Baseline Test Suite Inventory:** `tests/` contains **142 files** (**131** unit/DOM `*.test.*` suites, **3** Playwright E2E `*.spec.*` suites, and **8** test helper files). Live execution (`bun run test:no-db`, `bun run test:e2e`) was not run during Phase 1 read-only discovery and is a mandatory Wave 1A verification gate (`STO-1302`, `STO-1309`).

### 1.2 Inline Summary of External Linear Decisions Referenced Below
- **`STO-1287` (Release V1 requirements):** Umbrella Linear issue intended to lock the exact V1 launch cut vs. post-V1 deferrals. Currently `In Progress` without a finalized cut line.
- **`D2` (Marketing Strategy — Waitlist PR #235):** Recommended *not* merging `/waitlist` while public `/signup` is open (or using it solely as an updates list with no "coming soon" copy). Contrary to `D2`, `/waitlist` is already merged on `main`, listed in `sitemap.xml` (`src/lib/seo/site.ts:36`), and hardcoded in `WaitlistCta` (`src/app/_components/tools/ToolPage.tsx:167`) across all 3 public generator pages.
- **`D3` (Marketing Strategy — Adult Positioning Readiness):** Requires an approved 18+ gate design, published `/privacy` and `/terms` pages, and written Stripe restricted-business policy clearance before any adult-branded page goes live (`STO-1315` was marked "held"). Contrary to `D3`, `/tools/adult-writing-prompt-generator` is already merged on `main` (`noindex`, omitted from sitemap, but publicly reachable with `<WaitlistCta>`).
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
`jgf-dev/inkstory` is **~80–85% built** for a paid V1 launch, not 54% as Linear reports. Rather than dispatching Engineering into all 35 open `Todo` tickets at once, we slice remaining work into **three execution waves** with strict launch-gate isolation:

### 2.1 Wave 1A — Hard V1 Launch Gate (Must Ship Before Paid Public Launch)
**V1 Launch Exit Criteria:** Public paid SaaS launch at `syncodex.xyz` where (1) Stripe checkout matches real enforced entitlements, (2) legal/compliance risk is zeroed out, (3) platform AI gateway spend cannot be drained by Free or scripted accounts, (4) server-side errors in billing/AI/DB are observable, (5) no mock/fixture UI or broken waitlist funnels are exposed, and (6) `bun run test:no-db` + Playwright E2E pass on `main`.

1. **Unconditional Legal Pages (`STO-1338`):** Publish `/privacy` and `/terms` (copy supplied/approved by Human Owner) and link them in global footer/signup/checkout.
2. **Adult Generator Risk Removal (`STO-1340`):** Unpublish (404/remove) `/tools/adult-writing-prompt-generator` from `syncodex.xyz` and remove cross-links from sibling `MoreToolsSection` components until Stripe restricted-business policy is cleared in writing (a client-side 18+ modal alone does not cure Stripe merchant-domain risk).
3. **Billing & Pricing Integrity (`STO-1341`, `STO-1344`):**
   - Remove unbuilt `"Multi-series sharing"` from `src/app/page.tsx:64` and `src/app/_components/PricingTable.tsx:51`.
   - **Collapse Wave 1 to 2 tiers (`Free` + `Author Pro`)** by hiding `STUDIO` ($35/mo) in `PricingTable.tsx` and rejecting `plan: "STUDIO"` in `src/app/api/billing/checkout/route.ts` — because `src/lib/billing/plans.ts:29-48` gives `PRO` and `STUDIO` identical limits (`UNLIMITED` novels/entries, `6000` context tokens) and `seriesSharing: true` is dead code referenced nowhere in `src/`.
4. **Platform AI Spend Guard (New P0 Gate, paired with `STO-1209`):**
   - Merge open PR #256 (`STO-1209`, per-request context ceilings: 4k Free / 6k Pro).
   - Eliminate unmetered `AI_GATEWAY_API_KEY` (`anthropic/claude-sonnet-4.6`, up to `MAX_OUTPUT_TOKENS = 4096`) exposure on `/api/ai/generate` and `/api/craft/[tool]` by either **(Option A)** restricting Free tier to BYOK/copy-prompt + adding burst rate-limiting (reusing `createRateLimiter` in `src/lib/tools/shared/rate-limit.ts`) and a DB-backed monthly cap for Pro, OR **(Option B)** launching Wave 1A with `AI_GATEWAY_API_KEY` unset (already handled by `platformUnconfigured()` in `src/lib/ai/execute.ts:90`, enabling BYOK + prompt copy/paste at zero COGS).
5. **Server-Side Observability & DB Readiness (New P0 Gate):**
   - Wire server-side error capture around `/api/billing/webhook`, `/api/ai/*`, `/api/craft/*`, and DB errors — either adopting/rebasing `origin/add-sentry` (`src/instrument.server.ts`, `src/app/global-error.tsx`) or wiring structured Better Stack/Workers server logging — and add a DB readiness probe (separate from static `/api/health` liveness).
   - Verify Better Stack client telemetry (`STO-1355`) and reconcile `STO-1339` / `STO-1342` / `STO-1353`.
6. **Stage Mode Isolation (`STO-1284`):** Add a dedicated `STAGE_MODE_ENABLED` flag (default `false` for V1) in `ModeSwitcher.tsx` — *not* the coarse `NEXT_PUBLIC_INKSTORY_OPERATING_MODES=0` toggle (`WritingWorkspace.tsx:57`) which hides `Writer` mode too — and coerce persisted `"stage"` values in `src/lib/ui/preferences.ts:11,37` / `WritingWorkspace.tsx:102` to `"architect"` so `Writer` and `Architect` stay live and no user is stranded in fixture mode.
7. **Waitlist Funnel Fix (`STO-1320` / D2):** Swap `WaitlistCta` (`src/app/_components/tools/ToolPage.tsx:167`) on kept public generators (`/tools/character-name-generator`, `/tools/story-trope-generator`) to a direct `/signup` CTA, and remove `/waitlist` from `PUBLIC_PAGES` (`src/lib/seo/site.ts:36`) (or redirect `/waitlist` → `/signup`).
8. **Prisma 8 RC Safety Hygiene:** Before any Wave 1A/Wave 2 production schema change, align `package.json` Prisma versions (`@prisma/orm-postgres: 8.0.0-rc.24` vs `prisma`/`@prisma/cli: 8.0.0-rc.34` — 10-RC skew) and document a verified Supabase snapshot + `db:verify` / rollback procedure for contract-only `prisma/contract.prisma`.
9. **QA & Search Console Readiness (`STO-1302`, `STO-1309`, `STO-1349`):** Run and pass full unit/DOM (`131` suites) + Playwright E2E (`3` suites), verify `www` → bare `syncodex.xyz` 301 redirect, and submit `sitemap.xml` in Search Console.

### 2.2 Wave 1B — Immediate Post-Gate V1 Fast-Follows (Non-Blocking)
- `STO-1164`: Add `All / Series / Book-only` scope filter tabs in `CodexManager.tsx` (backend scoping already live).
- `STO-1266` / `STO-1272` (`brainstorm` Craft tool): Resolve 6-file conflicts on `origin/feat/sto-1272-craft-brainstorm` **and** build the missing `CraftPanel.tsx` `kind: "options"` picker/insert UI (or defer to Wave 2 per Decision 8).
- SEO/AEO content & demo assets (`STO-1354`, `STO-1322`, `STO-1345`, `STO-1346`, `STO-1347`, `STO-1348`) and brand/logo deliverables (`STO-1303`–`STO-1307`).
- `STO-1343`: Implement 18+ gate *only after* `STO-1340` obtains written Stripe clearance.

### 2.3 Wave 2 — V1.1 Capabilities (Scoped Individually via EGM Phase 2 Specs)
Ordered by architectural risk and value:
1. **Low blast radius (recommended first):** `STO-1274` (AI scene summaries — populates existing `scene.summary` already read by `/api/ai/generate` and `CONTEXT_SLICES`), `STO-1165` delta (CodexEntry revision history; Scene revisions are already shipped), `STO-1256` (planning view polish).
2. **Medium blast radius / runtime constraints:** `STO-1273` (EPUB/PDF export — **Cloudflare Workers isolate constraint**: headless browser/heavy PDF libs cannot run in Workers; recommend pure-JS EPUB first, print-CSS or external worker for PDF), `STO-1262` & `STO-1263` (SillyTavern Lorebook & Character Card V2 dashboard UI; backend 100% done, low priority per `D8`), `STO-1212` (rich import formatting/images).
3. **High blast radius (firmly V1.1+):** `STO-1283` (separate semantic retrieval + Workshop Chat — requires vector storage/embeddings/index sync; `src/lib/prompts/contracts.ts:57` explicitly bans semantic slice in v1), `STO-1166` (Basic Collaboration / Studio tier — multi-user authz & sharing), and agent-facing discovery cluster (`STO-1326`, `STO-1327`, `STO-1329`, `STO-1330`).

### 2.4 Explicit Non-Goals & Housekeeping Rules
- **Post-V1 Backlog (13 issues):** Keep `STO-1259`, `STO-1276`–`STO-1282`, `STO-1292`, `STO-1328`, `STO-1350`–`STO-1352` deferred.
- **Linear Reconciliation Mechanics (Time-Boxed):** Do **not** block Wave 1A on auditing all 137 tickets. After Human Owner sign-off, time-box Linear updates (executed by Human Owner or an authorized Linear sync step) to: (a) locking Wave 1A/1B tickets + `STO-1287`, (b) closing `STO-1339` / annotating `STO-1353` (GTM revert), (c) splitting `STO-1165` (Scene Done / CodexEntry Wave 2), and (d) cancelling the 7 retired marketing issues (`STO-1357`–`STO-1363`).
- **`jgf-dev/linear-story` & ~35 Stale Remote Branches:** Explicitly **out of scope** for Wave 1A; archive `linear-story` and prune merged/stale branches asynchronously post-launch.

---

## 3. Complete Open-Ticket Disposition Table (66 / 66 Non-Done Linear Issues)

Every non-Done issue in Linear project **Novel writing app** (`1 Check Completion + 2 Pull request + 8 In Progress + 35 Todo + 20 Backlog = 66`) is accounted for below with zero orphaned IDs.

| Disposition | Count | Linear IDs & Target Action |
| --- | ---: | --- |
| **Wave 1A (Hard Launch Gate)** | 14 | `STO-1338` (`/privacy` & `/terms`), `STO-1340` (unpublish adult generator pending Stripe), `STO-1341` & `STO-1344` (homepage claims + collapse `STUDIO`), `STO-1209` (merge PR #256 + add spend guard), `STO-1284` (Stage-only flag + pref coercion), `STO-1339` (close: Better Stack chosen), `STO-1342` (reconcile Better Stack + server observability), `STO-1355` (verify live telemetry), `STO-1302` & `STO-1309` (QA & E2E pass), `STO-1349` (Search Console sitemap + 301), `STO-1146` (Epic 4 umbrella — closes with `STO-1209`), `STO-1317` (Free generators umbrella — closes after `WaitlistCta` & adult disposition) |
| **Wave 1B (Post-Gate Fast-Follow)** | 14 | `STO-1164` (`CodexManager` filter tabs), `STO-1266` (6th Craft tool `brainstorm` — or Wave 2 per Decision 8), `STO-1354`, `STO-1322`, `STO-1345`, `STO-1346`, `STO-1347`, `STO-1348` (SEO/AEO/demo/credits), `STO-1303`, `STO-1304`, `STO-1305`, `STO-1306`, `STO-1307` (brand/logo — Paperclip dep), `STO-1343` (18+ gate — blocked on `STO-1340` Stripe clearance) |
| **Wave 2 (V1.1 Fast-Follow)** | 15 | `STO-1274` (AI scene summaries), `STO-1273` (EPUB/PDF — Workers constraint), `STO-1262`, `STO-1263` (SillyTavern UI), `STO-1212` (rich import), `STO-1165` (CodexEntry revisions delta; Scene portion Done), `STO-1256` (planning polish), `STO-1147` (Epic 5 umbrella), `STO-1283` (semantic retrieval + Workshop Chat), `STO-1148`, `STO-1166` (Collaboration / Studio), `STO-1326`, `STO-1327`, `STO-1329`, `STO-1330` (agent-facing surface) |
| **Post-V1 / Backlog (Keep Deferred)** | 13 | `STO-1259`, `STO-1276`, `STO-1277`, `STO-1278`, `STO-1279`, `STO-1280`, `STO-1281`, `STO-1282`, `STO-1292`, `STO-1328`, `STO-1350`, `STO-1351`, `STO-1352` |
| **Planning / Meta (Close via `JGF-10`)** | 3 | `STO-1195` (Planning & Requirements), `STO-1206` & `STO-1207` (HF repo planning/recommendations — superseded by `STO-1189`–`STO-1191` & `STO-1262`/`STO-1263`) |
| **Cancel / Archive (Retired Marketing)** | 7 | `STO-1357`, `STO-1358`, `STO-1359`, `STO-1360`, `STO-1361`, `STO-1362`, `STO-1363` (retired in `InkStory Marketing Strategy - Latest`) |
| **Total Non-Done Accounted** | **66** | **100% coverage (0 orphans).** *(Note: `STO-1353` is currently `Done` in Linear despite PR #254 reverting GTM and should be annotated/reconciled alongside `STO-1339`/`STO-1342`.)* |

---

## 4. Atomic Human Owner Decisions Required for Phase 1 Sign-Off

Each decision below is single-topic and independent. Approving **Option A** across all 10 locks the Wave 1A / Wave 1B / Wave 2 plan for Phase 2 Spec Authoring.

1. **V1 Launch Scope Cut (`STO-1287`):**
   - **Option A (Recommended):** Approve the Wave 1A (Hard Launch Gate) → Wave 1B (Non-Blocking Polish) → Wave 2 (V1.1: `STO-1274`, `STO-1273`, `STO-1283`, `STO-1166`, `STO-1262`/`STO-1263` UI, `STO-1212`, Codex revisions) split.
   - **Option B:** Pull specific Wave 2 item(s) into Wave 1A before paid launch (specify exact IDs; note `STO-1283` and `STO-1166` add multi-week architectural scope).

2. **Legal Pages (`/privacy` & `/terms`, `STO-1338`):**
   - **Option A (Recommended):** Unconditionally ship `/privacy` and `/terms` in Wave 1A using legal copy supplied/approved by Jeremy before enabling public Stripe checkout.
   - **Option B:** Draft standard template copy in Phase 2 for Jeremy's legal review/sign-off before Wave 1A deploy.

3. **Adult Writing Prompt Generator (`STO-1315`, `STO-1340`, `D3`):**
   - **Option A (Recommended):** Unpublish (404/remove) `/tools/adult-writing-prompt-generator` from `syncodex.xyz` and remove sibling `MoreToolsSection` links in Wave 1A until written Stripe restricted-business clearance is obtained (or host adult acquisition on a separate non-merchant domain).
   - **Option B:** Keep the route live on `syncodex.xyz` and implement a defined 18+ gate in Wave 1A (must specify exact gate mechanism—modal click-through vs. account DOB vs. ID verification—and accept Stripe underwriting risk).

4. **`STUDIO` Tier ($35/mo) & Homepage Claims (`STO-1341`, `STO-1344`, `D5`):**
   - **Option A (Recommended):** Collapse Wave 1A to **2 tiers (`Free` $0 + `Author Pro` $15/mo or $144/yr)** by hiding `STUDIO` in `PricingTable.tsx`, rejecting `plan: "STUDIO"` in `/api/billing/checkout`, and removing `"Multi-series sharing"` from `page.tsx` and `PricingTable.tsx` until Wave 2 delivers real Studio entitlements.
   - **Option B:** Keep `STUDIO` ($35/mo) live in Wave 1A by defining and enforcing a real software entitlement delta (e.g., higher monthly AI quota or series-scoped Codex gating) before launch.

5. **Platform AI Gateway Spend Protection (New Wave 1A Gate):**
   - **Option A (Recommended):** Restrict `Free` tier to BYOK + copy-prompt (zero platform AI spend), add burst rate limiting (`createRateLimiter`) + a DB-backed monthly generation/token cap for `Author Pro` on `/api/ai/generate` and `/api/craft/[tool]`, and merge PR #256 (`STO-1209`).
   - **Option B:** Launch Wave 1A with `AI_GATEWAY_API_KEY` unset (BYOK + copy-prompt only via `platformUnconfigured()`, zero COGS risk) until full credits/metering (`STO-1348`) ships.

6. **Server-Side Observability & Analytics (`STO-1339`, `STO-1342`, `STO-1353`, `STO-1355`):**
   - **Option A (Recommended):** Confirm **Better Stack** as the canonical client analytics stack, verify live events (`STO-1355`), and add Wave 1A **server-side error capture** (evaluate/adopt `origin/add-sentry` or structured Better Stack server logging) plus a DB readiness probe for `/api/billing/webhook`, `/api/ai/*`, and `/api/craft/*`.
   - **Option B:** Re-introduce Google Tag Manager / GA4 instead of Better Stack, and specify the server-side error tracking tool for Wave 1A.

7. **Fixture `Stage` Mode Visibility (`STO-1284`):**
   - **Option A (Recommended):** Add a dedicated `STAGE_MODE_ENABLED=false` flag in `ModeSwitcher.tsx` (keeping `Writer` and `Architect` live) and coerce persisted `"stage"` preferences (`src/lib/ui/preferences.ts:37`, `WritingWorkspace.tsx:102`) to `"architect"` for Wave 1A.
   - **Option B:** Keep `Stage` mode visible in Wave 1A as a labeled fixture preview (`Mara` / `Harbormaster Qhu`).

8. **Waitlist Route & Generator CTAs (`STO-1320`, `D2`):**
   - **Option A (Recommended):** Swap `WaitlistCta` (`src/app/_components/tools/ToolPage.tsx:167`) on kept generators to point directly to `/signup`, and remove `/waitlist` from `PUBLIC_PAGES` (`src/lib/seo/site.ts:36`) (redirecting `/waitlist` → `/signup`).
   - **Option B:** Keep `/waitlist` live as a product-updates list with updated copy (no "coming soon" wording) and keep `WaitlistCta` pointing to it.

9. **6th Craft Studio Tool — `brainstorm` (`STO-1266` / `STO-1272`):**
   - **Option A (Recommended):** Place `STO-1272` in **Wave 1B** (immediately after Wave 1A launch gate) scoped for both the 6-file conflict resolution on `origin/feat/sto-1272-craft-brainstorm` and the missing `CraftPanel.tsx` `kind: "options"` picker UI.
   - **Option B:** Defer `STO-1272` to Wave 2 (ship V1 with the 5 live Craft Studio tools).

10. **Time-Boxed Linear Cleanup & Prisma 8 RC Hygiene:**
    - **Option A (Recommended):** Authorize the time-boxed Linear reconciliation after sign-off (update Wave 1A/1B tickets + `STO-1287`, split `STO-1165`, annotate `STO-1353`, close `STO-1195`/`STO-1206`/`STO-1207`/`STO-1339`, cancel `STO-1357`–`STO-1363`) and require aligning `package.json` Prisma 8 RC versions + DB snapshot/rollback verification before any Wave 1A/Wave 2 schema change.
    - **Option B:** Hold all Linear mutations until Wave 1A code ships; keep current Prisma 8 RC pin skew as-is for Wave 1A.
