# AI Generation, BYOK, Prompt Contracts & Craft Studio

InkStory routes scene generation and Craft Studio transformations through one shared capability-checked execution pipeline (`src/lib/ai/execute.ts`), enforcing zero-spend prompt fallback when unconfigured and strict non-fallback for explicit BYOK requests.

## Component & Module Overview

- **AI Execution (`src/lib/ai/generate.ts`, `src/lib/ai/execute.ts`)**: `executeChat` accepts rendered `ChatMessage[]`, optional `credentialId` + `model`, `maxTokens`, and capability-checked `controls` (`temperature`, `minP`, `avoidanceGuidance`, OpenRouter `endpoint`).
- **BYOK Credentials (`src/lib/ai/credentials/*`, `ByokCredentialsPanel.tsx`)**: encrypts API keys with AES-256-GCM (`BYOK_ENCRYPTION_KEY`) in `UserProviderCredential`, returns masked key hints only in API DTOs, validates hosted `baseUrl` hosts via `defaultHostResolver` (`dns.resolve4`/`resolve6`), and allows loopback only for `OLLAMA` and `LMSTUDIO`.
- **Capabilities (`src/lib/ai/capabilities/*`, `GET /api/ai/capabilities`)**: resolves supported model controls server-side (`registry.ts`, `openrouter-catalog.ts` cached catalog, `guidance.ts`); unsupported parameters fail before calling any provider.
- **Prompts (`src/lib/prompts/*`, `SystemPromptsPanel.tsx`)**: manages `Prompt` and `PromptComponent` rows (`SYSTEM_DEFAULT`, `USER`, `NOVEL`), closed-catalog variable interpolation (`interpolate.ts`), versioned pure-data component contracts (`contracts.ts`), and portable JSON preview/import/export (`portable.ts`).
- **Craft Studio (`src/lib/craft/*`, `CraftPanel.tsx`)**: code-owned tool registry (`tools.ts`) for `describe`, `expand`, `rewrite`, `show_dont_tell`, and `transition`. `prepareCraftPrompt` (`service.ts`) validates inputs, checks `scene.excludeFromAi`, requests only the Codex slices declared in the tool's contract, supports `dryRun`, and returns output without auto-writing to the manuscript.

```mermaid
flowchart TD
    subgraph UI["Workspace & Settings UI"]
        AIDrawer["AiAssistantDrawer.tsx"]
        CraftUI["CraftPanel.tsx (useCraftTools + useCraftRun)"]
        ByokUI["ByokCredentialsPanel.tsx"]
        PromptUI["SystemPromptsPanel.tsx"]
    end

    subgraph Routes["API Routes"]
        GenAPI["POST /api/ai/{generate,preview}"]
        CapAPI["GET /api/ai/capabilities"]
        CredAPI["/api/ai/credentials/*"]
        PromptAPI["/api/prompts/* & /api/prompts/components/*"]
        CraftAPI["GET /api/craft/tools & POST /api/craft/[tool]"]
    end

    subgraph Domain["Domain Services & Registries"]
        PromptSvc["prompts/service.ts + contracts.ts + interpolate.ts"]
        CraftSvc["craft/service.ts + tools.ts + prompt.ts + output.ts"]
        CapSvc["ai/capabilities/* (resolve + openrouter-catalog)"]
        CredSvc["ai/credentials/* (crypto + host-resolver SSRF guard)"]
        Exec["ai/execute.ts (executeChat) & ai/generate.ts"]
    end

    subgraph Providers["Upstream Providers"]
        GW["Vercel AI Gateway (AI_GATEWAY_BASE_URL)"]
        Adapters["BYOK Providers (OpenRouter, OpenAI, Anthropic, Ollama, LM Studio)"]
    end

    AIDrawer --> GenAPI
    AIDrawer --> CapAPI
    CraftUI --> CraftAPI
    ByokUI --> CredAPI
    PromptUI --> PromptAPI

    GenAPI --> PromptSvc
    GenAPI --> Exec
    CapAPI --> CapSvc
    CredAPI --> CredSvc
    PromptAPI --> PromptSvc
    CraftAPI --> CraftSvc

    CraftSvc --> PromptSvc
    CraftSvc --> Exec
    Exec --> CapSvc
    Exec --> CredSvc
    Exec -->|"default platform route"| GW
    Exec -->|"explicit credentialId"| Adapters
```

## Shared Execution & Zero-Fallback Rules (`executeChat`)

```mermaid
sequenceDiagram
    participant Route as /api/ai/generate or /api/craft/[tool]
    participant Exec as ai/execute.ts (executeChat)
    participant Cap as ai/capabilities/resolve.ts
    participant Cred as ai/credentials/service.ts
    participant DNS as host-resolver.ts (resolve4 / resolve6)
    participant GW as Vercel AI Gateway
    participant BYOK as BYOK Provider Adapter

    Route->>Route: resolve prompt + assemble Codex + format messages
    alt dryRun or /api/ai/preview
        Route-->>Route: return exact messages[] (zero spend)
    else credentialId omitted AND AI_GATEWAY_API_KEY unset
        Route-->>Route: 503 AI_NOT_CONFIGURED + assembled prompt (zero spend)
    else Live Execution
        Route->>Exec: executeChat(userId, request)
        alt Platform Gateway
            Exec->>Cap: resolveCapabilities(platform-gateway, AI_MODEL)
            Exec->>Cap: assertControlsSupported(...)
            Exec->>GW: chat completions
            GW-->>Exec: text + applied metadata
        else Explicit BYOK (credentialId + model)
            Exec->>Cred: getCredential(userId, credentialId) [metadata only]
            Exec->>Cap: resolveCapabilities(provider, model)
            Exec->>Cap: assertControlsSupported(...) [fails 422 before decrypt/DNS]
            Exec->>Cred: createProviderFromCredential(userId, credentialId) [AES-256-GCM decrypt]
            Cred->>DNS: assertSafeBaseUrlResolved (for custom / local URLs)
            Exec->>BYOK: provider.chat(...) [NO fallback to platform gateway on error]
            BYOK-->>Exec: text + applied metadata
        end
    end
```

## Prompt Resolution Hierarchy & Craft Contracts

```mermaid
flowchart LR
    Resolve["Prompt Resolution"] --> NovelP["1. Novel Active Prompt (NOVEL scope)"]
    NovelP -->|"not set"| UserP["2. User Mode Default (USER scope)"]
    UserP -->|"not set"| SysP["3. SYSTEM_DEFAULT (read-only; duplicate to edit)"]

    subgraph Craft["Craft Studio Built-in Components (craft/tools.ts)"]
        Desc["describe (prose)"]
        Exp["expand (prose)"]
        Rew["rewrite (prose + preset)"]
        SDT["show_dont_tell (DIAGNOSIS / REWRITE sections)"]
        Trans["transition (prose)"]
    end

    Contract["PromptComponentContract (contextSlices + inputs + output.mode)"] --> Craft
    Craft -->|"excludeFromAi check + Codex slice assembly"| Render["interpolate.ts -> executeChat"]
```
