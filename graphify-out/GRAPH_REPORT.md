# Graph Report - inkstory  (2026-12-17)

## Corpus Check
- 474 files · ~316,667 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: (none) 15, .ql 2, .example 1)

## Summary
- 3390 nodes · 9285 edges · 137 communities (119 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.89)
- Token cost: 1,131,535 input · 77,285 output

## Graph Freshness
- Built from commit: `533968f5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AI Provider Configuration
- tools.ts
- Export and Component Routes
- Stripe Subscription Integration
- Character Backstory Input
- Prompt Generation Engine
- Craft Tool UI
- CodexEditor
- AI Assistant Drawer
- Database Schema Indexes
- Codex API Routes
- Tool Landing Pages
- Test Database Setup
- AI Credential Management
- Story Trope Catalog
- DOCX Export Service
- Project Dependencies
- AI Capability Routes
- createSupabaseServerClient
- Library Creation UI
- Tool Contract Definitions
- CI Workflow Configuration
- story-trope-generator/page.tsx
- Waitlist Management
- Codex Interchange Routes
- prompts/index.ts
- character-card.ts
- Date and Revision Utilities
- Codex Creation Modals
- Database Contract Types
- Context Assembly Engine
- Character Card PNG Metadata
- Rich Text Editor
- SEO and Metadata
- adult-writing-prompt-generator/page.tsx
- Context Inspection Formatting
- novel-structure-lock.test.ts
- GitHub Issue Automation
- Prisma Database Config
- Manuscript Import Service
- Outliner Drag-and-Drop
- Credential Encryption
- CodeQL Security Analysis
- Runtime Dependencies
- AI Drawer Tests
- Prisma ORM Setup
- Turnstile Bot Protection
- vite-plus
- character-backstory/openrouter.ts
- Docker Image Mirroring
- Build and Deployment Scripts
- Workspace Theme Settings
- SceneEditor.tsx
- capabilities/index.ts
- Token Budget Visualization
- seo-site.test.ts
- pages.test.ts
- interchange/service.ts
- handlePromptApiError
- New Relic Monitoring
- API Client Utilities
- Dependabot Lockfile Automation
- Codex Editor Sections
- Manuscript Import UI
- Supabase Middleware Configuration
- TypeScript Configuration
- Auth and Signup
- Import Structure Overrides
- import.test.ts
- Relation Linker UI
- Manuscript Structure Parsing
- AI Tool Routes
- NameResults.tsx
- AI Rate Limiting
- Docker Test Environment
- prisma.ts
- [id]/page.tsx
- codex-ui-dom.test.tsx
- Relation Adjacency Engine
- trope-premise/openrouter.ts
- Cloudflare Worker Config
- Prisma Request Scoping
- trope-premise/input.ts
- HTML to Block Conversion
- Auth UI Components
- Analytics and Layout
- ref_next
- Interchange Matrix Definitions
- settings/page.tsx
- Postgres Container Config
- Codex Budget Calculation
- SonarQube Quality Analysis
- Dependency Overrides
- Playwright E2E Tests
- database-env.ts
- WritingWorkspace.tsx
- vite-plus
- Context Inspector UI
- Context Request Validation
- Billing, Plans & Entitlements (`src/lib/billing`)
- trope-premise.test.ts
- CI Environment Variables
- Dependabot Configuration
- GitHub Action Steps
- Story Progression Engine
- CodeQL Package Configuration
- Craft Route Entitlements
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
- components/[id]/export/route.ts
- ai-credentials-api.test.ts
- writing-ui.test.ts
- @testing-library/react
- CodexEditor.tsx
- callback/route.ts
- output.ts
- Manuscript Import (`src/lib/import`)

## God Nodes (most connected - your core abstractions)
1. `vite-plus` - 135 edges
2. `createSupabaseServerClient()` - 106 edges
3. `react` - 80 edges
4. `CodexError` - 69 edges
5. `handleCodexApiError()` - 64 edges
6. `PromptError` - 44 edges
7. `db` - 39 edges
8. `temporal-polyfill` - 34 edges
9. `WritingWorkspace()` - 34 edges
10. `CodexEditor()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `renderEditor()` --indirect_call--> `CodexEditor()`  [INFERRED]
  tests/codex-ui-dom.test.tsx → src/app/dashboard/codex/_components/CodexEditor.tsx
- `setup()` --indirect_call--> `SceneEditor()`  [INFERRED]
  tests/scene-editor-craft-dom.test.tsx → src/app/dashboard/novels/[id]/_components/SceneEditor.tsx
- `Purpose` --references--> `executeChat()`  [INFERRED]
  src/lib/craft/README.md → src/lib/ai/execute.ts
- `main()` --calls--> `ensureSystemDefaultPrompts()`  [EXTRACTED]
  prisma/seed.ts → src/lib/prompts/service.ts
