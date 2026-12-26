# Manuscript Import, Export & Stripe Billing

InkStory handles structured manuscript round-tripping (`.docx`, `.md`, `.html` import and Markdown / DOCX export) and enforces `FREE` / `PRO` / `STUDIO` plan tiers via `StripeWebhookEvent` idempotent subscription syncing.

## Manuscript Import & Export (`src/lib/import/*`, `src/lib/export/*`)

- **Import (`POST /api/books/[id]/import`)**:
  - Enforces a **10 MB** file cap (`MAX_IMPORT_BYTES`) plus `64 KB` multipart overhead before buffering via `readBodyWithLimit`.
  - Parses `.docx` (via `mammoth`), `.md`, or `.html` (`node-html-parser`) into blocks and a candidate Act/Chapter/Scene structure (`parse.ts`, `structure.ts`, `preview.ts`).
  - Supports dry-run preview (`confirm=false`), manual hierarchy overrides (`structure` via `override.ts`), blockquote-to-summary mapping (`summaries`), and optional title adoption (`applyTitle`).
  - On `confirm=true`, writes the entire imported hierarchy in one `db.transaction` guarded by `lockNovelStructure(tx, novelId)` as its first statement.
- **Export (`GET /api/books/[id]/export?format=md|docx`)**:
  - `loadNovelForExport` (`service.ts`) loads the novel tree ordered identically to the outliner (`byPositionThenCreated`), `selectExportTree` (`select.ts`) filters in memory by optional `actIds`, `chapterIds`, and `sceneIds`, and `options.ts` parses `content` (`prose` | `summary` | `both`) and title flags.
  - Renders Markdown (`markdown.ts`) or DOCX (`docx.ts` via `docx`) with `Cache-Control: no-store`.

```mermaid
sequenceDiagram
    participant UI as ImportManuscriptDialog / Export Link
    participant ImportAPI as POST /api/books/[id]/import
    participant Parser as parse.ts + structure.ts + override.ts
    participant DB as Postgres (advisory-locked tx)
    participant ExportAPI as GET /api/books/[id]/export
    participant Builder as service.ts + select.ts + markdown.ts / docx.ts

    UI->>ImportAPI: multipart file (10 MB streaming cap)
    ImportAPI->>Parser: detectFormat + parseManuscript + applyStructureOverride
    alt confirm != true
        Parser-->>UI: 200 preview structure & word counts (no DB write)
    else confirm == true
        ImportAPI->>DB: db.transaction -> lockNovelStructure(tx, novelId)
        DB-->>UI: 201 appended Acts / Chapters / Scenes
    end

    UI->>ExportAPI: GET ?format=md|docx&content=...
    ExportAPI->>Builder: parseExportOptions -> loadNovelForExport + selectExportTree (byPositionThenCreated)
    Builder-->>UI: 200 downloadable .md or .docx (Cache-Control: no-store)
```

## Stripe Billing, Quotas & Webhook Idempotency (`src/lib/billing/*`)

### Plan Tiers (`src/lib/billing/plans.ts`)

| Tier                      | Novels    | Codex Entries | Context Token Ceiling | Series Sharing |
| ------------------------- | --------- | ------------- | --------------------- | -------------- |
| `FREE`                    | 1         | 30            | `4,000`               | No             |
| `PRO` ($15/mo or $144/yr) | Unlimited | Unlimited     | `6,000`               | No             |
| `STUDIO` ($35/mo)         | Unlimited | Unlimited     | `6,000`               | Yes            |

- `ensureNovelQuota` and `ensureCodexEntryQuota` (`src/lib/billing/entitlements.ts`) read `User.planTier` from Postgres (no per-request Stripe API call) and throw `CodexError("...", "QUOTA_EXCEEDED", 402)`.
- `resolveContextTokenBudget(requested, ceiling)` clamps requested context budgets to the user's tier ceiling (`4,000` or `6,000`).
- Checkout (`POST /api/billing/checkout`) and Portal (`POST /api/billing/portal`) return `503 BILLING_NOT_CONFIGURED` when `STRIPE_SECRET_KEY` is unset (`src/lib/stripe.ts`).

### Webhook Claim State Machine (`src/lib/billing/subscription-sync.ts`, `POST /api/billing/webhook`)

```mermaid
stateDiagram-v2
    [*] --> Verified : "Stripe signature valid"
    Verified --> Claimed : "claimStripeEvent inserts StripeWebhookEvent (status: processing)"
    Verified --> AlreadyProcessed : "existing row status != processing -> return 200"
    Verified --> InFlight : "existing processing < 5m -> return 409 (Stripe retries)"
    InFlight --> Claimed : "claim age >= 5m TTL (abandoned) -> replace claim"

    Claimed --> SyncUser : "checkout.session.completed / customer.subscription.updated"
    Claimed --> DowngradeFree : "customer.subscription.deleted or lapsed status"

    SyncUser --> Processed : "markStripeEventProcessed (status: processed) -> 200"
    DowngradeFree --> Processed : "markStripeEventProcessed (status: processed) -> 200"

    SyncUser --> Released : "handler error -> releaseStripeEvent deletes row -> 500"
    DowngradeFree --> Released : "handler error -> releaseStripeEvent deletes row -> 500"
    Released --> Verified : "Stripe redelivers event"
```
