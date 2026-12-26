# Authentication, Session Proxy & Security Boundaries

InkStory combines `@supabase/ssr` cookie authentication, a `vinext` proxy session refresher, fail-closed Cloudflare Turnstile verification, strict service-layer ownership checks, HSTS headers, and SSRF protection for BYOK provider URLs.

## Session Boundary & Auth Flows

- **`src/proxy.ts`**: exports `proxy(request)` calling `updateSession(request)` (`src/lib/supabase/middleware.ts`). Its `matcher` covers all routes except `_next/static`, `_next/image`, `favicon.ico`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and static image extensions. It refreshes Supabase auth cookies on every request and forwards `?code=` or `?token_hash=&type=` OTP links on `/` and `/dashboard` to `/auth/callback`.
- **Login & Signup (`POST /api/auth/login`, `POST /api/auth/signup`)**:
  - Rendered client forms (`src/app/login/LoginForm.tsx`, `src/app/signup/`) embed `TurnstileWidget` (`src/app/_components/TurnstileWidget.tsx`) and are marked `noindex, follow` (`AUTH_PAGE_ROBOTS`).
  - Both routes call `verifyTurnstileToken` (`src/lib/turnstile.ts`), which posts to Cloudflare `siteverify` (`10s` timeout) and **fails closed with HTTP 403** if `token` (1–2048 chars), `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES`, `action`, or returned `hostname` fails validation.
- **Verification Callback (`GET /auth/callback`)**: exchanges PKCE `code` or verifies `token_hash` + `type`, enforces safe internal redirect targets (rejecting control characters and protocol-relative/external URLs), and redirects to `/dashboard`.
- **User Sync (`syncAuthUser`)**: dashboard server components (`src/app/dashboard/**/page.tsx`) call `syncAuthUser(user)` (`src/lib/supabase/auth.ts`) to upsert the Supabase user into `public.users` (`User` model).
- **Non-Production E2E Bypass**: `e2e-user` cookie authentication is permitted strictly when `NODE_ENV !== "production" && NEXT_PUBLIC_E2E === "true"`.

```mermaid
sequenceDiagram
    participant Browser as Browser (/login or /signup)
    participant Turnstile as Cloudflare Turnstile
    participant AuthAPI as POST /api/auth/{login,signup}
    participant Supa as Supabase Auth
    participant Proxy as src/proxy.ts (updateSession)
    participant Page as Dashboard RSC + syncAuthUser
    participant DB as public.users

    Browser->>Turnstile: Solve widget (action: login or signup)
    Turnstile-->>Browser: cf-turnstile-response token
    Browser->>AuthAPI: POST credentials + token
    AuthAPI->>Turnstile: verifyTurnstileToken (siteverify)
    alt Missing secret/hostnames or mismatch
        Turnstile-->>AuthAPI: { ok: false }
        AuthAPI-->>Browser: 403 Security verification failed
    else Valid token
        AuthAPI->>Supa: signInWithPassword / signUp
        Supa-->>Browser: Set session cookies (or OTP email)
    end

    Browser->>Proxy: GET /dashboard (with cookies or ?code=)
    Proxy->>Supa: refresh cookie session
    Proxy-->>Page: forward request with refreshed cookies
    Page->>Supa: auth.getUser()
    alt No user
        Page-->>Browser: Redirect to /login
    else Authenticated
        Page->>DB: syncAuthUser(user) upsert
        Page-->>Browser: Render dashboard
    end
```

## Defense-in-Depth Security Controls

```mermaid
flowchart TD
    Req["Incoming HTTP Request"] --> HSTS["SECURITY_HEADER_RULES (HSTS max-age=31536000; includeSubDomains)"]
    HSTS --> Proxy["src/proxy.ts (Session Refresh)"]
    Proxy --> RouteGuard{"Route Type?"}

    RouteGuard -->|"Public (/tools/*, /waitlist, /api/health)"| PublicFlow["Public Input Validation & Rate Limit"]
    RouteGuard -->|"Webhook (/api/billing/webhook)"| StripeSig["Stripe Signature Verification"]
    RouteGuard -->|"Authenticated API"| AuthCheck["supabase.auth.getUser() -> 401 if null"]

    AuthCheck --> Service["Domain Service (userId first arg)"]
    Service --> Chain["Walk Ownership Chain (Scene -> Chapter -> Act -> Novel -> User)"]
    Chain --> SoftDel["Filter deletedAt.isNull()"]
    SoftDel --> Quota["Entitlements & Quota Check (402 QUOTA_EXCEEDED)"]
    Quota --> Mutate["Execute Query / Transaction"]

    BYOK["BYOK Base URL Validation"] --> DoH["defaultHostResolver (dns.resolve4 / resolve6)"]
    DoH --> SSRF["Block private, loopback, link-local IPs (allow loopback only for Ollama / LM Studio)"]
    BYOK --> Crypto["AES-256-GCM Encryption (BYOK_ENCRYPTION_KEY, masked keyHint in DTOs)"]
```

### Workers Security Invariants

1. **No `node:dns` `lookup`**: `src/lib/ai/credentials/host-resolver.ts` uses `dns.resolve4` and `dns.resolve6` (DNS over HTTPS on Workers), rethrowing non-record DNS failures so SSRF checks fail closed.
2. **No Secrets in Client or Plaintext Worker Config**: Secrets (`DATABASE_URL`, `DIRECT_URL`, `SUPABASE_SECRET_KEY` (`SUPABASE_SERVICE_ROLE_KEY` in local `.env.local`), `BYOK_ENCRYPTION_KEY`, `TURNSTILE_SECRET`, etc.) are declared via `bindings.secret()` in `cloudflare.config.ts`.
3. **Never Trust Client Ownership or Capabilities**: Domain functions take `userId` as their first parameter, re-verify ownership chains against Postgres, and ignore client-supplied capability overrides.