- `craft()` --calls--> `POST()`  [EXTRACTED]
  tests/craft-transition.test.ts → src/app/api/craft/[tool]/route.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **AI Generation Flow** — src_lib_ai_execute, src_lib_ai_generate, src_lib_ai_providers, src_lib_ai_credentials, src_lib_ai_capabilities [EXTRACTED 1.00]
- **Codex Context Assembly Flow** — src_lib_codex_service, src_lib_codex_context_assembler, src_lib_codex_relation_engine, src_lib_codex_progression_engine [EXTRACTED 1.00]
- **Context Assembly Pipeline** — src_lib_codex_service, src_lib_codex_engines, src_lib_billing_entitlements, src_lib_prompts_service [INFERRED 0.80]
- **Manuscript Lifecycle** — src_lib_import_service, src_lib_writing_service, src_lib_export_service, src_lib_writing_novel_lock [INFERRED 0.85]
- **AI Generation Subsystem** — src_lib_ai_execute, src_lib_codex_context_assembler, src_lib_billing_entitlements [INFERRED 0.90]

## Communities (137 total, 18 thin omitted)

### Community 0 - "AI Provider Configuration"
Cohesion: 0.06
Nodes (73): applyOpenRouterAdvanced(), assertAdvancedControlsMappable(), ANTHROPIC_DEFAULT_BASE_URL, ANTHROPIC_DEFAULT_MAX_TOKENS, ANTHROPIC_DEFAULT_VERSION, AnthropicContentBlock, AnthropicMessagesResponse, AnthropicProviderOptions (+65 more)

### Community 1 - "tools.ts"
Cohesion: 0.06
Nodes (70): MAX_OUTPUT_TOKENS, DIAGNOSIS_WORD_ALLOWANCE, MAX_CRAFT_OUTPUT_CHARS, applyCraftDefaults(), contractReadsSlice(), CRAFT_TOKENS_PER_WORD, filterBindingsBySlices(), maxTokensForTargetWords() (+62 more)

### Community 2 - "Export and Component Routes"
Cohesion: 0.06
Nodes (81): GENERATION_MODES, GenerationMode, ContractAttribution, normalizePromptContract(), PromptComponentContract, readStoredContract(), DEFAULT_MAX_CONTENT_CHARS, SYSTEM_DEFAULT_BEAT_EXPANSION_SYSTEM (+73 more)

### Community 3 - "Stripe Subscription Integration"
Cohesion: 0.05
Nodes (58): stripe@^23.1.0, stripe, ACTIVE_SUBSCRIPTION_STATUSES, dynamic, POST(), priceIdFor(), dynamic, POST() (+50 more)

### Community 4 - "Character Backstory Input"
Cohesion: 0.07
Nodes (59): CONCRETE_GENDERS, ParsedBackstoryInput, FRAGMENTS, GenreFragments, pick(), templateBackstory(), BackstoryInput, BackstorySource (+51 more)

### Community 5 - "Prompt Generation Engine"
Cohesion: 0.06
Nodes (60): PROMPT_CATALOG, assemblePrompt(), add(), capitalize(), drawDistinct(), findFragment(), fitsList(), fragmentWeight() (+52 more)

### Community 6 - "Craft Tool UI"
Cohesion: 0.05
Nodes (74): dynamic, GET(), clearCopiedTimer(), COPIED_FEEDBACK_MS, CraftApplyResult, CraftInputField(), CraftPanel(), copy() (+66 more)

### Community 7 - "CodexEditor"
Cohesion: 0.19
Nodes (30): handleSubmit(), ActionResult, createCodexAliasAction(), createCodexEntryAction(), createCodexProgressionAction(), createCodexTagAction(), deleteCodexAliasAction(), deleteCodexEntryAction() (+22 more)

### Community 8 - "AI Assistant Drawer"
Cohesion: 0.10
Nodes (33): AiAssistantDrawerProps, GenerateOutcome, GenerateSuccess, MODE_LABELS, PreviewResult, PromptPreview, AppliedGenerationMetadata, AVAILABILITY_LABELS (+25 more)

### Community 9 - "Database Schema Indexes"
Cohesion: 0.06
Nodes (60): acts_novel_id_deleted_at_idx, acts_novel_id_position_idx, chapters_act_id_deleted_at_idx, chapters_act_id_position_idx, codex_aliases_entry_id_deleted_at_idx, codex_aliases_name_idx, codex_entries_novel_id_deleted_at_idx, codex_entries_owner_id_deleted_at_idx (+52 more)

### Community 10 - "Codex API Routes"
Cohesion: 0.13
Nodes (41): temporal-polyfill, ContextAssemblyOptions, Codex Engines, CodexError, protectReservedEnvelope(), stripReservedEnvelope(), assembleCodexContextForScene(), AssembleSceneContextInput (+33 more)

