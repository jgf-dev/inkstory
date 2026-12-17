# Graph Report - inkstory  (2026-12-05)

## Corpus Check
- 471 files · ~314,934 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: (none) 15, .ql 2, .example 1)

## Summary
- 3376 nodes · 9231 edges · 145 communities (126 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.89)
- Token cost: 1,131,535 input · 77,285 output

## Graph Freshness
- Built from commit: `26072d48`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AI Provider Configuration
- AI Output Constraints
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
- Prompt Variable Defaults
- Waitlist Management
- Codex Interchange Routes
- prompts/index.ts
- Lorebook Parsing Logic
- Date and Revision Utilities
- Codex Creation Modals
- Database Contract Types
- Context Assembly Engine
- Character Card PNG Metadata
- Rich Text Editor
- SEO and Metadata
- Prompt Result Actions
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
- Backstory Generation Logic
- Docker Image Mirroring
- Build and Deployment Scripts
- Workspace Theme Settings
- Scene Draft Persistence
- planning-grid.ts
- Token Budget Visualization
- Scene Editor Actions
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
- character-card.ts
- Relation Linker UI
- Manuscript Structure Parsing
- AI Tool Routes
- StatusPill.tsx
- AI Rate Limiting
- Docker Test Environment
- prisma.ts
- tools.ts
- codex-ui-dom.test.tsx
- Relation Adjacency Engine
- trope-premise/openrouter.ts
- Cloudflare Worker Config
- Prisma Request Scoping
- Workspace Node Operations
- HTML to Block Conversion
- Auth UI Components
- Analytics and Layout
- Stage Console Transcript
- Interchange Matrix Definitions
- generate.ts
- Postgres Container Config
- Codex Budget Calculation
- SonarQube Quality Analysis
- Dependency Overrides
- Playwright E2E Tests
- ai-credentials-dns.test.ts
- WritingWorkspace.tsx
- BYOK Credentials UI
- Context Inspector UI
- Context Request Validation
- entitlements.ts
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
- craft-panel-dom.test.tsx
- prompts/types.ts
- PricingTable.tsx
- ai-credentials-api.test.ts
- draft.ts
- writing-ui.test.ts
- @testing-library/react
- CodexEditor.tsx
- TurnstileWidget.tsx
- Outliner
- useCraftRun.ts
- callback/route.ts
- Craft Studio (`src/lib/craft`)
- Writing & Outline Structure (`src/lib/writing`)
- Manuscript Export (`src/lib/export`)
- Manuscript Import (`src/lib/import`)

