# Runtime, Cloudflare Workers & Prisma 8 Data Layer

InkStory runs as a `vinext` (`^1.4.4`) React 19 App Router application compiled by Vite+ (`vp`) into a Cloudflare Worker (`inkstory`) paired with an auxiliary cache Worker (`inkstory-response-store`), backed by Supabase Postgres 17 through Prisma 8 (`@prisma/orm-postgres`).

## Build & Deployment Topology (`cloudflare.config.ts`, `vite.config.ts`)

- **`inkstory` Worker**: uses `vinext/server/fetch-handler` with `compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"]` and `runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"]`.
- **`inkstory-response-store` Worker**: auxiliary service binding provisioned via `createWorkersResponseStoreServiceBindingConfig` backed by the `inkstory-response-store-cache-bodies` R2 bucket.
- **Security Headers**: `vite.config.ts` passes `SECURITY_HEADER_RULES` (`Strict-Transport-Security: max-age=31536000; includeSubDomains` on `/:path*`) into `vinext({ nextConfig: { headers() } })`.
- **Vite+ Runtime Switching (`vite.config.ts`)**:
  - When `process.env.VITEST` is set, both `vinext` and `cloudflare` plugins are disabled and `next/*` imports alias to `vinext/shims/*` so tests run directly in Node/Vitest.
  - When `command === "serve" && process.env.INKSTORY_E2E === "1"`, the `cloudflare` plugin is skipped so Playwright exercises `vinext`'s Node dev server with a singleton Postgres connection while keeping Cloudflare production builds unchanged.
- **Observability (`resolveObservabilityConfig`)**:
  - Production (`!isPreview && (mode === undefined || mode === "production")`): sets `persist: false` and exports logs/traces exclusively to OTLP destinations `newr` (New Relic logs), `sentry` (Sentry logs), and `sentry-traces` (20% head-sampled traces), with `redactQueryString: true`.
  - Preview and non-production modes: clears `destinations` to `[]` and enables `persist: true` in Cloudflare Logs.

```mermaid
flowchart LR
    Client["Client Request"] --> Edge["Cloudflare Edge Routing"]
    Edge -->|"/_next/static/*"| Assets["ASSETS Static Binding"]
    Edge -->|"/*"| AppWorker["inkstory Worker (vinext/server/fetch-handler)"]

    AppWorker -->|"HSTS headers"| Security["SECURITY_HEADER_RULES"]
    AppWorker -->|"response caching"| CacheWorker["inkstory-response-store Worker"]
    CacheWorker --> Bucket[("R2: inkstory-response-store-cache-bodies")]

    AppWorker -->|"resolveObservabilityConfig"| ObsGate{"isProduction?"}
    ObsGate -->|"yes (persist: false)"| OTLP["OTLP: newr, sentry, sentry-traces (20%)"]
    ObsGate -->|"no (preview / dev)"| CFLogs["Cloudflare Logs (persist: true)"]
```

## Per-Request Prisma 8 Lifecycle (`src/lib/prisma.ts`)

In `workerd` (`isWorkersRuntime()` checks `globalThis.navigator?.userAgent === "Cloudflare-Workers"`), TCP sockets created in one request hang if reused across subsequent requests in a warm isolate. `src/lib/prisma.ts` solves this transparently behind a `Proxy` named `db`:

1. **`loadAppDatabaseEnv()`** (`src/lib/database-env.ts`) loads `.env.local` / `.env` in non-test Node runtimes (no-op on Workers or under `VITEST` / `INKSTORY_TEST_ENV=1`).
2. **`getDbClient()`** branches on `isWorkersRuntime()`:
   - **Cloudflare Workers**: `getRequestDbClient` wraps `createRequestDbClient` with `cacheForRequest` (`vinext/cache`), constructs a fresh `postgres<Contract>({ contract, url })`, and registers `after(() => client.close())` (`vinext/shims/server`) so connections close after the response finishes.
   - **Node dev & Vitest**: `getSingletonDbClient` reuses a module / `globalThis.db` singleton across hot reloads.
3. **`db` Proxy**: every property read (`db.orm.public.*`, `db.transaction`, `db.raw`) delegates to `getDbClient()` and binds methods to that client instance.

```mermaid
sequenceDiagram
    participant Caller as Service / Route Handler
    participant Proxy as db Proxy (src/lib/prisma.ts)
    participant Env as Runtime Check (isWorkersRuntime)
    participant ReqCache as cacheForRequest (vinext/cache)
    participant Singleton as globalThis.db
    participant PG as Postgres 17

    Caller->>Proxy: db.orm.public.Novel.where(...)
    Proxy->>Env: getDbClient()
    alt Cloudflare Workers (workerd)
        Env->>ReqCache: getRequestDbClient()
        ReqCache->>PG: createDbClient() [1 per request]
        ReqCache-->>ReqCache: after(() => client.close())
        ReqCache-->>Proxy: request-scoped DbClient
    else Node dev / Vitest
        Env->>Singleton: getSingletonDbClient()
        Singleton-->>Proxy: reused DbClient
    end
    Proxy->>PG: execute query
    PG-->>Caller: typed Contract rows
```