### Community 11 - "Tool Landing Pages"
Cohesion: 0.15
Nodes (31): Faq, faqJsonLd(), FaqSection(), MoreToolsSection(), Option, renderOptions(), SelectField(), SubmitRow() (+23 more)

### Community 12 - "Test Database Setup"
Cohesion: 0.07
Nodes (44): dotenv@^18.0.10, databaseUrl, dotenv, DOCKER_BINARIES, ensureTestDatabase(), fail(), isExecutable(), isTestDatabaseReachable() (+36 more)

### Community 13 - "AI Credential Management"
Cohesion: 0.07
Nodes (49): ByokCredentialsPanel(), onSubmit(), hintDisplay(), PROVIDERS, ByokCryptoError, decryptSecret(), EncryptedPayload, keyHintFrom() (+41 more)

### Community 14 - "Story Trope Catalog"
Cohesion: 0.09
Nodes (46): parseNameGeneratorParams(), get(), LOCK_SEPARATOR, splitLockIds(), toggleLock(), allParams(), firstParam(), normalizeSeed() (+38 more)

### Community 15 - "DOCX Export Service"
Cohesion: 0.09
Nodes (44): dynamic, GET(), paragraphs(), QUOTE_STYLE, renderDocx(), RenderOptions, blockquote(), oneLine() (+36 more)

### Community 16 - "Project Dependencies"
Cohesion: 0.06
Nodes (47): devDependencies, autoprefixer@10.6.1, dotenv-cli@11.0.0, happy-dom@^21.0.4, @playwright/test@^1.64.1, postcss@^8.5.32, prisma@8.0.0-rc.34, @prisma/cli@8.0.0-rc.34 (+39 more)

### Community 17 - "AI Capability Routes"
Cohesion: 0.10
Nodes (41): dynamic, POST(), dynamic, POST(), badRequest(), dynamic, POST(), buildAppliedMetadata() (+33 more)

### Community 18 - "createSupabaseServerClient"
Cohesion: 0.11
Nodes (34): DELETE(), dynamic, dynamic, POST(), DELETE(), dynamic, GET(), PATCH() (+26 more)

### Community 19 - "Library Creation UI"
Cohesion: 0.10
Nodes (30): LibraryCreator(), LibraryCreatorProps, NovelModal(), handleSubmit(), NovelModalProps, SeriesModal(), handleSubmit(), SeriesModalProps (+22 more)

### Community 20 - "Tool Contract Definitions"
Cohesion: 0.09
Nodes (42): defineTool(), assertContractWithinLimits(), assertOnlyKeys(), BASE_INPUT_FIELDS, bindCraftInputValue(), BooleanContractInput, CONTEXT_SLICES, CONTRACT_INPUT_TYPES (+34 more)

### Community 21 - "CI Workflow Configuration"
Cohesion: 0.05
Nodes (47): runs-on, steps, concurrency, cancel-in-progress, group, password, username, permissions (+39 more)

### Community 22 - "story-trope-generator/page.tsx"
Cohesion: 0.11
Nodes (28): FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE, CATEGORY_LABELS, CATEGORY_OPTIONS (+20 more)

### Community 23 - "Waitlist Management"
Cohesion: 0.09
Nodes (32): dynamic, errorResponse(), POST(), ReadBodyResult, readBoundedText(), tooLarge(), metadata, WaitlistPage() (+24 more)

### Community 24 - "Codex Interchange Routes"
Cohesion: 0.18
Nodes (18): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+10 more)

### Community 25 - "prompts/index.ts"
Cohesion: 0.13
Nodes (25): buildSceneMessages(), AdaptiveTargetRule, CraftInputProblem, emptyBindings(), isPromptVariableToken(), PROMPT_VARIABLE_TOKENS, PromptBindings, PromptVariableToken (+17 more)

### Community 26 - "character-card.ts"
Cohesion: 0.06
Nodes (61): ContextCandidateEntry, CardExportResult, CardImportResult, characterBookEntrySourceKey(), cloneObject(), DetectedCard, JSON_LIMITS, overlayCharacterBookEntry() (+53 more)

### Community 27 - "Date and Revision Utilities"
Cohesion: 0.10
Nodes (46): DELETE(), dynamic, isOutlineKind(), OUTLINE_KINDS, OutlinePatchInput, PATCH(), POST(), toEpochMs() (+38 more)

### Community 28 - "Codex Creation Modals"
Cohesion: 0.10
Nodes (25): react, CodexChipRemoveButtonProps, CODEX_TYPES, CodexCreateModal(), CodexCreateModalProps, COLOR_PRESETS, ColorPresetPicker(), ModalFooter() (+17 more)