## God Nodes (most connected - your core abstractions)
1. `vite-plus` - 135 edges
2. `createSupabaseServerClient()` - 106 edges
3. `react` - 80 edges
4. `CodexError` - 69 edges
5. `handleCodexApiError()` - 64 edges
6. `PromptError` - 44 edges
7. `db` - 39 edges
8. `WritingWorkspace()` - 34 edges
9. `temporal-polyfill` - 34 edges
10. `CodexEditor()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `setup()` --indirect_call--> `CraftPanel()`  [INFERRED]
  tests/craft-panel-dom.test.tsx → src/app/dashboard/novels/[id]/_components/CraftPanel.tsx
- `setup()` --indirect_call--> `SceneEditor()`  [INFERRED]
  tests/scene-editor-craft-dom.test.tsx → src/app/dashboard/novels/[id]/_components/SceneEditor.tsx
- `Purpose` --references--> `executeChat()`  [INFERRED]
  src/lib/craft/README.md → src/lib/ai/execute.ts
- `renderEditor()` --indirect_call--> `CodexEditor()`  [INFERRED]
  tests/codex-ui-dom.test.tsx → src/app/dashboard/codex/_components/CodexEditor.tsx
- `Modules` --references--> `PromptError`  [INFERRED]
  src/lib/prompts/README.md → src/lib/prompts/errors.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **AI Generation Flow** — src_lib_ai_execute, src_lib_ai_generate, src_lib_ai_providers, src_lib_ai_credentials, src_lib_ai_capabilities [EXTRACTED 1.00]
- **Codex Context Assembly Flow** — src_lib_codex_service, src_lib_codex_context_assembler, src_lib_codex_relation_engine, src_lib_codex_progression_engine [EXTRACTED 1.00]
- **Context Assembly Pipeline** — src_lib_codex_service, src_lib_codex_engines, src_lib_billing_entitlements, src_lib_prompts_service [INFERRED 0.80]
- **Manuscript Lifecycle** — src_lib_import_service, src_lib_writing_service, src_lib_export_service, src_lib_writing_novel_lock [INFERRED 0.85]
- **AI Generation Subsystem** — src_lib_ai_execute, src_lib_codex_context_assembler, src_lib_billing_entitlements [INFERRED 0.90]

## Communities (145 total, 19 thin omitted)

### Community 0 - "AI Provider Configuration"
Cohesion: 0.06
Nodes (72): applyOpenRouterAdvanced(), assertAdvancedControlsMappable(), ANTHROPIC_DEFAULT_BASE_URL, ANTHROPIC_DEFAULT_MAX_TOKENS, ANTHROPIC_DEFAULT_VERSION, AnthropicContentBlock, AnthropicMessagesResponse, AnthropicProviderOptions (+64 more)

### Community 1 - "AI Output Constraints"
Cohesion: 0.09
Nodes (50): AiError, CraftResult, DIAGNOSIS_WORD_ALLOWANCE, findMarkers(), malformed(), markerPattern(), MAX_CRAFT_OUTPUT_CHARS, parseDiagnosisAndProse() (+42 more)

### Community 2 - "Export and Component Routes"
Cohesion: 0.11
Nodes (42): normalizePromptContract(), readStoredContract(), PromptError, Public Contracts & Invariants, assertCanReadPrompt(), assertCanWritePrompt(), assertMode(), assertNovelOwned() (+34 more)

### Community 3 - "Stripe Subscription Integration"
Cohesion: 0.08
Nodes (40): stripe@^23.1.0, stripe, ACTIVE_SUBSCRIPTION_STATUSES, dynamic, POST(), priceIdFor(), dynamic, POST() (+32 more)

### Community 4 - "Character Backstory Input"
Cohesion: 0.06
Nodes (72): BACKSTORY_ENDPOINT, BackstoryContext, BackstoryState, fetchBackstory(), writeBackstory(), NameResultsProps, asTrimmedString(), CONCRETE_GENDERS (+64 more)

### Community 5 - "Prompt Generation Engine"
Cohesion: 0.06
Nodes (55): PROMPT_CATALOG, assemblePrompt(), add(), capitalize(), drawDistinct(), findFragment(), fitsList(), fragmentWeight() (+47 more)

### Community 6 - "Craft Tool UI"
Cohesion: 0.10
Nodes (44): clearCopiedTimer(), CraftInputField(), CraftPanel(), copy(), startRun(), ADAPTIVE_TARGET_RULES, adaptiveTarget(), AdaptiveTargetRule (+36 more)

### Community 7 - "CodexEditor"
Cohesion: 0.19
Nodes (28): CodexEditor(), deleteProgressionGuard(), handleAddAlias(), handleAddTag(), handleDelete(), handleDeleteAlias(), handleDeleteTag(), linkerChipsFromEntry() (+20 more)

### Community 8 - "AI Assistant Drawer"
Cohesion: 0.07
Nodes (53): AiAssistantDrawerProps, GenerateOutcome, GenerateSuccess, MODE_LABELS, PreviewResult, PromptPreview, AppliedGenerationMetadata, AVAILABILITY_LABELS (+45 more)

### Community 9 - "Database Schema Indexes"
Cohesion: 0.06
Nodes (60): acts_novel_id_deleted_at_idx, acts_novel_id_position_idx, chapters_act_id_deleted_at_idx, chapters_act_id_position_idx, codex_aliases_entry_id_deleted_at_idx, codex_aliases_name_idx, codex_entries_novel_id_deleted_at_idx, codex_entries_owner_id_deleted_at_idx (+52 more)

### Community 10 - "Codex API Routes"
Cohesion: 0.09
Nodes (58): temporal-polyfill, dynamic, GET(), dynamic, POST(), DELETE(), dynamic, PATCH() (+50 more)

### Community 11 - "Tool Landing Pages"
Cohesion: 0.09
Nodes (46): react-dom@^19.3.1, react-dom, Faq, faqJsonLd(), FaqSection(), MoreToolsSection(), Option, renderOptions() (+38 more)

### Community 12 - "Test Database Setup"
Cohesion: 0.07
Nodes (44): dotenv@^18.0.10, databaseUrl, dotenv, DOCKER_BINARIES, ensureTestDatabase(), fail(), isExecutable(), isTestDatabaseReachable() (+36 more)

### Community 13 - "AI Credential Management"
Cohesion: 0.11
Nodes (41): defaultHostResolver(), HostResolver, isNoRecordError(), NO_RECORD_CODES, AI_PROVIDERS, AiProviderName, assertNoSecretFields(), assertSafeBaseUrl() (+33 more)

### Community 14 - "Story Trope Catalog"
Cohesion: 0.07
Nodes (57): parseLockedIds(), parsePromptGeneratorParams(), get(), get(), getParamValues(), LOCK_SEPARATOR, parseFilterOption(), splitLockIds() (+49 more)

### Community 15 - "DOCX Export Service"
Cohesion: 0.10
Nodes (40): dynamic, GET(), paragraphs(), QUOTE_STYLE, renderDocx(), RenderOptions, blockquote(), oneLine() (+32 more)

### Community 16 - "Project Dependencies"
Cohesion: 0.06
Nodes (47): devDependencies, autoprefixer@10.6.1, dotenv-cli@11.0.0, happy-dom@^21.0.4, @playwright/test@^1.64.1, postcss@^8.5.32, prisma@8.0.0-rc.34, @prisma/cli@8.0.0-rc.34 (+39 more)

### Community 17 - "AI Capability Routes"
Cohesion: 0.12
Nodes (38): dynamic, GET(), dynamic, POST(), dynamic, POST(), badRequest(), dynamic (+30 more)

### Community 18 - "createSupabaseServerClient"
Cohesion: 0.08
Nodes (50): DELETE(), dynamic, dynamic, POST(), DELETE(), dynamic, GET(), PATCH() (+42 more)

### Community 19 - "Library Creation UI"
Cohesion: 0.08
Nodes (39): LibraryCreator(), LibraryCreatorProps, NovelModal(), handleSubmit(), NovelModalProps, SeriesModal(), handleSubmit(), SeriesModalProps (+31 more)

### Community 20 - "Tool Contract Definitions"
Cohesion: 0.12
Nodes (35): assertContractWithinLimits(), assertOnlyKeys(), BASE_INPUT_FIELDS, bindCraftInputValue(), BooleanContractInput, CONTRACT_INPUT_TYPES, ContractInputBase, ContractInputType (+27 more)

### Community 21 - "CI Workflow Configuration"
Cohesion: 0.05
Nodes (47): runs-on, steps, concurrency, cancel-in-progress, group, password, username, permissions (+39 more)

### Community 22 - "Prompt Variable Defaults"
Cohesion: 0.10
Nodes (25): dynamic, POST(), dynamic, POST(), ContractAttribution, CRAFT_INPUT_KEYS, PromptErrorCode, classifyBodyTokens() (+17 more)

### Community 23 - "Waitlist Management"
Cohesion: 0.09
Nodes (32): dynamic, errorResponse(), POST(), ReadBodyResult, readBoundedText(), tooLarge(), metadata, WaitlistPage() (+24 more)

### Community 24 - "Codex Interchange Routes"
Cohesion: 0.17
Nodes (19): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+11 more)

### Community 25 - "prompts/index.ts"
Cohesion: 0.14
Nodes (29): emptyBindings(), isPromptVariableToken(), PROMPT_VARIABLE_TOKENS, PromptBindings, PromptVariableToken, VARIABLE_PATTERN, assertContextSlicesAllowed(), CONTEXT_SLICES (+21 more)

### Community 26 - "Lorebook Parsing Logic"
Cohesion: 0.11
Nodes (26): characterBookEntrySourceKey(), overlayCharacterBookEntry(), activationFlags(), activationSemanticsWarning(), DEFAULT_ENTRY, detectLorebookFeatures(), entrySourceKey(), isDisabled() (+18 more)

### Community 27 - "Date and Revision Utilities"
Cohesion: 0.14
Nodes (33): asContentDoc(), asContentFormat(), assertSceneAccess(), checkpointScene(), computeNextPosition(), createOutlineNode(), CreateOutlineNodeInput, createSceneRevisionSnapshot() (+25 more)

### Community 28 - "Codex Creation Modals"
Cohesion: 0.09
Nodes (27): react, CodexChipRemoveButtonProps, CODEX_TYPES, CodexCreateModal(), CodexCreateModalProps, COLOR_PRESETS, ColorPresetPicker(), ModalFooter() (+19 more)

### Community 29 - "Database Contract Types"
Cohesion: 0.05
Nodes (37): AggregateTypes, CodecTypes, ColumnTypeOverrides, ContractBase, DefaultLiteralValue, ExecutionHash, FieldInputTypes, FieldOutputTypes (+29 more)

### Community 30 - "Context Assembly Engine"
Cohesion: 0.09
Nodes (22): assembleContext(), collectSeeds(), compareEntries(), ContextAssemblyData, ContextAssemblyError, ContextAssemblyRequest, ContextCandidateEntry, ContextProgression (+14 more)

### Community 31 - "Character Card PNG Metadata"
Cohesion: 0.13
Nodes (31): exportCharacterCard(), bytesToBase64(), CARD_KEYWORDS, crc32(), embedCardText(), extractCardText(), getCrcTable(), latin1() (+23 more)

### Community 32 - "Rich Text Editor"
Cohesion: 0.13
Nodes (29): @tiptap/core, createEditorHandle(), matches(), rangeText(), RichTextEditor(), RichTextEditorHandle, RichTextEditorProps, selectionOf() (+21 more)

### Community 33 - "SEO and Metadata"
Cohesion: 0.12
Nodes (21): metadata, metadata, robots(), metadata, sitemap(), absoluteUrl(), buildRobots(), buildSitemap() (+13 more)

### Community 34 - "Prompt Result Actions"
Cohesion: 0.07
Nodes (42): COPY_BUTTON_CLASS, ResultActions(), ResultActionsProps, COPIED_FEEDBACK_MS, CopyFeedback, useCopyFeedback(), ADULTS_ONLY_NOTICE, FAQS (+34 more)

### Community 35 - "Context Inspection Formatting"
Cohesion: 0.18
Nodes (19): AssembledContext, AssembledContextEntry, ContextEntrySource, ContextInspection, inspectAssembledContext(), escapeXml(), estimateFormattedContextTokens(), estimateFormattedEntryTokens() (+11 more)

### Community 36 - "novel-structure-lock.test.ts"
Cohesion: 0.43
Nodes (3): DbTransaction, lockNovelStructure(), novelStructureLockKey()

### Community 37 - "GitHub Issue Automation"
Cohesion: 0.07
Nodes (29): OPENROUTER_API_KEY, types, jobs, opencode, name, on, issue_comment, pull_request (+21 more)

### Community 38 - "Prisma Database Config"
Cohesion: 0.07
Nodes (29): default, description, options, required, type, concurrency, cancel-in-progress, group (+21 more)

### Community 39 - "Manuscript Import Service"
Cohesion: 0.17
Nodes (22): docx@9.11.0, docx, dynamic, field(), POST(), tooLarge(), readBodyWithLimit(), detectFormat() (+14 more)

### Community 40 - "Outliner Drag-and-Drop"
Cohesion: 0.11
Nodes (20): OutlinePatchInput, DragPayload, DropHint, updateDropHint(), OutlinerProps, Renaming, DropHint, dropPlace() (+12 more)

### Community 41 - "Credential Encryption"
Cohesion: 0.10
Nodes (21): clearOpenRouterCatalogCache(), ByokCryptoError, decryptSecret(), EncryptedPayload, encryptSecret(), keyHintFrom(), loadEncryptionKey(), TEST_KEY_B64 (+13 more)

### Community 42 - "CodeQL Security Analysis"
Cohesion: 0.07
Nodes (29): version, version, version, version, version, version, version, version (+21 more)

### Community 43 - "Runtime Dependencies"
Cohesion: 0.07
Nodes (29): dependencies, @cloudflare/workers-response-store@^1.1.5, mammoth@1.13.0, node-html-parser@9.0.4, pg@8.23.1, react@^19.3.1, react-server-dom-webpack@^19.3.1, @supabase/supabase-js@^2.118.0 (+21 more)

### Community 44 - "AI Drawer Tests"
Cohesion: 0.09
Nodes (8): AiAssistantDrawer(), Reply, setup(), dry, minP, setup(), Handler, setup()

### Community 45 - "Prisma ORM Setup"
Cohesion: 0.19
Nodes (11): @prisma/orm-postgres@8.0.0-rc.24, Contract, contract, db, main(), @prisma/orm-postgres, DotenvConfig, EnvLike (+3 more)

### Community 46 - "Turnstile Bot Protection"
Cohesion: 0.24
Nodes (8): LoginForm(), LoginPage(), SignupPage(), SignupForm(), getTurnstileSiteKey(), AuthTextField(), push, refresh

### Community 47 - "vite-plus"
Cohesion: 0.14
Nodes (15): vite-plus, dynamic, GET(), aliasText(), CandidateEntity, collectPhrases(), compareByPrecedence(), escapeRegex() (+7 more)

### Community 48 - "Backstory Generation Logic"
Cohesion: 0.18
Nodes (13): AiBackstoryOptions, AiBackstoryOutcome, BACKSTORY_JSON_SCHEMA, BACKSTORY_MAX_LENGTH, BACKSTORY_MAX_TOKENS, BACKSTORY_MIN_LENGTH, BACKSTORY_TIMEOUT_MS, buildBackstoryMessages() (+5 more)

### Community 49 - "Docker Image Mirroring"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, env, GHCR_TOKEN, SOURCE_IMAGE, TARGET_IMAGE, jobs (+17 more)

### Community 50 - "Build and Deployment Scripts"
Cohesion: 0.08
Nodes (26): scripts, build, cf-typegen, contract:emit, db:seed, db:sign, db:update, db:verify (+18 more)

### Community 51 - "Workspace Theme Settings"
Cohesion: 0.15
Nodes (23): themeIcon(), ThemeToggle(), toggle(), MODES, ModeSwitcher(), ModeSwitcherProps, OPTIONS, ProseFontToggle() (+15 more)

### Community 52 - "Scene Draft Persistence"
Cohesion: 0.21
Nodes (18): CraftApplyResult, SaveStatus, SceneEditorProps, SceneSnapshot, SceneDraft, POV_LABELS, POV_VALUES, PovValue (+10 more)

### Community 53 - "planning-grid.ts"
Cohesion: 0.32
Nodes (5): buildPlanningGrid(), PlanningGridAct, PlanningGridChapter, PlanningGridScene, OutlineScene

### Community 54 - "Token Budget Visualization"
Cohesion: 0.20
Nodes (15): lastVisibleSegment(), SEGMENT_BAR_CLASSES, SEGMENT_ORDER, TokenBudgetBar(), TokenBudgetBarProps, BUDGET_SEGMENT_LABELS, BudgetSegmentId, BudgetSegmentInput (+7 more)

### Community 55 - "Scene Editor Actions"
Cohesion: 0.27
Nodes (13): SceneEditor(), applyCraft(), diffAgainstSaved(), discardDraft(), flushSave(), handleKeyDown(), handleRestoreRevision(), isSnapshotDirty() (+5 more)

### Community 56 - "pages.test.ts"
Cohesion: 0.18
Nodes (9): mockCodexManager, mockCodexWhere, mockGetUser, mockNovelWhere, mockPush, mockRedirect, mockRefresh, mockSeriesWhere (+1 more)

### Community 57 - "interchange/service.ts"
Cohesion: 0.07
Nodes (59): CardExportInput, CardExportResult, CardImportResult, CardUpload, DetectedCard, applyActivationOverrides(), buildLorebookExportSources(), CODEX_TYPES (+51 more)

### Community 58 - "handlePromptApiError"
Cohesion: 0.10
Nodes (29): Ctx, dynamic, filenameStem(), GET(), Ctx, DELETE(), dynamic, PATCH() (+21 more)

### Community 59 - "New Relic Monitoring"
Cohesion: 0.09
Nodes (21): env, GHA_RUN_ID, GHA_RUN_NAME, GHA_TOKEN, NEW_RELIC_LICENSE_KEY, jobs, new-relic-exporter, name (+13 more)

### Community 60 - "API Client Utilities"
Cohesion: 0.16
Nodes (15): apiDelete(), apiGet(), apiPatch(), apiPost(), apiPostForm(), ApiRequestError, request(), CraftToolsState (+7 more)

### Community 61 - "Dependabot Lockfile Automation"
Cohesion: 0.10
Nodes (20): jobs, update-lockfile, name, on, pull_request, workflow_dispatch, permissions, contents (+12 more)

### Community 62 - "Codex Editor Sections"
Cohesion: 0.17
Nodes (19): CodexChipRemoveButton(), CodexAliasesSection(), CodexAliasesSectionProps, CodexAliasItem(), CodexAliasItemProps, CodexProgressionCard(), CodexProgressionCardProps, CodexProgressionsSection() (+11 more)

### Community 63 - "Manuscript Import UI"
Cohesion: 0.14
Nodes (16): errorMessage(), IMPORT_ACCEPT, ImportManuscriptDialog(), buildForm(), handleApplyStructure(), handleConfirm(), handlePreview(), nextNumber() (+8 more)

### Community 64 - "Supabase Middleware Configuration"
Cohesion: 0.13
Nodes (12): cloudflare.config.ts, @supabase/ssr@0.12.7, @supabase/ssr, CookieToSet, updateSession(), Database, config, proxy() (+4 more)

### Community 65 - "TypeScript Configuration"
Cohesion: 0.12
Nodes (16): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+8 more)

### Community 66 - "Auth and Signup"
Cohesion: 0.19
Nodes (16): dynamic, parseAuthPayload(), POST(), dynamic, parseAuthPayload(), POST(), DEFAULT_TURNSTILE_SITE_KEY, getClientIp() (+8 more)

### Community 67 - "Import Structure Overrides"
Cohesion: 0.17
Nodes (16): blankTitle(), hasBlankTitle(), ImportManuscriptDialogProps, ImportManuscriptResult, applyStructureOverride(), ImportSceneOverride, ImportStructureOverride, invalid() (+8 more)

### Community 68 - "character-card.ts"
Cohesion: 0.17
Nodes (28): decodePngBase64(), importCharacterCard(), toCardInput(), characterBookToWorldInfo(), cloneObject(), detectCardVersion(), JSON_LIMITS, overlayCharacterBook() (+20 more)

### Community 69 - "Relation Linker UI"
Cohesion: 0.20
Nodes (15): RelationLinkerModal(), handleSubmit(), onTargetKeyDown(), pick(), RelationLinkerModalProps, createCodexRelationAction(), getPredicate(), RELATION_PREDICATES (+7 more)

### Community 70 - "Manuscript Structure Parsing"
Cohesion: 0.19
Nodes (16): DOCX_STYLE_MAP, buildManuscript(), ensureAct(), ensureChapter(), ensureScene(), startScene(), countWords(), inferLevels() (+8 more)

### Community 71 - "AI Tool Routes"
Cohesion: 0.18
Nodes (18): dynamic, limiters, POST(), BACKSTORY_BODY_MAX_LENGTH, BACKSTORY_NAME_MAX_LENGTH, createBackstoryLimiters(), getCharacterBackstory(), fallback() (+10 more)

### Community 72 - "StatusPill.tsx"
Cohesion: 0.40
Nodes (4): SAVE_LABELS, SaveStateLabel, StatusPill(), StatusPillProps

### Community 73 - "AI Rate Limiting"
Cohesion: 0.16
Nodes (13): AiFailureReason, Counter, createRateLimiter(), evict(), GLOBAL_RATE_LIMIT_KEY, RateLimiterOptions, RateLimitWindow, TOOL_AI_GLOBAL_WINDOWS (+5 more)

### Community 74 - "Docker Test Environment"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, start_period, test, timeout (+8 more)

### Community 75 - "prisma.ts"
Cohesion: 0.15
Nodes (17): prisma/contract.prisma, @supabase/supabase-js, dynamic, NovelWorkspacePage(), createDbClient(), createRequestDbClient(), DbClient, getDbClient() (+9 more)

### Community 76 - "tools.ts"
Cohesion: 0.07
Nodes (26): CONTINUITY_LINES, CRAFT_SECTIONED_SYSTEM_BODY, CRAFT_SYSTEM_BODY, CRAFT_TOOLS, CraftInputDefaults, defineTool(), DESCRIBE, DESCRIBE_USER_BODY (+18 more)

### Community 77 - "codex-ui-dom.test.tsx"
Cohesion: 0.12
Nodes (22): updateCodexRelationGuard(), Modal(), modalInputClasses, modalLabelClasses, ModalProps, ProgressionDraft, ProgressionEditorModal(), handleDelete() (+14 more)

### Community 78 - "Relation Adjacency Engine"
Cohesion: 0.15
Nodes (9): AdjacencyHop, ExpandedEntry, ExpandFromSeedInput, ExpandFromSeedResult, RelationEdge, RelationEngine, dfs(), RelationTraversalDirection (+1 more)

### Community 79 - "trope-premise/openrouter.ts"
Cohesion: 0.12
Nodes (24): ChatCompletionBody, ChatMessage, DEFAULT_AI_TIMEOUT_MS, DISALLOWED_OUTPUT, isFreeModel(), OpenRouterJsonRequest, OpenRouterOptions, OpenRouterOutcome (+16 more)

### Community 80 - "Cloudflare Worker Config"
Cohesion: 0.18
Nodes (11): PRODUCTION_LOG_DESTINATIONS, PRODUCTION_TRACE_DESTINATIONS, resolveObservabilityConfig(), responseStoreServiceBinding, @vinext/cloudflare@^1.3.3, cf@^1.0.0-rc.1, @cloudflare/vite-plugin@^2.0.0-rc.1, cf (+3 more)

### Community 81 - "Prisma Request Scoping"
Cohesion: 0.15
Nodes (8): vinext@^1.4.4, vinext, BoundTransaction, FakeClient, globalForPrisma, loadPrismaModule(), { postgres }, TransactionOutcome

### Community 82 - "Workspace Node Operations"
Cohesion: 0.27
Nodes (11): ContextInspectorDrawer(), WritingWorkspace(), createNode(), deleteNode(), moveNode(), renameNode(), renderCenter(), renderOutlineRail() (+3 more)

### Community 83 - "HTML to Block Conversion"
Cohesion: 0.29
Nodes (12): collapse(), elementText(), walk(), htmlToBlocks(), push(), visit(), isElement(), isItalicOnly() (+4 more)

### Community 84 - "Auth UI Components"
Cohesion: 0.17
Nodes (7): mockPush, mockRefresh, mockRouter, mockSignOut, renderAndCapture(), exclude, include

### Community 85 - "Analytics and Layout"
Cohesion: 0.27
Nodes (7): metadata, RootLayout(), BetterStackConfig, buildBetterStackInitScript(), buildHostnameEnvironmentExpression(), PRODUCTION_ANALYTICS_HOSTNAMES, serializeForInlineScript()

### Community 86 - "Stage Console Transcript"
Cohesion: 0.27
Nodes (10): resolveAgentName(), StageConsolePanel(), runNextBeat(), StageConsolePanelProps, TranscriptEntry, nextFixtureBeat(), RehearsalBeat, STAGE_FIXTURE_AGENTS (+2 more)

### Community 87 - "Interchange Matrix Definitions"
Cohesion: 0.19
Nodes (11): dynamic, GET(), getInterchangeMatrix(), InterchangeMatrixDocument, InterchangeSupport, InterchangeVariant, V1_INTERCHANGE_MATRIX, V1_INTERCHANGE_POLICY (+3 more)

### Community 88 - "generate.ts"
Cohesion: 0.10
Nodes (21): buildSceneMessages(), BuildScenePromptInput, DEFAULT_AI_GATEWAY_BASE_URL, DEFAULT_AI_MODEL, DEFAULT_MAX_CONTENT_CHARS_FOR_PROMPT, DEFAULT_MAX_OUTPUT_TOKENS, GatewayChatResponse, GenerateTextOptions (+13 more)

### Community 89 - "Postgres Container Config"
Cohesion: 0.18
Nodes (11): password, username, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, credentials, env, image (+3 more)

### Community 90 - "Codex Budget Calculation"
Cohesion: 0.25
Nodes (13): ArchitectRailProps, BudgetBreakdownItem, buildMentionItems(), buildProgressionItems(), buildRelationItems(), buildSeedItems(), CodexBudgetData, CodexEntryDetail (+5 more)

### Community 91 - "SonarQube Quality Analysis"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, packages (+1 more)

### Community 92 - "Dependency Overrides"
Cohesion: 0.20
Nodes (10): overrides, brace-expansion, hono, @hono/node-server, lodash, minimatch, sharp, source-map-js (+2 more)

### Community 93 - "Playwright E2E Tests"
Cohesion: 0.44
Nodes (5): @playwright/test, advanceOnboardingToBookStep(), authenticateAndSeedSample(), authenticateAsNewUser(), launchUser()

### Community 95 - "WritingWorkspace.tsx"
Cohesion: 0.14
Nodes (16): ArchitectRail(), progressionSummary(), LoadState, ProgressionCard, ProgressionTimelineDrawer(), ProgressionTimelineDrawerProps, ArchitectView, InsertRequest (+8 more)

### Community 96 - "BYOK Credentials UI"
Cohesion: 0.33
Nodes (6): ByokCredentialsPanel(), onSubmit(), hintDisplay(), PROVIDERS, CredentialDto, mockCredentials

### Community 97 - "Context Inspector UI"
Cohesion: 0.29
Nodes (5): ContextInspectorDrawerProps, SOURCES, mockFetch(), props, response()

### Community 98 - "Context Request Validation"
Cohesion: 0.26
Nodes (9): dynamic, POST(), ContextAssemblyOptions, isOptionalCount(), isOptionalString(), isPlainObject(), parseAssembleContextBody(), ValidationResult (+1 more)

### Community 99 - "entitlements.ts"
Cohesion: 0.17
Nodes (18): DbOrm, ensureCodexEntryQuota(), ensureNovelQuota(), getEntitlements(), getPlanTierForUser(), DEFAULT_PLAN_TIER, isPlanTier(), PLAN_PRICING (+10 more)

### Community 100 - "trope-premise.test.ts"
Cohesion: 0.16
Nodes (18): dynamic, limiters, POST(), createToolAiLimiters(), comboTropes(), parseGenre(), parsePremiseInput(), PREMISE_BODY_MAX_LENGTH (+10 more)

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
Cohesion: 0.19
Nodes (8): TRANSITION_DEFAULT_TARGET_WORDS, { assemble, getScene, getUser }, describeTool, transitionTool, craftEntitlementsMock(), craftSceneRow(), primeCraftRoute(), resetCraftRoute()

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

### Community 129 - "craft-panel-dom.test.tsx"
Cohesion: 0.13
Nodes (16): dynamic, GET(), COPIED_FEEDBACK_MS, listCraftTools(), toCraftToolDto(), dto(), builtIn(), DESCRIBE (+8 more)

### Community 130 - "prompts/types.ts"
Cohesion: 0.13
Nodes (18): GenerationMode, PromptComponentContract, PortablePromptComponent, API Routes, Modules, Prompts & Portable Component Contracts (`src/lib/prompts`), Purpose, Verification (+10 more)

### Community 131 - "PricingTable.tsx"
Cohesion: 0.19
Nodes (15): limitsFootnote(), manageBilling(), ManagePlanButton(), periodDisplay(), postJson(), priceDisplay(), PricingTable(), PricingTableProps (+7 more)

### Community 132 - "ai-credentials-api.test.ts"
Cohesion: 0.29
Nodes (13): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), PUT(), getAuthenticatedUser() (+5 more)

### Community 133 - "draft.ts"
Cohesion: 0.27
Nodes (11): toEpochMs(), toIsoString(), clearDraft(), draftKey(), isDraftRecoverable(), isDraftStorageAvailable(), loadDraft(), saveDraft() (+3 more)

### Community 134 - "writing-ui.test.ts"
Cohesion: 0.19
Nodes (9): MentionGroup, MentionsPanel(), MentionsPanelProps, MentionDetectionResult, mockGetNovelOutline, mockGetUser, mockNotFound, mockRedirect (+1 more)

### Community 135 - "@testing-library/react"
Cohesion: 0.18
Nodes (8): @testing-library/react, defaultHandler(), fake, Handler, jsonResponse(), Range, scene, setup()

### Community 136 - "CodexEditor.tsx"
Cohesion: 0.18
Nodes (10): CODEX_TYPES, handleSave(), CodexEditorProps, CustomFieldRow, fieldRowValue(), parseFieldValue(), SceneOption, TRACKING_MODES (+2 more)

### Community 137 - "TurnstileWidget.tsx"
Cohesion: 0.27
Nodes (9): ensureTurnstileLoaded(), resolveWidgetTheme(), TurnstileApi, TurnstileRenderOptions, TurnstileWidget(), TurnstileWidgetHandle, TurnstileWidgetProps, Window (+1 more)

### Community 138 - "Outliner"
Cohesion: 0.29
Nodes (8): Outliner(), clearDrag(), commitRenaming(), finishDrop(), parseDrag(), renderNodeActions(), renderRenameInput(), startRenaming()

### Community 139 - "useCraftRun.ts"
Cohesion: 0.33
Nodes (8): CraftPanelProps, EditorSelection, CraftApiSuccess, CraftRunRequest, CraftRunResult, CraftRunState, useCraftRun(), ContractOutput

### Community 140 - "callback/route.ts"
Cohesion: 0.47
Nodes (5): ALLOWED_OTP_TYPES, dynamic, GET(), hasControlCharacters(), resolveSafeRedirectUrl()

### Community 141 - "Craft Studio (`src/lib/craft`)"
Cohesion: 0.33
Nodes (5): API Routes, Craft Studio (`src/lib/craft`), Public Contracts & Invariants, Purpose, Verification

### Community 142 - "Writing & Outline Structure (`src/lib/writing`)"
Cohesion: 0.33
Nodes (5): API Routes, Public Contracts & Invariants, Purpose, Verification, Writing & Outline Structure (`src/lib/writing`)

### Community 143 - "Manuscript Export (`src/lib/export`)"
Cohesion: 0.40
Nodes (4): API Route, Manuscript Export (`src/lib/export`), Purpose, Verification

### Community 144 - "Manuscript Import (`src/lib/import`)"
Cohesion: 0.40
Nodes (4): API Route, Manuscript Import (`src/lib/import`), Purpose, Verification

## Knowledge Gaps
- **11 isolated node(s):** `PATH`, `PATH`, `Codex Engines`, `Code Review Graph Instructions`, `AI Capabilities` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1049 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vite-plus` connect `vite-plus` to `AI Provider Configuration`, `AI Output Constraints`, `craft-panel-dom.test.tsx`, `Stripe Subscription Integration`, `ai-credentials-api.test.ts`, `Prompt Generation Engine`, `Craft Tool UI`, `CodexEditor`, `AI Assistant Drawer`, `Character Backstory Input`, `Codex API Routes`, `Tool Landing Pages`, `PricingTable.tsx`, `AI Credential Management`, `Export and Component Routes`, `DOCX Export Service`, `Project Dependencies`, `Story Trope Catalog`, `createSupabaseServerClient`, `Library Creation UI`, `Test Database Setup`, `Prompt Variable Defaults`, `Waitlist Management`, `Codex Interchange Routes`, `prompts/index.ts`, `Lorebook Parsing Logic`, `Date and Revision Utilities`, `Codex Creation Modals`, `Context Assembly Engine`, `Character Card PNG Metadata`, `Rich Text Editor`, `SEO and Metadata`, `Prompt Result Actions`, `Context Inspection Formatting`, `novel-structure-lock.test.ts`, `draft.ts`, `writing-ui.test.ts`, `Manuscript Import Service`, `Outliner Drag-and-Drop`, `Credential Encryption`, `@testing-library/react`, `AI Drawer Tests`, `Prisma ORM Setup`, `Turnstile Bot Protection`, `Workspace Theme Settings`, `planning-grid.ts`, `Token Budget Visualization`, `pages.test.ts`, `interchange/service.ts`, `handlePromptApiError`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `Supabase Middleware Configuration`, `Auth and Signup`, `Import Structure Overrides`, `Relation Linker UI`, `AI Tool Routes`, `prisma.ts`, `tools.ts`, `codex-ui-dom.test.tsx`, `Relation Adjacency Engine`, `Cloudflare Worker Config`, `Prisma Request Scoping`, `Auth UI Components`, `Analytics and Layout`, `Interchange Matrix Definitions`, `generate.ts`, `ai-credentials-dns.test.ts`, `WritingWorkspace.tsx`, `BYOK Credentials UI`, `Context Inspector UI`, `Context Request Validation`, `entitlements.ts`, `trope-premise.test.ts`, `Craft Route Entitlements`?**
  _High betweenness centrality (0.354) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `Codex Engines` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AI Provider Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.059120555438670314 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Codex Creation Modals` to `craft-panel-dom.test.tsx`, `PricingTable.tsx`, `Character Backstory Input`, `Craft Tool UI`, `writing-ui.test.ts`, `CodexEditor.tsx`, `TurnstileWidget.tsx`, `AI Assistant Drawer`, `Tool Landing Pages`, `useCraftRun.ts`, `@testing-library/react`, `Project Dependencies`, `createSupabaseServerClient`, `Library Creation UI`, `Waitlist Management`, `Rich Text Editor`, `Prompt Result Actions`, `Outliner Drag-and-Drop`, `Runtime Dependencies`, `AI Drawer Tests`, `Turnstile Bot Protection`, `vite-plus`, `Workspace Theme Settings`, `Scene Draft Persistence`, `Token Budget Visualization`, `pages.test.ts`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `Import Structure Overrides`, `Relation Linker UI`, `codex-ui-dom.test.tsx`, `Auth UI Components`, `Stage Console Transcript`, `Codex Budget Calculation`, `WritingWorkspace.tsx`, `BYOK Credentials UI`, `Context Inspector UI`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `AI Output Constraints` be split into smaller, more focused modules?**
  _Cohesion score 0.08852459016393442 - nodes in this community are weakly interconnected._
- **Why does `createSupabaseServerClient()` connect `createSupabaseServerClient` to `Auth and Signup`, `Stripe Subscription Integration`, `Context Request Validation`, `PricingTable.tsx`, `ai-credentials-api.test.ts`, `Manuscript Import Service`, `CodexEditor`, `Codex API Routes`, `prisma.ts`, `callback/route.ts`, `Turnstile Bot Protection`, `DOCX Export Service`, `AI Capability Routes`, `Library Creation UI`, `Prompt Variable Defaults`, `Codex Interchange Routes`, `handlePromptApiError`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Export and Component Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.11436170212765957 - nodes in this community are weakly interconnected._