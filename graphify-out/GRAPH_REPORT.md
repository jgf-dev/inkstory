# Graph Report - inkstory  (2026-12-17)

## Corpus Check
- 471 files · ~316,330 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: (none) 15, .ql 2, .example 1)

## Summary
- 3671 nodes · 9234 edges · 162 communities (141 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.89)
- Token cost: 1,131,535 input · 77,285 output

## Graph Freshness
- Built from commit: `bfe0abe1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- providers/index.ts
- tools.ts
- Export and Component Routes
- webhook/route.ts
- Character Backstory Input
- Prompt Generation Engine
- craft/client.ts
- CodexEditor
- resolve.ts
- Database Schema Indexes
- Codex API Routes
- Tool Landing Pages
- Test Database Setup
- credentials/service.ts
- Story Trope Catalog
- export/service.ts
- Project Dependencies
- execute.ts
- ByokCredentialsPanel.tsx
- Library Creation UI
- Tool Contract Definitions
- CI Workflow Configuration
- portable.ts
- validation.ts
- Codex Interchange Routes
- prompts/index.ts
- createSupabaseServerClient
- writing/service.ts
- Codex Creation Modals
- Database Contract Types
- Context Assembly Engine
- interchange/png.ts
- Rich Text Editor
- SEO and Metadata
- NameResults.tsx
- Context Inspection Formatting
- novel-structure-lock.test.ts
- GitHub Issue Automation
- Prisma Database Config
- [id]/import/route.ts
- Outliner Drag-and-Drop
- Credential Encryption
- CodeQL Security Analysis
- Runtime Dependencies
- vite-plus
- Prisma ORM Setup
- Turnstile Bot Protection
- vite-plus
- story-trope-generator/page.tsx
- Docker Image Mirroring
- Build and Deployment Scripts
- Workspace Theme Settings
- SceneEditor.tsx
- adult-prompt-generator.test.ts
- Token Budget Visualization
- checkout/route.ts
- pages.test.ts
- interchange/types.ts
- handlePromptApiError
- New Relic Monitoring
- API Client Utilities
- Dependabot Lockfile Automation
- Codex Editor Sections
- ImportManuscriptDialog
- server.ts
- TypeScript Configuration
- Auth and Signup
- import.test.ts
- prompts-contracts-service.test.ts
- Relation Linker UI
- ai-providers.test.ts
- character-backstory/service.ts
- ai-capabilities.test.ts
- trope-premise/input.ts
- Docker Test Environment
- interchange/service.ts
- story-trope-generator.test.ts
- codex-ui-dom.test.tsx
- Relation Adjacency Engine
- trope-premise/openrouter.ts
- Cloudflare Worker Config
- Prisma Request Scoping
- ai-credentials-service.test.ts
- import.test.ts
- Auth UI Components
- character-card.ts
- execute.ts
- Interchange Matrix Definitions
- generate.ts
- Postgres Container Config
- name-generator.test.ts
- SonarQube Quality Analysis
- Dependency Overrides
- Playwright E2E Tests
- character-backstory.test.ts
- writing-ui.test.ts
- codex-ui.test.ts
- Context Inspector UI
- Context Request Validation
- entitlements.ts
- AiAssistantDrawer.tsx
- CI Environment Variables
- Dependabot Configuration
- GitHub Action Steps
- Story Progression Engine
- CodeQL Package Configuration
- craft-show-dont-tell.test.ts
- Environment and Database Config
- GitHub Workflow Triggers
- Agent Installation Scripts
- GitHub Action Parameters
- Build and Runtime Dependencies
- Cloud Agent Startup
- Waitlist Signups
- Code Review Instructions
- AI Capabilities
- AI API Credentials
- AI Service Providers
- Codex Data Interchange
- Vite Build Configuration
- CraftPanel
- prompts-contracts.test.ts
- PricingTable.tsx
- ai-credentials-api.test.ts
- trope-premise.test.ts
- anthropic.ts
- guards.ts
- CodexEditor.tsx
- codex-interchange-card.test.ts
- Billing, Plans & Entitlements (`src/lib/billing`)
- CraftPanel.tsx
- db
- outline/route.ts
- byPositionThenCreated
- ImportManuscriptDialog.tsx
- Manuscript Import (`src/lib/import`)
- character-backstory/route.ts
- template.ts
- craft-show-dont-tell-target.test.ts
- openai-compatible.ts
- export/types.ts
- trope-premise/openrouter.ts
- ProviderError
- interchange/validate.ts
- import-override.test.ts
- import/types.ts
- LoginForm.tsx
- craft-client.test.ts
- createOpenAICompatibleProvider
- import-manuscript-dialog-dom.test.tsx
- buildManuscript
- craft-api.test.ts
- mentions/route.ts

## God Nodes (most connected - your core abstractions)
1. `vite-plus` - 135 edges
2. `createSupabaseServerClient()` - 106 edges
3. `react` - 80 edges
4. `CodexError` - 65 edges
5. `handleCodexApiError()` - 64 edges
6. `PromptError` - 42 edges
7. `db` - 39 edges
8. `WritingWorkspace()` - 34 edges
9. `temporal-polyfill` - 34 edges
10. `CodexEditor()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Purpose` --references--> `executeChat()`  [INFERRED]
  src/lib/craft/README.md → src/lib/ai/execute.ts
- `setup()` --indirect_call--> `AiAssistantDrawer()`  [INFERRED]
  tests/writing-workspace-dom.test.tsx → src/app/dashboard/novels/[id]/_components/AiAssistantDrawer.tsx
- `setup()` --indirect_call--> `SceneEditor()`  [INFERRED]
  tests/scene-editor-craft-dom.test.tsx → src/app/dashboard/novels/[id]/_components/SceneEditor.tsx
- `setup()` --indirect_call--> `ImportManuscriptDialog()`  [INFERRED]
  tests/import-manuscript-dialog-dom.test.tsx → src/app/dashboard/novels/[id]/_components/ImportManuscriptDialog.tsx
- `renderEditor()` --indirect_call--> `CodexEditor()`  [INFERRED]
  tests/codex-ui-dom.test.tsx → src/app/dashboard/codex/_components/CodexEditor.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **AI Generation Flow** — src_lib_ai_execute, src_lib_ai_generate, src_lib_ai_providers, src_lib_ai_credentials, src_lib_ai_capabilities [EXTRACTED 1.00]
- **Codex Context Assembly Flow** — src_lib_codex_service, src_lib_codex_context_assembler, src_lib_codex_relation_engine, src_lib_codex_progression_engine [EXTRACTED 1.00]
- **Context Assembly Pipeline** — src_lib_codex_service, src_lib_codex_engines, src_lib_billing_entitlements, src_lib_prompts_service [INFERRED 0.80]
- **Manuscript Lifecycle** — src_lib_import_service, src_lib_writing_service, src_lib_export_service, src_lib_writing_novel_lock [INFERRED 0.85]
- **AI Generation Subsystem** — src_lib_ai_execute, src_lib_codex_context_assembler, src_lib_billing_entitlements [INFERRED 0.90]

## Communities (162 total, 21 thin omitted)

### Community 0 - "providers/index.ts"
Cohesion: 0.13
Nodes (20): ANTHROPIC_DEFAULT_VERSION, createProvider(), isProviderId(), LOCAL_PROVIDERS, ProviderConfig, SUPPORTED_PROVIDERS, createLMStudioProvider(), LMSTUDIO_DEFAULT_BASE_URL (+12 more)

### Community 1 - "tools.ts"
Cohesion: 0.05
Nodes (63): CraftResult, DIAGNOSIS_WORD_ALLOWANCE, findMarkers(), malformed(), markerPattern(), MAX_CRAFT_OUTPUT_CHARS, parseDiagnosisAndProse(), shapeCraftResult() (+55 more)

### Community 2 - "Export and Component Routes"
Cohesion: 0.12
Nodes (41): normalizePromptContract(), readStoredContract(), PromptError, toPortableEnvelope(), Public Contracts & Invariants, assertCanReadPrompt(), assertCanWritePrompt(), assertMode() (+33 more)

### Community 3 - "webhook/route.ts"
Cohesion: 0.11
Nodes (26): customerIdOf(), dynamic, epochSecondsToDateTime(), LAPSED_STATUSES, POST(), subscriptionToSnapshot(), PlanTier, applySubscriptionToUser() (+18 more)

### Community 4 - "Character Backstory Input"
Cohesion: 0.07
Nodes (54): asTrimmedString(), BACKSTORY_BODY_MAX_LENGTH, BACKSTORY_NAME_MAX_LENGTH, CONCRETE_GENDERS, isPlausibleName(), parseBackstoryInput(), ParsedBackstoryInput, BackstoryInput (+46 more)

### Community 5 - "Prompt Generation Engine"
Cohesion: 0.06
Nodes (65): ADULTS_ONLY_NOTICE, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE, GENRE_LABELS (+57 more)

### Community 6 - "craft/client.ts"
Cohesion: 0.13
Nodes (27): ADAPTIVE_TARGET_RULES, adaptiveTarget(), AdaptiveTargetRule, condensingWarning(), CraftFormValues, CraftInputProblem, EXPAND_TARGET_GROWTH, formatWords() (+19 more)

### Community 7 - "CodexEditor"
Cohesion: 0.18
Nodes (30): CodexEditor(), deleteProgressionGuard(), handleAddAlias(), handleAddTag(), handleDelete(), handleDeleteAlias(), handleDeleteTag(), linkerChipsFromEntry() (+22 more)

### Community 8 - "resolve.ts"
Cohesion: 0.10
Nodes (40): AVOIDANCE_GUIDANCE_CLOSE, AVOIDANCE_GUIDANCE_OPEN, escapeGuidanceText(), GuidanceMessage, MAX_AVOIDANCE_GUIDANCE_CHARS, renderAvoidanceGuidanceBlock(), cache, CatalogLoadOptions (+32 more)

### Community 9 - "Database Schema Indexes"
Cohesion: 0.06
Nodes (60): acts_novel_id_deleted_at_idx, acts_novel_id_position_idx, chapters_act_id_deleted_at_idx, chapters_act_id_position_idx, codex_aliases_entry_id_deleted_at_idx, codex_aliases_name_idx, codex_entries_novel_id_deleted_at_idx, codex_entries_owner_id_deleted_at_idx (+52 more)

### Community 10 - "Codex API Routes"
Cohesion: 0.11
Nodes (49): dynamic, DELETE(), dynamic, dynamic, ActionResult, Codex Engines, CodexError, assembleCodexContextForScene() (+41 more)

### Community 11 - "Tool Landing Pages"
Cohesion: 0.15
Nodes (31): Faq, faqJsonLd(), FaqSection(), MoreToolsSection(), Option, renderOptions(), SelectField(), SubmitRow() (+23 more)

### Community 12 - "Test Database Setup"
Cohesion: 0.07
Nodes (44): dotenv@^18.0.10, databaseUrl, dotenv, DOCKER_BINARIES, ensureTestDatabase(), fail(), isExecutable(), isTestDatabaseReachable() (+36 more)

### Community 13 - "credentials/service.ts"
Cohesion: 0.09
Nodes (38): PROVIDERS, defaultHostResolver(), HostResolver, isNoRecordError(), NO_RECORD_CODES, AI_PROVIDERS, AiProviderName, assertNoSecretFields() (+30 more)

### Community 14 - "Story Trope Catalog"
Cohesion: 0.10
Nodes (37): parseNameGeneratorParams(), get(), LOCK_SEPARATOR, splitLockIds(), toggleLock(), allParams(), firstParam(), normalizeSeed() (+29 more)

### Community 15 - "export/service.ts"
Cohesion: 0.20
Nodes (20): paragraphs(), QUOTE_STYLE, renderDocx(), RenderOptions, blockquote(), oneLine(), ParsedMarkdownScene, parseExportedMarkdown() (+12 more)

### Community 16 - "Project Dependencies"
Cohesion: 0.05
Nodes (49): devDependencies, autoprefixer@10.6.1, dotenv-cli@11.0.0, happy-dom@^21.0.4, @playwright/test@^1.64.1, postcss@^8.5.32, prisma@8.0.0-rc.34, @prisma/cli@8.0.0-rc.34 (+41 more)

### Community 17 - "execute.ts"
Cohesion: 0.22
Nodes (19): dynamic, POST(), dynamic, POST(), badRequest(), dynamic, POST(), applyAvoidanceGuidance() (+11 more)

### Community 18 - "ByokCredentialsPanel.tsx"
Cohesion: 0.21
Nodes (8): ByokCredentialsPanel(), onSubmit(), hintDisplay(), PromptSummary, SystemPromptsPanel(), SettingsPage(), mockGetUser, mockRedirect

### Community 19 - "Library Creation UI"
Cohesion: 0.11
Nodes (25): LibraryCreatorProps, NovelModal(), handleSubmit(), NovelModalProps, SeriesModal(), handleSubmit(), SeriesModalProps, OnboardingWizard() (+17 more)

### Community 20 - "Tool Contract Definitions"
Cohesion: 0.10
Nodes (38): assertContractWithinLimits(), assertOnlyKeys(), BASE_INPUT_FIELDS, bindCraftInputValue(), BooleanContractInput, CONTEXT_SLICES, CONTRACT_INPUT_TYPES, ContractInputBase (+30 more)

### Community 21 - "CI Workflow Configuration"
Cohesion: 0.05
Nodes (47): runs-on, steps, concurrency, cancel-in-progress, group, password, username, permissions (+39 more)

### Community 22 - "portable.ts"
Cohesion: 0.09
Nodes (29): GenerationMode, PromptComponentContract, COMPONENT_FIELDS, ENVELOPE_FIELDS, invalidPortable(), isPlainObject(), parsePortableEnvelope(), PORTABLE_COMPONENT_FORMAT (+21 more)

### Community 23 - "validation.ts"
Cohesion: 0.06
Nodes (32): dynamic, errorResponse(), POST(), ReadBodyResult, readBoundedText(), tooLarge(), metadata, WaitlistPage() (+24 more)

### Community 24 - "Codex Interchange Routes"
Cohesion: 0.15
Nodes (22): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+14 more)

### Community 25 - "prompts/index.ts"
Cohesion: 0.15
Nodes (30): applyCraftDefaults(), renderCraftPrompt(), resolveToolInputs(), SLICE_TOKENS, emptyBindings(), isPromptVariableToken(), PROMPT_VARIABLE_TOKENS, PromptBindings (+22 more)

### Community 26 - "createSupabaseServerClient"
Cohesion: 0.09
Nodes (45): DELETE(), dynamic, dynamic, POST(), DELETE(), dynamic, GET(), PATCH() (+37 more)

### Community 27 - "writing/service.ts"
Cohesion: 0.14
Nodes (30): temporal-polyfill, toEpochMs(), toIsoString(), Modules, asContentDoc(), asContentFormat(), assertSceneAccess(), checkpointScene() (+22 more)

### Community 28 - "Codex Creation Modals"
Cohesion: 0.16
Nodes (16): CODEX_TYPES, CodexCreateModal(), CodexCreateModalProps, COLOR_PRESETS, ColorPresetPicker(), ModalFooter(), ModalHeader(), ScopeSelector() (+8 more)

### Community 29 - "Database Contract Types"
Cohesion: 0.05
Nodes (37): AggregateTypes, CodecTypes, ColumnTypeOverrides, ContractBase, DefaultLiteralValue, ExecutionHash, FieldInputTypes, FieldOutputTypes (+29 more)

### Community 30 - "Context Assembly Engine"
Cohesion: 0.09
Nodes (21): assembleContext(), collectSeeds(), compareEntries(), ContextAssemblyData, ContextAssemblyError, ContextAssemblyRequest, ContextProgression, DEFAULT_MAX_CONTEXT_ENTRIES (+13 more)

### Community 31 - "interchange/png.ts"
Cohesion: 0.14
Nodes (30): decodePngBase64(), exportCharacterCard(), importCharacterCard(), previewCharacterCard(), toCardInput(), parseCardYaml(), readCardRoot(), base64ToBytes() (+22 more)

### Community 32 - "Rich Text Editor"
Cohesion: 0.12
Nodes (28): @tiptap/core, createEditorHandle(), matches(), rangeText(), RichTextEditor(), RichTextEditorHandle, RichTextEditorProps, selectionOf() (+20 more)

### Community 33 - "SEO and Metadata"
Cohesion: 0.09
Nodes (26): metadata, metadata, RootLayout(), robots(), sitemap(), BetterStackConfig, buildBetterStackInitScript(), buildHostnameEnvironmentExpression() (+18 more)

### Community 34 - "NameResults.tsx"
Cohesion: 0.21
Nodes (12): COPY_BUTTON_CLASS, ResultActions(), ResultActionsProps, COPIED_FEEDBACK_MS, CopyFeedback, useCopyFeedback(), PromptPartItem, PromptResults() (+4 more)

### Community 35 - "Context Inspection Formatting"
Cohesion: 0.17
Nodes (20): AssembledContext, AssembledContextEntry, ContextEntrySource, ContextInspection, inspectAssembledContext(), escapeXml(), estimateFormattedContextTokens(), estimateFormattedEntryTokens() (+12 more)

### Community 36 - "novel-structure-lock.test.ts"
Cohesion: 0.36
Nodes (4): DbClient, DbTransaction, lockNovelStructure(), novelStructureLockKey()

### Community 37 - "GitHub Issue Automation"
Cohesion: 0.07
Nodes (29): OPENROUTER_API_KEY, types, jobs, opencode, name, on, issue_comment, pull_request (+21 more)

### Community 38 - "Prisma Database Config"
Cohesion: 0.07
Nodes (29): default, description, options, required, type, concurrency, cancel-in-progress, group (+21 more)

### Community 39 - "[id]/import/route.ts"
Cohesion: 0.31
Nodes (14): dynamic, field(), POST(), tooLarge(), readBodyWithLimit(), detectFormat(), previewManuscript(), Modules (+6 more)

### Community 40 - "Outliner Drag-and-Drop"
Cohesion: 0.07
Nodes (36): OutlinePatchInput, DragPayload, DropHint, Outliner(), clearDrag(), commitRenaming(), finishDrop(), parseDrag() (+28 more)

### Community 41 - "Credential Encryption"
Cohesion: 0.22
Nodes (10): ByokCryptoError, decryptSecret(), EncryptedPayload, encryptSecret(), keyHintFrom(), loadEncryptionKey(), TEST_KEY_B64, { first, where, getUser, getScene } (+2 more)

### Community 42 - "CodeQL Security Analysis"
Cohesion: 0.07
Nodes (29): version, version, version, version, version, version, version, version (+21 more)

### Community 43 - "Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @cloudflare/workers-response-store@^1.1.5, docx@9.11.0, mammoth@1.13.0, node-html-parser@9.0.4, pg@8.23.1, react@^19.3.1, react-server-dom-webpack@^19.3.1 (+23 more)

### Community 44 - "vite-plus"
Cohesion: 0.07
Nodes (18): @testing-library/react, vite-plus, dynamic, GET(), mockCredentials, makeOutline(), setup(), defaultHandler() (+10 more)

### Community 45 - "Prisma ORM Setup"
Cohesion: 0.12
Nodes (21): @prisma/orm-postgres@8.0.0-rc.24, Contract, prisma/contract.prisma, contract, db, main(), @prisma/orm-postgres, DotenvConfig (+13 more)

### Community 46 - "Turnstile Bot Protection"
Cohesion: 0.19
Nodes (10): LoginForm(), LoginPage(), metadata, metadata, SignupPage(), SignupForm(), getTurnstileSiteKey(), AuthTextField() (+2 more)

### Community 47 - "vite-plus"
Cohesion: 0.25
Nodes (12): aliasText(), CandidateEntity, collectPhrases(), compareByPrecedence(), detectMentionsInText(), escapeRegex(), findPhraseMatches(), intervalsOverlap() (+4 more)

### Community 48 - "story-trope-generator/page.tsx"
Cohesion: 0.10
Nodes (31): react-dom@^19.3.1, react-dom, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE (+23 more)

### Community 49 - "Docker Image Mirroring"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, env, GHCR_TOKEN, SOURCE_IMAGE, TARGET_IMAGE, jobs (+17 more)

### Community 50 - "Build and Deployment Scripts"
Cohesion: 0.08
Nodes (26): scripts, build, cf-typegen, contract:emit, db:seed, db:sign, db:update, db:verify (+18 more)

### Community 51 - "Workspace Theme Settings"
Cohesion: 0.09
Nodes (38): themeIcon(), ThemeToggle(), toggle(), MODES, ModeSwitcher(), ModeSwitcherProps, OPTIONS, ProseFontToggle() (+30 more)

### Community 52 - "SceneEditor.tsx"
Cohesion: 0.12
Nodes (37): CraftApplyResult, SceneEditor(), applyCraft(), diffAgainstSaved(), discardDraft(), flushSave(), handleKeyDown(), handleRestoreRevision() (+29 more)

### Community 53 - "adult-prompt-generator.test.ts"
Cohesion: 0.04
Nodes (6): base, GENRE_FILTERS, HEAT_FILTERS, PAIRING_FILTERS, SEEDS, TROPE_FILTERS

### Community 54 - "Token Budget Visualization"
Cohesion: 0.12
Nodes (28): ArchitectRail(), ArchitectRailProps, progressionSummary(), BudgetBreakdownItem, lastVisibleSegment(), SEGMENT_BAR_CLASSES, SEGMENT_ORDER, TokenBudgetBar() (+20 more)

### Community 55 - "checkout/route.ts"
Cohesion: 0.18
Nodes (16): stripe@^23.1.0, stripe, ACTIVE_SUBSCRIPTION_STATUSES, dynamic, POST(), priceIdFor(), dynamic, POST() (+8 more)

### Community 56 - "pages.test.ts"
Cohesion: 0.18
Nodes (9): mockCodexManager, mockCodexWhere, mockGetUser, mockNovelWhere, mockPush, mockRedirect, mockRefresh, mockSeriesWhere (+1 more)

### Community 57 - "interchange/types.ts"
Cohesion: 0.11
Nodes (32): ContextCandidateEntry, DEFAULT_ENTRY, detectLorebookFeatures(), isDisabled(), isPositiveNumber(), looksLikeCharacterBook(), NormalizedKeys, normalizePrimaryKeys() (+24 more)

### Community 58 - "handlePromptApiError"
Cohesion: 0.08
Nodes (34): Ctx, dynamic, filenameStem(), GET(), Ctx, DELETE(), dynamic, PATCH() (+26 more)

### Community 59 - "New Relic Monitoring"
Cohesion: 0.09
Nodes (21): env, GHA_RUN_ID, GHA_RUN_NAME, GHA_TOKEN, NEW_RELIC_LICENSE_KEY, jobs, new-relic-exporter, name (+13 more)

### Community 60 - "API Client Utilities"
Cohesion: 0.09
Nodes (30): apiDelete(), apiGet(), apiPatch(), apiPost(), apiPostForm(), ApiRequestError, request(), LoadState (+22 more)

### Community 61 - "Dependabot Lockfile Automation"
Cohesion: 0.10
Nodes (20): jobs, update-lockfile, name, on, pull_request, workflow_dispatch, permissions, contents (+12 more)

### Community 62 - "Codex Editor Sections"
Cohesion: 0.17
Nodes (19): CodexChipRemoveButton(), CodexAliasesSection(), CodexAliasesSectionProps, CodexAliasItem(), CodexAliasItemProps, CodexProgressionCard(), CodexProgressionCardProps, CodexProgressionsSection() (+11 more)

### Community 63 - "ImportManuscriptDialog"
Cohesion: 0.30
Nodes (10): errorMessage(), ImportManuscriptDialog(), buildForm(), handleApplyStructure(), handleConfirm(), handlePreview(), nextNumber(), toggleAct() (+2 more)

### Community 64 - "server.ts"
Cohesion: 0.09
Nodes (20): cloudflare.config.ts, @supabase/ssr@0.12.7, @supabase/ssr, dynamic, GET(), ALLOWED_OTP_TYPES, dynamic, GET() (+12 more)

### Community 65 - "TypeScript Configuration"
Cohesion: 0.12
Nodes (16): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+8 more)

### Community 66 - "Auth and Signup"
Cohesion: 0.19
Nodes (16): dynamic, parseAuthPayload(), POST(), dynamic, parseAuthPayload(), POST(), DEFAULT_TURNSTILE_SITE_KEY, getClientIp() (+8 more)

### Community 67 - "import.test.ts"
Cohesion: 0.06
Nodes (8): base, mockGetUser, novel, twoChapters, untitledScenes, mockGetUser, opts, pull()

### Community 68 - "prompts-contracts-service.test.ts"
Cohesion: 0.06
Nodes (5): canonicalContract, contractInput, sceneInput, contract, dto

### Community 69 - "Relation Linker UI"
Cohesion: 0.20
Nodes (15): RelationLinkerModal(), handleSubmit(), onTargetKeyDown(), pick(), RelationLinkerModalProps, createCodexRelationAction(), getPredicate(), RELATION_PREDICATES (+7 more)

### Community 70 - "ai-providers.test.ts"
Cohesion: 0.07
Nodes (6): base, LOCAL_ADAPTERS, okAnthropicCompletion, okCompletion, okOpenAICompletion, userTurn

### Community 71 - "character-backstory/service.ts"
Cohesion: 0.14
Nodes (16): AiBackstoryOptions, BackstoryDeps, BackstoryFallbackReason, createBackstoryLimiters(), BackstoryResult, AiFailureReason, Counter, createRateLimiter() (+8 more)

### Community 72 - "ai-capabilities.test.ts"
Cohesion: 0.06
Nodes (6): ENDPOINTS, byok(), catalog, { first, where, getUser, getScene }, gen(), post()

### Community 73 - "trope-premise/input.ts"
Cohesion: 0.15
Nodes (18): ToolAiLimiters, findTrope(), MAX_COUNT, ANY, GenreFilter, Trope, comboTropes(), ParsedPremiseInput (+10 more)

### Community 74 - "Docker Test Environment"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, start_period, test, timeout (+8 more)

### Community 75 - "interchange/service.ts"
Cohesion: 0.11
Nodes (31): CardExportInput, CardExportResult, CardImportResult, CardUpload, applyActivationOverrides(), buildLorebookExportSources(), CODEX_TYPES, commitInterchangeBatch() (+23 more)

### Community 76 - "story-trope-generator.test.ts"
Cohesion: 0.07
Nodes (4): base, CATEGORY_FILTERS, GENRE_FILTERS, SEEDS

### Community 77 - "codex-ui-dom.test.tsx"
Cohesion: 0.14
Nodes (19): react, updateCodexRelationGuard(), Modal(), modalInputClasses, modalLabelClasses, ModalProps, ProgressionEditorModalProps, RELATION_TYPE_PRESETS (+11 more)

### Community 78 - "Relation Adjacency Engine"
Cohesion: 0.15
Nodes (9): AdjacencyHop, ExpandedEntry, ExpandFromSeedInput, ExpandFromSeedResult, RelationEdge, RelationEngine, dfs(), RelationTraversalDirection (+1 more)

### Community 79 - "trope-premise/openrouter.ts"
Cohesion: 0.12
Nodes (25): AiBackstoryOutcome, BACKSTORY_JSON_SCHEMA, BACKSTORY_MAX_LENGTH, BACKSTORY_MAX_TOKENS, BACKSTORY_MIN_LENGTH, BACKSTORY_TIMEOUT_MS, buildBackstoryMessages(), flavorLabel() (+17 more)

### Community 80 - "Cloudflare Worker Config"
Cohesion: 0.18
Nodes (11): PRODUCTION_LOG_DESTINATIONS, PRODUCTION_TRACE_DESTINATIONS, resolveObservabilityConfig(), responseStoreServiceBinding, @vinext/cloudflare@^1.3.3, cf@^1.0.0-rc.1, @cloudflare/vite-plugin@^2.0.0-rc.1, cf (+3 more)

### Community 81 - "Prisma Request Scoping"
Cohesion: 0.15
Nodes (8): vinext@^1.4.4, vinext, BoundTransaction, FakeClient, globalForPrisma, loadPrismaModule(), { postgres }, TransactionOutcome

### Community 83 - "import.test.ts"
Cohesion: 0.22
Nodes (16): collapse(), elementText(), walk(), htmlToBlocks(), push(), visit(), isElement(), isItalicOnly() (+8 more)

### Community 84 - "Auth UI Components"
Cohesion: 0.17
Nodes (7): mockPush, mockRefresh, mockRouter, mockSignOut, renderAndCapture(), exclude, include

### Community 85 - "character-card.ts"
Cohesion: 0.14
Nodes (28): characterBookEntrySourceKey(), characterBookToWorldInfo(), cloneObject(), detectCardVersion(), DetectedCard, JSON_LIMITS, overlayCharacterBook(), overlayCharacterBookEntry() (+20 more)

### Community 86 - "execute.ts"
Cohesion: 0.18
Nodes (22): dynamic, GET(), buildAppliedMetadata(), resolveCapabilities(), summarizeProfile(), AdvancedControlsRequest, CapabilityError, CapabilityProfile (+14 more)

### Community 87 - "Interchange Matrix Definitions"
Cohesion: 0.20
Nodes (9): InterchangeMatrixDocument, InterchangeSupport, InterchangeVariant, V1_INTERCHANGE_MATRIX, V1_INTERCHANGE_POLICY, VARIANT_DEFINITIONS, CardExportSource, cardJson (+1 more)

### Community 88 - "generate.ts"
Cohesion: 0.14
Nodes (11): buildSceneMessages(), BuildScenePromptInput, DEFAULT_AI_GATEWAY_BASE_URL, DEFAULT_AI_MODEL, DEFAULT_MAX_CONTENT_CHARS_FOR_PROMPT, DEFAULT_TEMPERATURE, GatewayChatResponse, GenerateTextOptions (+3 more)

### Community 89 - "Postgres Container Config"
Cohesion: 0.18
Nodes (11): password, username, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, credentials, env, image (+3 more)

### Community 91 - "SonarQube Quality Analysis"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, packages (+1 more)

### Community 92 - "Dependency Overrides"
Cohesion: 0.22
Nodes (9): overrides, brace-expansion, hono, @hono/node-server, lodash, minimatch, sharp, source-map-js (+1 more)

### Community 93 - "Playwright E2E Tests"
Cohesion: 0.44
Nodes (5): @playwright/test, advanceOnboardingToBookStep(), authenticateAndSeedSample(), authenticateAsNewUser(), launchUser()

### Community 94 - "character-backstory.test.ts"
Cohesion: 0.08
Nodes (5): completion(), deps(), INPUT, mockFetch(), post()

### Community 95 - "writing-ui.test.ts"
Cohesion: 0.19
Nodes (9): MentionGroup, MentionsPanel(), MentionsPanelProps, MentionDetectionResult, mockGetNovelOutline, mockGetUser, mockNotFound, mockRedirect (+1 more)

### Community 96 - "codex-ui.test.ts"
Cohesion: 0.13
Nodes (10): CodexChipRemoveButtonProps, CodexManager(), CodexManagerProps, TYPE_PILLS, a11yClasses, AuthTextFieldProps, mockGetEntryAction, mockGetUser (+2 more)

### Community 97 - "Context Inspector UI"
Cohesion: 0.28
Nodes (6): ContextInspectorDrawer(), ContextInspectorDrawerProps, SOURCES, mockFetch(), props, response()

### Community 98 - "Context Request Validation"
Cohesion: 0.26
Nodes (9): dynamic, POST(), ContextAssemblyOptions, isOptionalCount(), isOptionalString(), isPlainObject(), parseAssembleContextBody(), ValidationResult (+1 more)

### Community 99 - "entitlements.ts"
Cohesion: 0.15
Nodes (19): DbOrm, ensureCodexEntryQuota(), ensureNovelQuota(), getEntitlements(), getPlanTierForUser(), DEFAULT_PLAN_TIER, PLAN_PRICING, PlanLimits (+11 more)

### Community 100 - "AiAssistantDrawer.tsx"
Cohesion: 0.09
Nodes (18): AiAssistantDrawer(), AiAssistantDrawerProps, GenerateOutcome, GenerateSuccess, MODE_LABELS, PreviewResult, PromptPreview, AppliedGenerationMetadata (+10 more)

### Community 101 - "CI Environment Variables"
Cohesion: 0.25
Nodes (8): GITHUB_BASE_REF, GITHUB_EVENT_NAME, GITHUB_HEAD_REF, GITHUB_REF, GITHUB_TOKEN, SONAR_HOST_URL, SONAR_TOKEN, env

### Community 102 - "Dependabot Configuration"
Cohesion: 0.29
Nodes (6): interval, updates, directory, package-ecosystem, schedule, version

### Community 103 - "GitHub Action Steps"
Cohesion: 0.29
Nodes (7): steps, continue-on-error, id, if, name, run, uses

### Community 105 - "CodeQL Package Configuration"
Cohesion: 0.29
Nodes (6): dependencies, codeql/javascript-all, library, name, version, warnOnImplicitThis

### Community 106 - "craft-show-dont-tell.test.ts"
Cohesion: 0.06
Nodes (26): MAX_OUTPUT_TOKENS, CRAFT_PROSE_FORMAT_RULE, CRAFT_SECTIONED_FORMAT_RULE, REWRITE_PRESETS, buildSceneBindings(), describeTool, expandTool, sceneBindings() (+18 more)

### Community 107 - "Environment and Database Config"
Cohesion: 0.33
Nodes (6): env, runs-on, services, DATABASE_URL, DIRECT_URL, Analysis

### Community 108 - "GitHub Workflow Triggers"
Cohesion: 0.33
Nodes (6): on, pull_request, push, workflow_dispatch, branches, branches

### Community 109 - "Agent Installation Scripts"
Cohesion: 0.60
Nodes (4): install_bun(), install_uv(), PATH, cloud-agent-install.sh script

### Community 110 - "GitHub Action Parameters"
Cohesion: 0.50
Nodes (4): with, args, bun-version, fetch-depth

### Community 111 - "Build and Runtime Dependencies"
Cohesion: 0.50
Nodes (4): allowScripts, esbuild, msgpackr-extract@3.0.4, workerd

### Community 129 - "CraftPanel"
Cohesion: 0.10
Nodes (14): clearCopiedTimer(), COPIED_FEEDBACK_MS, CraftPanel(), copy(), startRun(), buildCraftInputs(), DESCRIBE, EXPAND (+6 more)

### Community 130 - "prompts-contracts.test.ts"
Cohesion: 0.10
Nodes (3): PromptErrorCode, describeContract, sceneInput

### Community 131 - "PricingTable.tsx"
Cohesion: 0.19
Nodes (15): limitsFootnote(), manageBilling(), ManagePlanButton(), periodDisplay(), postJson(), priceDisplay(), PricingTable(), PricingTableProps (+7 more)

### Community 132 - "ai-credentials-api.test.ts"
Cohesion: 0.26
Nodes (16): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), PUT(), getAuthenticatedUser() (+8 more)

### Community 133 - "trope-premise.test.ts"
Cohesion: 0.09
Nodes (7): COMBO, completion(), deps(), INPUT, mockFetch(), post(), TROPE_IDS

### Community 134 - "anthropic.ts"
Cohesion: 0.15
Nodes (17): ANTHROPIC_DEFAULT_BASE_URL, ANTHROPIC_DEFAULT_MAX_TOKENS, AnthropicContentBlock, AnthropicMessagesResponse, AnthropicProviderOptions, extractText(), STOP_REASONS, toCount() (+9 more)

### Community 135 - "guards.ts"
Cohesion: 0.25
Nodes (5): EXPLICIT_PATTERNS, findViolations(), GuardViolation, MINOR_PATTERNS, NON_CONSENT_PATTERNS

### Community 136 - "CodexEditor.tsx"
Cohesion: 0.17
Nodes (11): CODEX_TYPES, handleSave(), CodexEditorProps, CustomFieldRow, fieldRowValue(), parseFieldValue(), SceneOption, TRACKING_MODES (+3 more)

### Community 137 - "codex-interchange-card.test.ts"
Cohesion: 0.24
Nodes (14): bytesToBase64(), utf8ToBase64(), CARD_LIMITS, v2Card, ascii(), chunk(), IDAT, IEND (+6 more)

### Community 138 - "Billing, Plans & Entitlements (`src/lib/billing`)"
Cohesion: 0.33
Nodes (5): Billing, Plans & Entitlements (`src/lib/billing`), Environment Variables & API Routes, Public Contracts & Invariants, Purpose, Verification

### Community 139 - "CraftPanel.tsx"
Cohesion: 0.17
Nodes (16): CraftPanelProps, EditorSelection, CraftApiSuccess, CraftRunRequest, CraftRunResult, CraftRunState, useCraftRun(), CraftToolsState (+8 more)

### Community 140 - "db"
Cohesion: 0.24
Nodes (12): @supabase/supabase-js, CodexPage(), dynamic, LibraryCreator(), LogoutButton(), handleLogout(), DashboardPage(), db (+4 more)

### Community 141 - "outline/route.ts"
Cohesion: 0.17
Nodes (15): dynamic, OUTLINE_KINDS, dynamic, NovelWorkspacePage(), createOutlineNode(), deleteOutlineNode(), getNovelOutline(), loadNovel() (+7 more)

### Community 142 - "byPositionThenCreated"
Cohesion: 0.15
Nodes (11): API Route, Manuscript Export (`src/lib/export`), Public Contracts & Invariants, Purpose, Verification, API Routes, Public Contracts & Invariants, Purpose (+3 more)

### Community 143 - "ImportManuscriptDialog.tsx"
Cohesion: 0.19
Nodes (15): blankTitle(), hasBlankTitle(), ImportManuscriptDialogProps, ImportManuscriptResult, plural(), applyStructureOverride(), ImportSceneOverride, ImportStructureOverride (+7 more)

### Community 144 - "Manuscript Import (`src/lib/import`)"
Cohesion: 0.40
Nodes (4): API Route, Manuscript Import (`src/lib/import`), Purpose, Verification

### Community 145 - "character-backstory/route.ts"
Cohesion: 0.28
Nodes (12): dynamic, limiters, POST(), dynamic, limiters, POST(), getCharacterBackstory(), ReadJsonResult (+4 more)

### Community 146 - "template.ts"
Cohesion: 0.20
Nodes (12): fetchBackstory(), writeBackstory(), fallback(), FRAGMENTS, GenreFragments, pick(), templateBackstory(), createRng() (+4 more)

### Community 147 - "craft-show-dont-tell-target.test.ts"
Cohesion: 0.13
Nodes (7): DEFAULT_MAX_OUTPUT_TOKENS, SHOW_DONT_TELL_CONDENSE_RATIO, SHOW_DONT_TELL_MIN_TARGET_WORDS, SHOW_DONT_TELL_TARGET_GROWTH, DIAGNOSIS, PROSE, sdt

### Community 148 - "openai-compatible.ts"
Cohesion: 0.22
Nodes (12): applyOpenRouterAdvanced(), ChatChoice, ChatResponse, errorMessage(), FINISH_REASONS, OpenAICompatibleProviderOptions, toCount(), toFinishReason() (+4 more)

### Community 149 - "export/types.ts"
Cohesion: 0.22
Nodes (11): CONTENT_MODES, FORMATS, parseBool(), parseExportOptions(), parseIdList(), ExportAct, ExportChapter, ExportContentMode (+3 more)

### Community 150 - "trope-premise/openrouter.ts"
Cohesion: 0.19
Nodes (13): OpenRouterOutcome, buildPremiseMessages(), COPY_RULE_VIOLATIONS, hasWrittenDate(), MONTHS, parsePremiseContent(), PREMISE_JSON_SCHEMA, PREMISE_MAX_LENGTH (+5 more)

### Community 151 - "ProviderError"
Cohesion: 0.29
Nodes (9): assertAdvancedControlsMappable(), createAnthropicProvider(), headers(), safe(), send(), errorCodeForStatus(), toAnthropicMessages(), validateRequest() (+1 more)

### Community 152 - "interchange/validate.ts"
Cohesion: 0.17
Nodes (12): CardEnvelope, INTERCHANGE_SCHEMA_VERSION, CARD_ENCODINGS, CARD_VERSIONS, CardEnvelopeRead, EnvelopeRead, FORBIDDEN_KEYS, JsonLimits (+4 more)

### Community 154 - "import/types.ts"
Cohesion: 0.27
Nodes (9): LevelMap, ImportAct, ImportBlock, ImportChapter, ImportFormat, ImportManuscript, ImportOptions, ImportScene (+1 more)

### Community 155 - "LoginForm.tsx"
Cohesion: 0.27
Nodes (9): ensureTurnstileLoaded(), resolveWidgetTheme(), TurnstileApi, TurnstileRenderOptions, TurnstileWidget(), TurnstileWidgetHandle, TurnstileWidgetProps, Window (+1 more)

### Community 156 - "craft-client.test.ts"
Cohesion: 0.25
Nodes (10): CraftInputField(), integerBounds(), labelOf(), optionLabel(), SELECTION_INPUT_KEY, textMaxLength(), usesSelection(), validateCraftForm() (+2 more)

### Community 157 - "createOpenAICompatibleProvider"
Cohesion: 0.44
Nodes (8): createTransportError(), readJsonResponse(), stripTrailingSlashes(), createOpenAICompatibleProvider(), headers(), safe(), send(), redactSecret()

### Community 158 - "import-manuscript-dialog-dom.test.tsx"
Cohesion: 0.25
Nodes (5): IMPORT_ACCEPT, chooseFile(), openEditor(), Reply, setup()

### Community 159 - "buildManuscript"
Cohesion: 0.43
Nodes (7): buildManuscript(), ensureAct(), ensureChapter(), ensureScene(), startScene(), countWords(), inferLevels()

### Community 160 - "craft-api.test.ts"
Cohesion: 0.38
Nodes (5): chatFetch(), craft(), credentialRow(), dryRunTool(), { first, where, getUser, getScene, assemble }

### Community 161 - "mentions/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), scanMentionsInNovel()

## Knowledge Gaps
- **11 isolated node(s):** `PATH`, `PATH`, `Codex Engines`, `Code Review Graph Instructions`, `AI Capabilities` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1312 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vite-plus` connect `vite-plus` to `tools.ts`, `Export and Component Routes`, `webhook/route.ts`, `Prompt Generation Engine`, `craft/client.ts`, `CodexEditor`, `Codex API Routes`, `Tool Landing Pages`, `Test Database Setup`, `credentials/service.ts`, `Project Dependencies`, `ByokCredentialsPanel.tsx`, `Library Creation UI`, `validation.ts`, `Codex Interchange Routes`, `createSupabaseServerClient`, `writing/service.ts`, `Codex Creation Modals`, `Context Assembly Engine`, `interchange/png.ts`, `Rich Text Editor`, `SEO and Metadata`, `Context Inspection Formatting`, `novel-structure-lock.test.ts`, `Outliner Drag-and-Drop`, `Credential Encryption`, `Prisma ORM Setup`, `Turnstile Bot Protection`, `vite-plus`, `story-trope-generator/page.tsx`, `Workspace Theme Settings`, `adult-prompt-generator.test.ts`, `Token Budget Visualization`, `checkout/route.ts`, `pages.test.ts`, `interchange/types.ts`, `handlePromptApiError`, `API Client Utilities`, `Codex Editor Sections`, `server.ts`, `Auth and Signup`, `import.test.ts`, `prompts-contracts-service.test.ts`, `Relation Linker UI`, `ai-providers.test.ts`, `ai-capabilities.test.ts`, `interchange/service.ts`, `story-trope-generator.test.ts`, `codex-ui-dom.test.tsx`, `Relation Adjacency Engine`, `Cloudflare Worker Config`, `Prisma Request Scoping`, `ai-credentials-service.test.ts`, `Auth UI Components`, `Interchange Matrix Definitions`, `generate.ts`, `name-generator.test.ts`, `character-backstory.test.ts`, `writing-ui.test.ts`, `codex-ui.test.ts`, `Context Inspector UI`, `Context Request Validation`, `entitlements.ts`, `AiAssistantDrawer.tsx`, `craft-show-dont-tell.test.ts`, `CraftPanel`, `prompts-contracts.test.ts`, `PricingTable.tsx`, `ai-credentials-api.test.ts`, `trope-premise.test.ts`, `codex-interchange-card.test.ts`, `CraftPanel.tsx`, `db`, `craft-show-dont-tell-target.test.ts`, `import-override.test.ts`, `craft-client.test.ts`, `import-manuscript-dialog-dom.test.tsx`, `craft-api.test.ts`?**
  _High betweenness centrality (0.366) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `Codex Engines` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `providers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13105413105413105 - nodes in this community are weakly interconnected._
- **Why does `react` connect `codex-ui-dom.test.tsx` to `CraftPanel`, `PricingTable.tsx`, `Prompt Generation Engine`, `CodexEditor.tsx`, `Tool Landing Pages`, `db`, `CraftPanel.tsx`, `credentials/service.ts`, `ImportManuscriptDialog.tsx`, `Project Dependencies`, `ByokCredentialsPanel.tsx`, `Library Creation UI`, `validation.ts`, `LoginForm.tsx`, `Codex Creation Modals`, `import-manuscript-dialog-dom.test.tsx`, `Rich Text Editor`, `NameResults.tsx`, `Outliner Drag-and-Drop`, `Runtime Dependencies`, `vite-plus`, `Turnstile Bot Protection`, `story-trope-generator/page.tsx`, `Workspace Theme Settings`, `SceneEditor.tsx`, `Token Budget Visualization`, `pages.test.ts`, `API Client Utilities`, `Codex Editor Sections`, `Relation Linker UI`, `Auth UI Components`, `writing-ui.test.ts`, `codex-ui.test.ts`, `Context Inspector UI`, `AiAssistantDrawer.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `tools.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0518326545723806 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Build and Deployment Scripts` to `Project Dependencies`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Export and Component Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.11945031712473574 - nodes in this community are weakly interconnected._