### Community 29 - "Database Contract Types"
Cohesion: 0.05
Nodes (37): AggregateTypes, CodecTypes, ColumnTypeOverrides, ContractBase, DefaultLiteralValue, ExecutionHash, FieldInputTypes, FieldOutputTypes (+29 more)

### Community 30 - "Context Assembly Engine"
Cohesion: 0.10
Nodes (20): assembleContext(), compareEntries(), ContextAssemblyData, ContextAssemblyError, ContextAssemblyRequest, ContextProgression, DEFAULT_MAX_CONTEXT_ENTRIES, expandRelations() (+12 more)

### Community 31 - "Character Card PNG Metadata"
Cohesion: 0.11
Nodes (47): CardExportInput, CardUpload, decodePngBase64(), exportCharacterCard(), importCharacterCard(), previewCharacterCard(), toCardInput(), characterBookToWorldInfo() (+39 more)

### Community 32 - "Rich Text Editor"
Cohesion: 0.11
Nodes (33): @tiptap/core, createEditorHandle(), matches(), rangeText(), RichTextEditor(), RichTextEditorHandle, selectionOf(), ToolbarButton() (+25 more)

### Community 33 - "SEO and Metadata"
Cohesion: 0.14
Nodes (19): metadata, FAQS, FEATURES, metadata, LLMS_TXT_PATH, absoluteUrl(), ChangeFrequency, DISALLOWED_PREFIXES (+11 more)

### Community 34 - "adult-writing-prompt-generator/page.tsx"
Cohesion: 0.17
Nodes (17): ADULTS_ONLY_NOTICE, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE, GENRE_LABELS (+9 more)

### Community 35 - "Context Inspection Formatting"
Cohesion: 0.16
Nodes (19): AssembledContext, AssembledContextEntry, ContextEntrySource, ContextInspection, inspectAssembledContext(), escapeXml(), estimateFormattedContextTokens(), estimateWrapperTokens() (+11 more)

### Community 36 - "novel-structure-lock.test.ts"
Cohesion: 0.36
Nodes (4): ImportWriteOptions, nowTimestamp(), lockNovelStructure(), novelStructureLockKey()

### Community 37 - "GitHub Issue Automation"
Cohesion: 0.07
Nodes (29): OPENROUTER_API_KEY, types, jobs, opencode, name, on, issue_comment, pull_request (+21 more)

### Community 38 - "Prisma Database Config"
Cohesion: 0.07
Nodes (29): default, description, options, required, type, concurrency, cancel-in-progress, group (+21 more)

### Community 39 - "Manuscript Import Service"
Cohesion: 0.36
Nodes (12): dynamic, field(), POST(), tooLarge(), readBodyWithLimit(), detectFormat(), previewManuscript(), Modules (+4 more)

### Community 40 - "Outliner Drag-and-Drop"
Cohesion: 0.10
Nodes (19): Outliner(), clearDrag(), commitRenaming(), finishDrop(), parseDrag(), renderNodeActions(), renderRenameInput(), startRenaming() (+11 more)

### Community 41 - "Credential Encryption"
Cohesion: 0.13
Nodes (14): encryptSecret(), { first, where, getUser, getScene }, row(), byok(), catalog, { first, where, getUser, getScene }, gen(), post() (+6 more)

### Community 42 - "CodeQL Security Analysis"
Cohesion: 0.07
Nodes (29): version, version, version, version, version, version, version, version (+21 more)

### Community 43 - "Runtime Dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @cloudflare/workers-response-store@^1.1.5, docx@9.11.0, mammoth@1.13.0, node-html-parser@9.0.4, pg@8.23.1, react@^19.3.1, react-server-dom-webpack@^19.3.1 (+22 more)

### Community 44 - "AI Drawer Tests"
Cohesion: 0.09
Nodes (9): @testing-library/react, AiAssistantDrawer(), Reply, setup(), dry, minP, setup(), Handler (+1 more)

### Community 45 - "Prisma ORM Setup"
Cohesion: 0.25
Nodes (7): @prisma/orm-postgres@8.0.0-rc.24, Contract, contract, db, main(), @prisma/orm-postgres, contract

### Community 46 - "Turnstile Bot Protection"
Cohesion: 0.13
Nodes (19): ensureTurnstileLoaded(), resolveWidgetTheme(), TurnstileApi, TurnstileRenderOptions, TurnstileWidget(), TurnstileWidgetHandle, TurnstileWidgetProps, Window (+11 more)

### Community 47 - "vite-plus"
Cohesion: 0.21
Nodes (13): collectSeeds(), aliasText(), CandidateEntity, collectPhrases(), compareByPrecedence(), detectMentionsInText(), escapeRegex(), findPhraseMatches() (+5 more)