### Test Database Isolation

- `tests/setup-env.ts` and `scripts/prepare-test-database.ts` load `.env.test` only (`INKSTORY_TEST_ENV=1`) and run `assertSafeTestDatabaseEnv` (`src/lib/test-database-guard.ts`), aborting with `INKSTORY_UNSAFE_TEST_DATABASE` on non-loopback hosts or hosted Supabase refs (`wntgnjrrzfndunqaiobo`, `oobhhexdoufnwdltoren`).
- `scripts/test-db.ts` starts or reuses disposable Postgres 17 (`docker-compose.test.yml`), runs `prisma db update`, and executes Vitest (`bun run test:no-db` skips the `DB_TEST_FILES` listed in `vite.config.ts`).

## Contract-First Data Model (`prisma/contract.prisma`)

`prisma/contract.prisma` defines **18 models** and **11 `native_enum` types**, compiled via `bun run contract:emit` into `prisma/contract.json` and `prisma/contract.d.ts`.

```mermaid
erDiagram
    User ||--o{ Series : owns
    User ||--o{ Novel : owns
    User ||--o{ CodexEntry : owns
    User ||--o{ UserProviderCredential : owns
    User ||--o{ Prompt : owns
    User ||--o{ PromptComponent : owns

    Series ||--o{ Novel : contains
    Series ||--o{ CodexEntry : "scopes series entries"

    Novel ||--o{ Act : contains
    Novel ||--o{ CodexEntry : "scopes book entries"
    Novel ||--o{ Prompt : "overrides prompt"

    Act ||--o{ Chapter : contains
    Chapter ||--o{ Scene : contains
    Scene ||--o{ SceneRevision : snapshots
    Scene ||--o{ CodexProgression : "anchors scene"

    CodexEntry ||--o{ CodexAlias : aliases
    CodexEntry ||--o{ CodexTag : tags
    CodexEntry ||--o{ CodexProgression : evolves
    CodexEntry ||--o{ CodexRelation : "links source/target"

    Prompt ||--o{ PromptComponentLink : links
    PromptComponent ||--o{ PromptComponentLink : composes

    StripeWebhookEvent {
        string id PK
        string eventId UK
        string type
        json payload
    }

    WaitlistSignup {
        string id PK
        string email UK
        string source
        string referrer
    }
```

| Model                                              | Key Fields / Invariants                                                                                                     |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `User`                                             | `planTier` (`FREE` \| `PRO` \| `STUDIO`), Stripe mirror fields, `deletedAt`                                                 |
| `Series`, `Novel`, `Act`, `Chapter`                | Hierarchical story tree; soft delete via `deletedAt`; ordered by `position`                                                 |
| `Scene`                                            | `content` (plain extract), `contentDoc` (`TIPTAP_JSON`), `contentFormat`, `wordCount`, `pov`, `tense`, `excludeFromAi`      |
| `SceneRevision`                                    | Immutable snapshots (`AUTOSAVE`, `MANUAL`, `RESTORE`, `IMPORT`), 50-revision retention cap                                  |
| `CodexEntry`, `CodexAlias`, `CodexTag`             | `CodexType` (7 types), `trackingMode` (`ALWAYS` \| `DETECTED` \| `NEVER`), `customFields._inkstoryInterchange`              |
| `CodexRelation`, `CodexProgression`                | Directed relations (`relationType`, `reverseType`) and scene-anchored progressions (`ADDITION` \| `REPLACEMENT`)            |
| `UserProviderCredential`                           | `AiProvider` (`OPENROUTER`, `OPENAI`, `ANTHROPIC`, `OLLAMA`, `LMSTUDIO`), `ciphertext`, `iv`, `authTag`                     |
| `Prompt`, `PromptComponent`, `PromptComponentLink` | `PromptScope` (`SYSTEM_DEFAULT`, `USER`, `NOVEL`), ordered `PromptRole` parts (`SYSTEM`, `USER`), versioned JSON `contract` |
| `StripeWebhookEvent`, `WaitlistSignup`             | Webhook idempotency claim log and unique-email waitlist signups                                                             |

### Enums (`native_enum`)

`AiProvider`, `CodexTrackingMode`, `CodexType`, `ContentFormat`, `PlanTier`, `Pov`, `ProgressionMode`, `PromptRole`, `PromptScope`, `SceneRevisionReason`, `Tense`.
