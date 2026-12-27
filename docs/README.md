# InkStory Project Documentation

Subsystem documentation for **InkStory**, a novel-writing and world-building application running on `vinext` + React 19 on Cloudflare Workers, Supabase Auth, and contract-first Prisma 8 against Supabase Postgres.

For repository setup and the REST endpoint table, see [README.md](../README.md). For the single-page system overview, see [ARCHITECTURE.md](../ARCHITECTURE.md). For coding and test conventions, see [AGENTS.md](../AGENTS.md).

## Documentation Map

| Guide                                                                          | Covers                                                                                                                                                           | Primary Modules                                                                                 |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Runtime & Data Layer](./runtime-and-data.md)                                  | `vinext`, Cloudflare Workers, `inkstory-response-store`, Prisma 8 per-request proxy, 18-model schema                                                             | `cloudflare.config.ts`, `vite.config.ts`, `src/lib/prisma.ts`, `prisma/contract.prisma`         |
| [Auth & Security](./auth-and-security.md)                                      | `src/proxy.ts` cookie refresh, Supabase SSR, Turnstile fail-closed gate, HSTS, DoH SSRF guard, ownership chains                                                  | `src/proxy.ts`, `src/lib/supabase/*`, `src/lib/turnstile.ts`, `src/lib/seo/security-headers.ts` |
| [Library & Writing Workspace](./library-and-writing-workspace.md)              | Dashboard library, onboarding starter bible, `WritingWorkspace` modes (`Writer`, `Stage`, `Architect`), TipTap editor, `PlanningGrid`, advisory locks, revisions | `src/lib/library/*`, `src/lib/writing/*`, `src/app/dashboard/novels/[id]/_components/*`         |
| [Story Codex & Context Assembly](./story-codex-and-context.md)                 | Codex CRUD, mention detection, BFS relation graph, temporal progressions, token budgeting, XML formatter, Lorebook/Card v2 interchange                           | `src/lib/codex/*`, `src/app/dashboard/codex/_components/*`                                      |
| [AI, Prompts & Craft Studio](./ai-prompts-and-craft.md)                        | Vercel AI Gateway fallback, encrypted BYOK credentials, server capability resolution, prompt contracts, Craft Studio tools                                       | `src/lib/ai/*`, `src/lib/prompts/*`, `src/lib/craft/*`                                          |
| [Import, Export & Billing](./import-export-and-billing.md)                     | 10 MB `.docx`/`.md`/`.html` import, Markdown/DOCX export, Stripe Checkout/Portal, idempotent `StripeWebhookEvent`, `FREE`/`PRO`/`STUDIO` quotas                  | `src/lib/import/*`, `src/lib/export/*`, `src/lib/billing/*`, `src/lib/stripe.ts`                |
| [Public Tools, Waitlist, SEO & Analytics](./public-tools-seo-and-analytics.md) | Seeded free writing generators, OpenRouter AI enrichment, waitlist, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, Better Stack & GTM                               | `src/lib/tools/*`, `src/lib/waitlist/*`, `src/lib/seo/*`, `src/lib/analytics/*`                 |

### Existing Feature & Audit Docs

- [Context Inspector Specification](./context-inspector.md) — additive telemetry contract and UI behavior for `POST /api/context/assemble`.
- [Launch Readiness Review](./LAUNCH_READINESS_REVIEW.md) — launch-readiness audit findings and remediation notes.
- Visual mode screenshots and verification report under `docs/design/jgf-128-modes/`.

### Keeping Docs Up to Date

- [docs-map.json](./docs-map.json) maps each architectural subsystem to its companion docs.
- Run `bun run docs:check` to validate relative links, referenced paths, Mermaid blocks, and schema/API/Craft-tool parity.
- Run `bun run docs:drift` to see which mapped docs may need review for the current branch diff.

## System Component Overview

```mermaid
flowchart TB
    subgraph Browser["Browser UI Surfaces"]
        Public["Public Landing, /tools/*, /waitlist"]
        AuthUI["/login, /signup (TurnstileWidget)"]
        DashUI["/dashboard, /dashboard/settings"]
        CodexUI["/dashboard/codex (CodexManager)"]
        WriteUI["/dashboard/novels/[id] (WritingWorkspace)"]
    end

    subgraph Worker["Cloudflare Worker: inkstory (vinext)"]
        Proxy["src/proxy.ts (Supabase cookie refresh)"]
        Pages["RSC Pages & Client Components"]
        Routes["49 API Route Handlers + /llms.txt"]
        Services["Domain Services (src/lib/*)"]
        Engines["Pure Engines (Codex, Craft, PlanningGrid, Tools)"]
        DbProxy["src/lib/prisma.ts (db proxy: per-request on Workers)"]
    end

    Cache["inkstory-response-store (R2 Cache Worker)"]

    subgraph External["External Services & Storage"]
        SupaAuth["Supabase Auth"]
        DB[("Supabase Postgres 17 (18 models)")]
        Turnstile["Cloudflare Turnstile Siteverify"]
        Gateway["Vercel AI Gateway"]
        BYOK["BYOK (OpenRouter, OpenAI, Anthropic, Ollama, LM Studio)"]
        ToolsOR["OpenRouter (Tools AI enrichment)"]
        Stripe["Stripe API & Webhooks"]
        OTLP["Cloudflare OTLP (newr, sentry, sentry-traces)"]
    end

    Public --> Proxy
    AuthUI --> Proxy
    DashUI --> Proxy
    CodexUI --> Proxy
    WriteUI --> Proxy

    Proxy --> Pages
    Proxy --> Routes
    Pages --> Services
    Routes --> Services
    Services --> Engines
    Services --> DbProxy
    DbProxy -->|"postgres-orm + after(close)"| DB

    Pages -.->|"response cache"| Cache
    Proxy -->|"updateSession"| SupaAuth
    Routes -->|"getUser / signIn / signUp"| SupaAuth
    Routes -->|"verifyTurnstileToken"| Turnstile
    Routes -->|"platform generate"| Gateway
    Routes -->|"explicit BYOK"| BYOK
    Routes -->|"backstory / premise"| ToolsOR
    Routes -->|"checkout / portal / verify"| Stripe
    Worker -.->|"production logs & traces"| OTLP
```