### Community 48 - "character-backstory/openrouter.ts"
Cohesion: 0.13
Nodes (24): AiBackstoryOutcome, BACKSTORY_JSON_SCHEMA, BACKSTORY_MAX_LENGTH, BACKSTORY_MAX_TOKENS, BACKSTORY_MIN_LENGTH, BACKSTORY_TIMEOUT_MS, buildBackstoryMessages(), flavorLabel() (+16 more)

### Community 49 - "Docker Image Mirroring"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, env, GHCR_TOKEN, SOURCE_IMAGE, TARGET_IMAGE, jobs (+17 more)

### Community 50 - "Build and Deployment Scripts"
Cohesion: 0.08
Nodes (26): scripts, build, cf-typegen, contract:emit, db:seed, db:sign, db:update, db:verify (+18 more)

### Community 51 - "Workspace Theme Settings"
Cohesion: 0.10
Nodes (33): themeIcon(), ThemeToggle(), toggle(), MODES, ModeSwitcher(), ModeSwitcherProps, OPTIONS, ProseFontToggle() (+25 more)

### Community 52 - "SceneEditor.tsx"
Cohesion: 0.11
Nodes (39): RichTextEditorProps, SaveStatus, SceneEditor(), applyCraft(), diffAgainstSaved(), discardDraft(), flushSave(), handleKeyDown() (+31 more)

### Community 53 - "capabilities/index.ts"
Cohesion: 0.17
Nodes (21): applyAvoidanceGuidance(), AVOIDANCE_GUIDANCE_CLOSE, AVOIDANCE_GUIDANCE_OPEN, escapeGuidanceText(), GuidanceMessage, MAX_AVOIDANCE_GUIDANCE_CHARS, renderAvoidanceGuidanceBlock(), cache (+13 more)

### Community 54 - "Token Budget Visualization"
Cohesion: 0.18
Nodes (18): ArchitectRail(), ArchitectRailProps, progressionSummary(), BudgetBreakdownItem, lastVisibleSegment(), SEGMENT_BAR_CLASSES, SEGMENT_ORDER, TokenBudgetBar() (+10 more)

### Community 55 - "seo-site.test.ts"
Cohesion: 0.14
Nodes (14): GET(), robots(), sitemap(), buildLlmsTxt(), HSTS_HEADER_NAME, HSTS_HEADER_VALUE, SECURITY_HEADER_RULES, SecurityHeaderEntry (+6 more)

### Community 56 - "pages.test.ts"
Cohesion: 0.18
Nodes (9): mockCodexManager, mockCodexWhere, mockGetUser, mockNovelWhere, mockPush, mockRedirect, mockRefresh, mockSeriesWhere (+1 more)

### Community 57 - "interchange/service.ts"
Cohesion: 0.09
Nodes (40): overlayCharacterBook(), serializeCharacterCard(), v2DataFrom(), serializeLorebook(), applyActivationOverrides(), buildLorebookExportSources(), CODEX_TYPES, commitInterchangeBatch() (+32 more)

### Community 58 - "handlePromptApiError"
Cohesion: 0.08
Nodes (33): Ctx, DELETE(), dynamic, PATCH(), dynamic, POST(), dynamic, POST() (+25 more)

### Community 59 - "New Relic Monitoring"
Cohesion: 0.09
Nodes (21): env, GHA_RUN_ID, GHA_RUN_NAME, GHA_TOKEN, NEW_RELIC_LICENSE_KEY, jobs, new-relic-exporter, name (+13 more)

### Community 60 - "API Client Utilities"
Cohesion: 0.11
Nodes (25): apiDelete(), apiGet(), apiPatch(), apiPost(), apiPostForm(), ApiRequestError, request(), CraftToolsState (+17 more)

### Community 61 - "Dependabot Lockfile Automation"
Cohesion: 0.10
Nodes (20): jobs, update-lockfile, name, on, pull_request, workflow_dispatch, permissions, contents (+12 more)

### Community 62 - "Codex Editor Sections"
Cohesion: 0.15
Nodes (21): react-dom@^19.3.1, react-dom, CodexChipRemoveButton(), CodexAliasesSection(), CodexAliasesSectionProps, CodexAliasItem(), CodexAliasItemProps, CodexProgressionCard() (+13 more)

### Community 63 - "Manuscript Import UI"
Cohesion: 0.11
Nodes (24): blankTitle(), errorMessage(), hasBlankTitle(), IMPORT_ACCEPT, ImportManuscriptDialog(), buildForm(), handleApplyStructure(), handleConfirm() (+16 more)

### Community 64 - "Supabase Middleware Configuration"
Cohesion: 0.11
Nodes (16): cloudflare.config.ts, @supabase/ssr@0.12.7, @supabase/ssr, LogoutButton(), handleLogout(), createSupabaseBrowserClient(), CookieToSet, updateSession() (+8 more)

### Community 65 - "TypeScript Configuration"
Cohesion: 0.12
Nodes (16): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+8 more)

