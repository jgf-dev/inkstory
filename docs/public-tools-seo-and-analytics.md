# Public Writing Tools, Waitlist, SEO & Analytics

InkStory exposes crawler-discoverable public pages, free writing generators (deterministic engines plus optional rate-limited OpenRouter enrichment), a pre-launch waitlist, SEO discovery endpoints, and strictly gated browser/worker telemetry.

## Public Generators, Waitlist & SEO Discovery

- **Shared Tool UI (`src/app/_components/tools/*`)**: `ToolPage.tsx`, `ResultActions.tsx`, and `useCopyFeedback.ts` power the three free generator pages:
  - `/tools/character-name-generator` (`src/lib/tools/name-generator/*` + optional `POST /api/tools/character-backstory`)
  - `/tools/story-trope-generator` (`src/lib/tools/story-tropes/*` + optional `POST /api/tools/trope-premise`)
  - `/tools/adult-writing-prompt-generator` (`src/lib/tools/adult-prompts/*`; intentionally kept out of `PUBLIC_PAGES` / `/sitemap.xml` with `noindex` until compliance blockers clear)
- **Deterministic Core + Resilient AI Mode**: `getCharacterBackstory` (`src/lib/tools/character-backstory/service.ts`) and `getTropePremise` (`src/lib/tools/trope-premise/service.ts`) check `TOOLS_OPENROUTER_API_KEY` and use `sharedToolAiLimiters` (`src/lib/tools/shared/rate-limit.ts`) — a shared per-IP (`5/min`, `20/hr`) and per-isolate global (`300/hr`) limiter pair across all public AI tool routes sharing `TOOLS_OPENROUTER_API_KEY`. Missing keys, rate limits, timeouts, or invalid provider responses fall back silently to deterministic template/combo output.
- **Waitlist (`/waitlist`, `POST /api/waitlist`)**: `WaitlistForm.tsx` submits to `src/lib/waitlist/validation.ts` + `addWaitlistSignup` (`src/lib/waitlist/service.ts`), using `createAndCount(..., { onConflict: "skip", conflictOn: ["email"] })` on `WaitlistSignup` so duplicate emails succeed idempotently without leaking membership.
- **SEO & Discovery (`src/lib/seo/*`)**:
  - `src/lib/seo/site.ts` defines canonical `SITE_URL` (`https://syncodex.xyz`), `PUBLIC_PAGES`, `publicPageSeo` (strips query/hash params from canonical and Open Graph URLs), `DISALLOWED_PREFIXES` (`/api/`, `/auth/`, `/dashboard`), `AUTH_PAGE_ROBOTS` (`noindex, follow` on `/login` and `/signup`), and `NOINDEX_ROBOTS`.
  - `src/app/robots.ts` serves `/robots.txt`, `src/app/sitemap.ts` serves `/sitemap.xml`, and `src/app/llms.txt/route.ts` renders `src/lib/seo/llms.ts` as `text/plain; charset=utf-8` (all excluded from `src/proxy.ts` session checks).

```mermaid
flowchart TD
    Visitor["Visitor / Crawler"] --> PublicPages["Public Pages (/, /tools/*, /waitlist)"]
    Visitor --> CrawlerRoutes["Discovery (/robots.txt, /sitemap.xml, /llms.txt)"]

    PublicPages --> ToolUI["Shared Tool UI (ToolPage, ResultActions, useCopyFeedback)"]
    ToolUI --> SeedEngines["Deterministic Engines (name-generator, story-tropes, adult-prompts)"]

    ToolUI -->|"AI mode toggle"| ToolAPI["/api/tools/character-backstory & /api/tools/trope-premise"]
    ToolAPI --> RateLimit["Shared Limiters: Per-IP (5/m, 20/h) & Isolate (300/h)"]
    RateLimit -->|"allowed + key set"| OpenRouter["OpenRouter API (tools/shared/openrouter.ts)"]
    RateLimit -->|"limit hit or unconfigured"| Fallback["Silent Template / Combo Fallback"]
    OpenRouter -->|"timeout or error"| Fallback

    PublicPages --> WaitUI["/waitlist (WaitlistForm)"]
    WaitUI --> WaitAPI["POST /api/waitlist"]
    WaitAPI --> WaitDB[("Postgres: WaitlistSignup (onConflict: skip)")]
```

## Browser Analytics & Workers Observability Gating

Browser telemetry (`src/lib/analytics/*`) and Cloudflare Worker telemetry (`cloudflare.config.ts`) are isolated so local dev, Vitest, Playwright E2E, and preview workers never pollute production analytics:

1. **Build & E2E Gate (`src/lib/analytics/shared.ts`)**: `isBrowserAnalyticsEnabled` requires `NODE_ENV === "production" && !isE2e` (`NEXT_PUBLIC_E2E !== "true"`). `playwright.config.ts` also blanks `NEXT_PUBLIC_BETTERSTACK_TOKEN` and `NEXT_PUBLIC_GTM_ID`.
2. **Hostname Gate (`betterstack.ts`, `google-tag-manager.ts`)**: injected inline `<script id="betterstack-init">` and `<script id="gtm-init">` validate token/`GTM-*` format and escape payloads via `serializeForInlineScript`. GTM loads `gtm.js` **only** when `window.location.hostname` matches `PRODUCTION_ANALYTICS_HOSTNAMES` (`syncodex.xyz`, `www.syncodex.xyz`) and returns early otherwise. Better Stack loads `betterstack.net/b.js` on all non-E2E production builds and tags `environment` as `production` on `PRODUCTION_ANALYTICS_HOSTNAMES`, `development` on `localhost`/`127.0.0.1`, or `preview` on other hosts by default (unless `NEXT_PUBLIC_BETTERSTACK_ENV` overrides it).
3. **Cloudflare Worker Telemetry (`cloudflare.config.ts`)**: `resolveObservabilityConfig` enables query-string redaction (`redactQueryString: true`) everywhere, routing production to external OTLP sinks (`newr`, `sentry`, `sentry-traces`) while keeping preview logs persisted in Cloudflare Logs.

```mermaid
flowchart LR
    Layout["src/app/layout.tsx (RootLayout)"] --> BuildGate{"NODE_ENV === production AND !isE2e?"}
    BuildGate -->|"no (dev, Vitest, E2E)"| NoScript["Omit analytics scripts from HTML head"]
    BuildGate -->|"yes"| Inline["Emit escaped #betterstack-init & #gtm-init scripts"]
    Inline --> HostCheck{"hostname in syncodex.xyz / www.syncodex.xyz?"}
    HostCheck -->|"yes"| ProdSDK["Load Better Stack & GTM gtm.js"]
    HostCheck -->|"no (preview worker URL)"| SuppressGTM["Skip GTM; Better Stack marks non-prod env"]

    WorkerObs["cloudflare.config.ts (resolveObservabilityConfig)"] --> ProdWorker{"!isPreview AND mode in (undefined, production)?"}
    ProdWorker -->|"yes"| OTLP["persist: false -> export to newr, sentry, sentry-traces"]
    ProdWorker -->|"no"| PreviewLogs["persist: true -> Cloudflare Logs only"]
```