### Community 66 - "Auth and Signup"
Cohesion: 0.19
Nodes (16): dynamic, parseAuthPayload(), POST(), dynamic, parseAuthPayload(), POST(), DEFAULT_TURNSTILE_SITE_KEY, getClientIp() (+8 more)

### Community 67 - "Import Structure Overrides"
Cohesion: 0.27
Nodes (7): applyStructureOverride(), invalid(), MAX_OVERRIDE_TITLE_LENGTH, parseStructureOverride(), readTitle(), structureOverrideFromPreview(), manuscript

### Community 68 - "import.test.ts"
Cohesion: 0.19
Nodes (16): isSceneBreak(), markdownToBlocks(), flush(), docxToHtml(), parseManuscript(), detectedTitleUpdate(), buildManuscript(), ensureAct() (+8 more)

### Community 69 - "Relation Linker UI"
Cohesion: 0.20
Nodes (15): RelationLinkerModal(), handleSubmit(), onTargetKeyDown(), pick(), RelationLinkerModalProps, createCodexRelationAction(), getPredicate(), RELATION_PREDICATES (+7 more)

### Community 70 - "Manuscript Structure Parsing"
Cohesion: 0.26
Nodes (10): DOCX_STYLE_MAP, LevelMap, ImportAct, ImportBlock, ImportChapter, ImportFormat, ImportManuscript, ImportOptions (+2 more)

### Community 71 - "AI Tool Routes"
Cohesion: 0.14
Nodes (24): dynamic, limiters, POST(), dynamic, limiters, POST(), asTrimmedString(), BACKSTORY_BODY_MAX_LENGTH (+16 more)

### Community 72 - "NameResults.tsx"
Cohesion: 0.18
Nodes (14): COPY_BUTTON_CLASS, ResultActions(), ResultActionsProps, COPIED_FEEDBACK_MS, CopyFeedback, useCopyFeedback(), PromptPartItem, PromptResults() (+6 more)

### Community 73 - "AI Rate Limiting"
Cohesion: 0.15
Nodes (15): AiBackstoryOptions, BackstoryDeps, BackstoryFallbackReason, BackstoryResult, AiFailureReason, Counter, GLOBAL_RATE_LIMIT_KEY, RateLimiter (+7 more)

### Community 74 - "Docker Test Environment"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, start_period, test, timeout (+8 more)

### Community 75 - "prisma.ts"
Cohesion: 0.12
Nodes (26): prisma/contract.prisma, DbOrm, ensureCodexEntryQuota(), ensureNovelQuota(), getEntitlements(), getPlanTierForUser(), PlanTier, Modules (+18 more)

### Community 76 - "[id]/page.tsx"
Cohesion: 0.18
Nodes (10): @supabase/supabase-js@^2.118.0, @supabase/supabase-js, CodexManager(), CodexPage(), dynamic, dynamic, NovelWorkspacePage(), avatarUrlFromUser() (+2 more)

### Community 77 - "codex-ui-dom.test.tsx"
Cohesion: 0.13
Nodes (20): deleteProgressionGuard(), Modal(), modalInputClasses, modalLabelClasses, ModalProps, ProgressionEditorModal(), handleDelete(), ProgressionEditorModalProps (+12 more)

### Community 78 - "Relation Adjacency Engine"
Cohesion: 0.15
Nodes (9): AdjacencyHop, ExpandedEntry, ExpandFromSeedInput, ExpandFromSeedResult, RelationEdge, RelationEngine, dfs(), RelationTraversalDirection (+1 more)

### Community 79 - "trope-premise/openrouter.ts"
Cohesion: 0.17
Nodes (14): ChatMessage, OpenRouterOutcome, buildPremiseMessages(), COPY_RULE_VIOLATIONS, hasWrittenDate(), MONTHS, parsePremiseContent(), PREMISE_JSON_SCHEMA (+6 more)

### Community 80 - "Cloudflare Worker Config"
Cohesion: 0.17
Nodes (11): PRODUCTION_LOG_DESTINATIONS, PRODUCTION_TRACE_DESTINATIONS, resolveObservabilityConfig(), responseStoreServiceBinding, @vinext/cloudflare@^1.3.3, cf@^1.0.0-rc.1, @cloudflare/vite-plugin@^2.0.0-rc.1, cf (+3 more)

### Community 81 - "Prisma Request Scoping"
Cohesion: 0.15
Nodes (8): vinext@^1.4.4, vinext, BoundTransaction, FakeClient, globalForPrisma, loadPrismaModule(), { postgres }, TransactionOutcome

### Community 82 - "trope-premise/input.ts"
Cohesion: 0.27
Nodes (10): GenreFilter, Trope, ParsedPremiseInput, parseGenre(), parsePremiseInput(), PREMISE_BODY_MAX_LENGTH, ComboTrope, PremiseInput (+2 more)

### Community 83 - "HTML to Block Conversion"
Cohesion: 0.38
Nodes (9): collapse(), elementText(), walk(), htmlToBlocks(), push(), visit(), isElement(), isItalicOnly() (+1 more)

### Community 84 - "Auth UI Components"
Cohesion: 0.17
Nodes (7): mockPush, mockRefresh, mockRouter, mockSignOut, renderAndCapture(), exclude, include

### Community 85 - "Analytics and Layout"
Cohesion: 0.27
Nodes (7): metadata, RootLayout(), BetterStackConfig, buildBetterStackInitScript(), buildHostnameEnvironmentExpression(), PRODUCTION_ANALYTICS_HOSTNAMES, serializeForInlineScript()

### Community 86 - "ref_next"
Cohesion: 0.31
Nodes (6): dynamic, POST(), dynamic, GET(), POST(), mockGetUser

### Community 87 - "Interchange Matrix Definitions"
Cohesion: 0.22
Nodes (10): dynamic, GET(), getInterchangeMatrix(), InterchangeMatrixDocument, InterchangeSupport, InterchangeVariant, V1_INTERCHANGE_MATRIX, V1_INTERCHANGE_POLICY (+2 more)

### Community 88 - "settings/page.tsx"
Cohesion: 0.29
Nodes (5): PromptSummary, SystemPromptsPanel(), SettingsPage(), mockGetUser, mockRedirect

### Community 89 - "Postgres Container Config"
Cohesion: 0.18
Nodes (11): password, username, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, credentials, env, image (+3 more)

### Community 90 - "Codex Budget Calculation"
Cohesion: 0.26
Nodes (12): buildMentionItems(), buildProgressionItems(), buildRelationItems(), buildSeedItems(), CodexEntryDetail, CodexEntrySummary, deriveBudgetBreakdown(), sumTokens() (+4 more)

### Community 91 - "SonarQube Quality Analysis"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, packages (+1 more)

### Community 92 - "Dependency Overrides"
Cohesion: 0.20
Nodes (10): overrides, brace-expansion, hono, @hono/node-server, lodash, minimatch, sharp, source-map-js (+2 more)

### Community 93 - "Playwright E2E Tests"
Cohesion: 0.44
Nodes (5): @playwright/test, advanceOnboardingToBookStep(), authenticateAndSeedSample(), authenticateAsNewUser(), launchUser()

### Community 94 - "database-env.ts"
Cohesion: 0.48
Nodes (4): DotenvConfig, EnvLike, isTestRuntime(), loadAppDatabaseEnv()

### Community 95 - "WritingWorkspace.tsx"
Cohesion: 0.08
Nodes (33): DragPayload, DropHint, OutlinerProps, Renaming, DropHint, PlanningGridProps, SceneDrag, LoadState (+25 more)

### Community 96 - "vite-plus"
Cohesion: 0.38
Nodes (4): vite-plus, dynamic, GET(), SEGMENTS

### Community 97 - "Context Inspector UI"
Cohesion: 0.28
Nodes (6): ContextInspectorDrawer(), ContextInspectorDrawerProps, SOURCES, mockFetch(), props, response()

### Community 98 - "Context Request Validation"
Cohesion: 0.33
Nodes (7): dynamic, POST(), isOptionalCount(), isOptionalString(), isPlainObject(), parseAssembleContextBody(), ValidationResult

### Community 99 - "Billing, Plans & Entitlements (`src/lib/billing`)"
Cohesion: 0.33
Nodes (5): Billing, Plans & Entitlements (`src/lib/billing`), Environment Variables & API Routes, Public Contracts & Invariants, Purpose, Verification

### Community 100 - "trope-premise.test.ts"
Cohesion: 0.18
Nodes (12): createRateLimiter(), createToolAiLimiters(), evict(), comboTropes(), getTropePremise(), COMBO, completion(), deps() (+4 more)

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

### Community 106 - "Craft Route Entitlements"
Cohesion: 0.33
Nodes (4): craftEntitlementsMock(), craftSceneRow(), primeCraftRoute(), resetCraftRoute()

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

### Community 129 - "components/[id]/export/route.ts"
Cohesion: 0.50
Nodes (4): Ctx, dynamic, filenameStem(), GET()

### Community 132 - "ai-credentials-api.test.ts"
Cohesion: 0.17
Nodes (24): dynamic, GET(), DELETE(), dynamic, GET(), PATCH(), dynamic, GET() (+16 more)

### Community 134 - "writing-ui.test.ts"
Cohesion: 0.18
Nodes (10): MentionGroup, MentionsPanel(), MentionsPanelProps, MentionDetectionResult, mockGetEntitlements, mockGetNovelOutline, mockGetUser, mockNotFound (+2 more)

### Community 135 - "@testing-library/react"
Cohesion: 0.20
Nodes (7): defaultHandler(), fake, Handler, jsonResponse(), Range, scene, setup()

### Community 136 - "CodexEditor.tsx"
Cohesion: 0.11
Nodes (20): CODEX_TYPES, CodexEditor(), handleAddAlias(), handleAddTag(), handleDelete(), handleDeleteAlias(), handleDeleteTag(), handleSave() (+12 more)

### Community 140 - "callback/route.ts"
Cohesion: 0.47
Nodes (5): ALLOWED_OTP_TYPES, dynamic, GET(), hasControlCharacters(), resolveSafeRedirectUrl()

### Community 141 - "output.ts"
Cohesion: 0.19
Nodes (13): CraftResult, findMarkers(), malformed(), markerPattern(), parseDiagnosisAndProse(), shapeCraftResult(), stripTrailingCommentary(), unwrap() (+5 more)

### Community 144 - "Manuscript Import (`src/lib/import`)"
Cohesion: 0.40
Nodes (4): API Route, Manuscript Import (`src/lib/import`), Purpose, Verification

## Knowledge Gaps
- **11 isolated node(s):** `PATH`, `PATH`, `Codex Engines`, `Code Review Graph Instructions`, `AI Capabilities` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1053 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vite-plus` connect `vite-plus` to `AI Provider Configuration`, `tools.ts`, `Export and Component Routes`, `Stripe Subscription Integration`, `Character Backstory Input`, `Prompt Generation Engine`, `Craft Tool UI`, `CodexEditor`, `Codex API Routes`, `Tool Landing Pages`, `Test Database Setup`, `AI Credential Management`, `Story Trope Catalog`, `DOCX Export Service`, `Project Dependencies`, `AI Capability Routes`, `createSupabaseServerClient`, `Library Creation UI`, `Tool Contract Definitions`, `story-trope-generator/page.tsx`, `Waitlist Management`, `Codex Interchange Routes`, `prompts/index.ts`, `character-card.ts`, `Date and Revision Utilities`, `Codex Creation Modals`, `Context Assembly Engine`, `Character Card PNG Metadata`, `Rich Text Editor`, `SEO and Metadata`, `adult-writing-prompt-generator/page.tsx`, `Context Inspection Formatting`, `novel-structure-lock.test.ts`, `Outliner Drag-and-Drop`, `Credential Encryption`, `AI Drawer Tests`, `Turnstile Bot Protection`, `vite-plus`, `Workspace Theme Settings`, `SceneEditor.tsx`, `capabilities/index.ts`, `Token Budget Visualization`, `seo-site.test.ts`, `pages.test.ts`, `interchange/service.ts`, `handlePromptApiError`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `Supabase Middleware Configuration`, `Auth and Signup`, `Import Structure Overrides`, `import.test.ts`, `Relation Linker UI`, `AI Tool Routes`, `prisma.ts`, `[id]/page.tsx`, `codex-ui-dom.test.tsx`, `Relation Adjacency Engine`, `Cloudflare Worker Config`, `Prisma Request Scoping`, `Auth UI Components`, `Analytics and Layout`, `ref_next`, `Interchange Matrix Definitions`, `settings/page.tsx`, `Codex Budget Calculation`, `database-env.ts`, `WritingWorkspace.tsx`, `Context Inspector UI`, `Context Request Validation`, `trope-premise.test.ts`, `Craft Route Entitlements`, `ai-credentials-api.test.ts`, `writing-ui.test.ts`, `@testing-library/react`, `output.ts`?**
  _High betweenness centrality (0.357) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `Codex Engines` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AI Provider Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.05875077303648732 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Codex Creation Modals` to `Stripe Subscription Integration`, `Craft Tool UI`, `writing-ui.test.ts`, `CodexEditor.tsx`, `AI Assistant Drawer`, `@testing-library/react`, `Tool Landing Pages`, `AI Credential Management`, `Project Dependencies`, `Library Creation UI`, `story-trope-generator/page.tsx`, `Waitlist Management`, `Rich Text Editor`, `adult-writing-prompt-generator/page.tsx`, `Outliner Drag-and-Drop`, `Runtime Dependencies`, `AI Drawer Tests`, `Turnstile Bot Protection`, `Workspace Theme Settings`, `SceneEditor.tsx`, `Token Budget Visualization`, `pages.test.ts`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `Supabase Middleware Configuration`, `Relation Linker UI`, `NameResults.tsx`, `codex-ui-dom.test.tsx`, `Auth UI Components`, `settings/page.tsx`, `Codex Budget Calculation`, `WritingWorkspace.tsx`, `vite-plus`, `Context Inspector UI`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `tools.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05910364145658263 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Build and Deployment Scripts` to `Project Dependencies`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Export and Component Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.06324786324786325 - nodes in this community are weakly interconnected._