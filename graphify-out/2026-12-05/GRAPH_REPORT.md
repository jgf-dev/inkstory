# Graph Report - inkstory  (2026-12-05)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3334 nodes · 9123 edges · 129 communities (111 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.85)
- Token cost: 8,687 input · 1,521 output

## Graph Freshness
- Built from commit: `4206c538`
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
- Codex Editor Management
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
- Database Entity Routes
- Library Creation UI
- Tool Contract Definitions
- CI Workflow Configuration
- Prompt Variable Defaults
- Waitlist Management
- Codex Interchange Routes
- AI Scene Generation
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
- Outline and Locking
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
- Mention Detection UI
- Backstory Generation Logic
- Docker Image Mirroring
- Build and Deployment Scripts
- Workspace Theme Settings
- Scene Draft Persistence
- Outline Tree Management
- Token Budget Visualization
- Scene Editor Actions
- System Settings UI
- Card Interchange Service
- Lorebook Export Logic
- New Relic Monitoring
- API Client Utilities
- Dependabot Lockfile Automation
- Codex Editor Sections
- Manuscript Import UI
- Supabase Middleware Configuration
- TypeScript Configuration
- Auth and Signup
- Import Structure Overrides
- Character Card Serialization
- Relation Linker UI
- Manuscript Structure Parsing
- AI Tool Routes
- Workspace View Switcher
- AI Rate Limiting
- Docker Test Environment
- Auth and Health Sync
- Name Generator Content
- Character Card Decoding
- Relation Adjacency Engine
- Trope Premise Generation
- Cloudflare Worker Config
- Prisma Request Scoping
- Workspace Node Operations
- HTML to Block Conversion
- Auth UI Components
- Analytics and Layout
- Stage Console Transcript
- Interchange Matrix Definitions
- Backstory Validation Tests
- Postgres Container Config
- Codex Budget Calculation
- SonarQube Quality Analysis
- Dependency Overrides
- Playwright E2E Tests
- DNS Host Resolution
- Progression Timeline UI
- BYOK Credentials UI
- Context Inspector UI
- Context Request Validation
- Trope Premise Service
- Trope Premise Testing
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

## God Nodes (most connected - your core abstractions)
1. `vite-plus` - 135 edges
2. `createSupabaseServerClient()` - 106 edges
3. `react` - 80 edges
4. `CodexError` - 69 edges
5. `handleCodexApiError()` - 64 edges
6. `PromptError` - 42 edges
7. `db` - 39 edges
8. `WritingWorkspace()` - 34 edges
9. `temporal-polyfill` - 34 edges
10. `CodexEditor()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `post()` --calls--> `POST()`  [EXTRACTED]
  tests/trope-premise.test.ts → src/app/api/tools/trope-premise/route.ts
- `renderPage()` --calls--> `CharacterNameGeneratorPage()`  [EXTRACTED]
  tests/character-name-generator-page.test.tsx → src/app/tools/character-name-generator/page.tsx
- `main()` --calls--> `ensureSystemDefaultPrompts()`  [EXTRACTED]
  prisma/seed.ts → src/lib/prompts/service.ts
- `setup()` --indirect_call--> `Outliner()`  [INFERRED]
  tests/writing-ui-dom.test.tsx → src/app/dashboard/novels/[id]/_components/Outliner.tsx
- `setup()` --indirect_call--> `AiAssistantDrawer()`  [INFERRED]
  tests/ai-assistant-drawer-dom.test.tsx → src/app/dashboard/novels/[id]/_components/AiAssistantDrawer.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **AI Generation Flow** — src_lib_ai_execute, src_lib_ai_generate, src_lib_ai_providers, src_lib_ai_credentials, src_lib_ai_capabilities [EXTRACTED 1.00]
- **Codex Context Assembly Flow** — src_lib_codex_service, src_lib_codex_context_assembler, src_lib_codex_relation_engine, src_lib_codex_progression_engine [EXTRACTED 1.00]
- **Context Assembly Pipeline** — src_lib_codex_service, src_lib_codex_engines, src_lib_billing_entitlements, src_lib_prompts_service [INFERRED 0.80]
- **Manuscript Lifecycle** — src_lib_import_service, src_lib_writing_service, src_lib_export_service, src_lib_writing_novel_lock [INFERRED 0.85]
- **AI Generation Subsystem** — src_lib_ai_execute, src_lib_codex_context_assembler, src_lib_billing_entitlements [INFERRED 0.90]

## Communities (129 total, 18 thin omitted)

### Community 0 - "AI Provider Configuration"
Cohesion: 0.05
Nodes (77): DEFAULT_AI_MODEL, isAiConfigured(), applyOpenRouterAdvanced(), assertAdvancedControlsMappable(), ANTHROPIC_DEFAULT_BASE_URL, ANTHROPIC_DEFAULT_MAX_TOKENS, ANTHROPIC_DEFAULT_VERSION, AnthropicContentBlock (+69 more)

### Community 1 - "AI Output Constraints"
Cohesion: 0.05
Nodes (85): AiError, DEFAULT_MAX_OUTPUT_TOKENS, MAX_OUTPUT_TOKENS, CraftResult, DIAGNOSIS_WORD_ALLOWANCE, findMarkers(), malformed(), markerPattern() (+77 more)

### Community 2 - "Export and Component Routes"
Cohesion: 0.06
Nodes (73): Ctx, dynamic, filenameStem(), GET(), Ctx, DELETE(), dynamic, PATCH() (+65 more)

### Community 3 - "Stripe Subscription Integration"
Cohesion: 0.05
Nodes (62): stripe@^23.1.0, stripe, ACTIVE_SUBSCRIPTION_STATUSES, dynamic, POST(), priceIdFor(), dynamic, POST() (+54 more)

### Community 4 - "Character Backstory Input"
Cohesion: 0.07
Nodes (64): CONCRETE_GENDERS, ParsedBackstoryInput, FRAGMENTS, GenreFragments, pick(), templateBackstory(), BackstoryInput, BackstorySource (+56 more)

### Community 5 - "Prompt Generation Engine"
Cohesion: 0.06
Nodes (63): PROMPT_CATALOG, assemblePrompt(), add(), capitalize(), drawDistinct(), findFragment(), fitsList(), fragmentWeight() (+55 more)

### Community 6 - "Craft Tool UI"
Cohesion: 0.06
Nodes (61): clearCopiedTimer(), COPIED_FEEDBACK_MS, CraftApplyResult, CraftInputField(), CraftPanel(), copy(), startRun(), CraftPanelProps (+53 more)

### Community 7 - "Codex Editor Management"
Cohesion: 0.08
Nodes (64): CODEX_TYPES, CodexEditor(), deleteProgressionGuard(), handleAddAlias(), handleAddTag(), handleDelete(), handleDeleteAlias(), handleDeleteTag() (+56 more)

### Community 8 - "AI Assistant Drawer"
Cohesion: 0.08
Nodes (54): AiAssistantDrawerProps, GenerateOutcome, GenerateSuccess, MODE_LABELS, PreviewResult, PromptPreview, AppliedGenerationMetadata, buildAppliedMetadata() (+46 more)

### Community 9 - "Database Schema Indexes"
Cohesion: 0.06
Nodes (60): acts_novel_id_deleted_at_idx, acts_novel_id_position_idx, chapters_act_id_deleted_at_idx, chapters_act_id_position_idx, codex_aliases_entry_id_deleted_at_idx, codex_aliases_name_idx, codex_entries_novel_id_deleted_at_idx, codex_entries_owner_id_deleted_at_idx (+52 more)

### Community 10 - "Codex API Routes"
Cohesion: 0.09
Nodes (49): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), POST(), dynamic (+41 more)

### Community 11 - "Tool Landing Pages"
Cohesion: 0.09
Nodes (48): Faq, faqJsonLd(), FaqSection(), MoreToolsSection(), Option, renderOptions(), SelectField(), SubmitRow() (+40 more)

### Community 12 - "Test Database Setup"
Cohesion: 0.07
Nodes (44): dotenv@^18.0.10, databaseUrl, dotenv, DOCKER_BINARIES, ensureTestDatabase(), fail(), isExecutable(), isTestDatabaseReachable() (+36 more)

### Community 13 - "AI Credential Management"
Cohesion: 0.11
Nodes (49): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), PUT(), getAuthenticatedUser() (+41 more)

### Community 14 - "Story Trope Catalog"
Cohesion: 0.09
Nodes (44): get(), splitLockIds(), allParams(), firstParam(), TROPE_CATALOG, areExcluded(), buildExclusionIndex(), clampCount() (+36 more)

### Community 15 - "DOCX Export Service"
Cohesion: 0.09
Nodes (40): docx@9.11.0, docx, dynamic, GET(), paragraphs(), QUOTE_STYLE, renderDocx(), RenderOptions (+32 more)

### Community 16 - "Project Dependencies"
Cohesion: 0.05
Nodes (49): devDependencies, autoprefixer@10.6.1, cf@^1.0.0-rc.1, dotenv-cli@11.0.0, happy-dom@^21.0.4, @playwright/test@^1.64.1, postcss@^8.5.32, prisma@8.0.0-rc.34 (+41 more)

### Community 17 - "AI Capability Routes"
Cohesion: 0.11
Nodes (41): dynamic, GET(), dynamic, POST(), dynamic, POST(), badRequest(), dynamic (+33 more)

### Community 18 - "Database Entity Routes"
Cohesion: 0.08
Nodes (38): DELETE(), dynamic, dynamic, POST(), dynamic, POST(), dynamic, POST() (+30 more)

### Community 19 - "Library Creation UI"
Cohesion: 0.08
Nodes (36): LibraryCreator(), LibraryCreatorProps, NovelModal(), handleSubmit(), NovelModalProps, SeriesModal(), handleSubmit(), SeriesModalProps (+28 more)

### Community 20 - "Tool Contract Definitions"
Cohesion: 0.08
Nodes (45): defineTool(), assertContextSlicesAllowed(), assertContractWithinLimits(), assertOnlyKeys(), BASE_INPUT_FIELDS, bindCraftInputValue(), BooleanContractInput, CONTEXT_SLICES (+37 more)

### Community 21 - "CI Workflow Configuration"
Cohesion: 0.05
Nodes (47): runs-on, steps, concurrency, cancel-in-progress, group, password, username, permissions (+39 more)

### Community 22 - "Prompt Variable Defaults"
Cohesion: 0.09
Nodes (35): dynamic, POST(), dynamic, POST(), emptyBindings(), PROMPT_VARIABLE_TOKENS, ContractAttribution, ContractOutput (+27 more)

### Community 23 - "Waitlist Management"
Cohesion: 0.09
Nodes (32): dynamic, errorResponse(), POST(), ReadBodyResult, readBoundedText(), tooLarge(), metadata, WaitlistPage() (+24 more)

### Community 24 - "Codex Interchange Routes"
Cohesion: 0.13
Nodes (27): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+19 more)

### Community 25 - "AI Scene Generation"
Cohesion: 0.11
Nodes (35): buildSceneMessages(), BuildScenePromptInput, DEFAULT_AI_GATEWAY_BASE_URL, DEFAULT_MAX_CONTENT_CHARS_FOR_PROMPT, GatewayChatResponse, GenerateTextOptions, GENERATION_MODES, GenerationMode (+27 more)

### Community 26 - "Lorebook Parsing Logic"
Cohesion: 0.09
Nodes (36): ContextCandidateEntry, DEFAULT_ENTRY, detectLorebookFeatures(), isDisabled(), isPositiveNumber(), looksLikeCharacterBook(), NormalizedKeys, normalizePrimaryKeys() (+28 more)

### Community 27 - "Date and Revision Utilities"
Cohesion: 0.13
Nodes (29): temporal-polyfill, dynamic, GET(), POST(), toEpochMs(), toIsoString(), asContentDoc(), asContentFormat() (+21 more)

### Community 28 - "Codex Creation Modals"
Cohesion: 0.08
Nodes (26): CodexChipRemoveButtonProps, CODEX_TYPES, CodexCreateModal(), CodexCreateModalProps, COLOR_PRESETS, ColorPresetPicker(), ModalFooter(), ModalHeader() (+18 more)

### Community 29 - "Database Contract Types"
Cohesion: 0.05
Nodes (37): AggregateTypes, CodecTypes, ColumnTypeOverrides, ContractBase, DefaultLiteralValue, ExecutionHash, FieldInputTypes, FieldOutputTypes (+29 more)

### Community 30 - "Context Assembly Engine"
Cohesion: 0.09
Nodes (22): assembleContext(), collectSeeds(), compareEntries(), ContextAssemblyData, ContextAssemblyError, ContextAssemblyRequest, ContextProgression, DEFAULT_MAX_CONTEXT_ENTRIES (+14 more)

### Community 31 - "Character Card PNG Metadata"
Cohesion: 0.13
Nodes (31): exportCharacterCard(), bytesToBase64(), CARD_KEYWORDS, crc32(), embedCardText(), extractCardText(), getCrcTable(), latin1() (+23 more)

### Community 32 - "Rich Text Editor"
Cohesion: 0.13
Nodes (29): @tiptap/core, createEditorHandle(), matches(), rangeText(), RichTextEditor(), RichTextEditorHandle, RichTextEditorProps, selectionOf() (+21 more)

### Community 33 - "SEO and Metadata"
Cohesion: 0.11
Nodes (24): metadata, metadata, robots(), metadata, sitemap(), absoluteUrl(), buildRobots(), buildSitemap() (+16 more)

### Community 34 - "Prompt Result Actions"
Cohesion: 0.10
Nodes (28): COPY_BUTTON_CLASS, ResultActions(), ResultActionsProps, COPIED_FEEDBACK_MS, CopyFeedback, useCopyFeedback(), PromptPartItem, PromptResultsProps (+20 more)

### Community 35 - "Context Inspection Formatting"
Cohesion: 0.18
Nodes (19): AssembledContext, AssembledContextEntry, ContextEntrySource, ContextInspection, inspectAssembledContext(), escapeXml(), estimateFormattedContextTokens(), estimateFormattedEntryTokens() (+11 more)

### Community 36 - "Outline and Locking"
Cohesion: 0.11
Nodes (24): DELETE(), dynamic, isOutlineKind(), OUTLINE_KINDS, PATCH(), POST(), dynamic, GET() (+16 more)

### Community 37 - "GitHub Issue Automation"
Cohesion: 0.07
Nodes (29): OPENROUTER_API_KEY, types, jobs, opencode, name, on, issue_comment, pull_request (+21 more)

### Community 38 - "Prisma Database Config"
Cohesion: 0.07
Nodes (29): default, description, options, required, type, concurrency, cancel-in-progress, group (+21 more)

### Community 39 - "Manuscript Import Service"
Cohesion: 0.18
Nodes (21): dynamic, field(), POST(), tooLarge(), readBodyWithLimit(), detectFormat(), docxToHtml(), parseManuscript() (+13 more)

### Community 40 - "Outliner Drag-and-Drop"
Cohesion: 0.10
Nodes (19): Outliner(), clearDrag(), commitRenaming(), finishDrop(), parseDrag(), renderNodeActions(), renderRenameInput(), startRenaming() (+11 more)

### Community 41 - "Credential Encryption"
Cohesion: 0.11
Nodes (20): ByokCryptoError, decryptSecret(), EncryptedPayload, encryptSecret(), keyHintFrom(), loadEncryptionKey(), TEST_KEY_B64, { first, where, getUser, getScene } (+12 more)

### Community 42 - "CodeQL Security Analysis"
Cohesion: 0.07
Nodes (29): version, version, version, version, version, version, version, version (+21 more)

### Community 43 - "Runtime Dependencies"
Cohesion: 0.07
Nodes (29): dependencies, @cloudflare/workers-response-store@^1.1.5, mammoth@1.13.0, node-html-parser@9.0.4, pg@8.23.1, react@^19.3.1, react-server-dom-webpack@^19.3.1, @supabase/supabase-js@^2.118.0 (+21 more)

### Community 44 - "AI Drawer Tests"
Cohesion: 0.08
Nodes (10): @testing-library/react, AiAssistantDrawer(), Reply, setup(), dry, minP, setup(), ENTRIES (+2 more)

### Community 45 - "Prisma ORM Setup"
Cohesion: 0.12
Nodes (22): @prisma/orm-postgres@8.0.0-rc.24, Contract, prisma/contract.prisma, contract, db, main(), @prisma/orm-postgres, DotenvConfig (+14 more)

### Community 46 - "Turnstile Bot Protection"
Cohesion: 0.15
Nodes (17): ensureTurnstileLoaded(), resolveWidgetTheme(), TurnstileApi, TurnstileRenderOptions, TurnstileWidget(), TurnstileWidgetHandle, TurnstileWidgetProps, Window (+9 more)

### Community 47 - "Mention Detection UI"
Cohesion: 0.12
Nodes (21): MentionGroup, MentionsPanel(), MentionsPanelProps, aliasText(), CandidateEntity, collectPhrases(), compareByPrecedence(), detectMentionsInText() (+13 more)

### Community 48 - "Backstory Generation Logic"
Cohesion: 0.12
Nodes (25): AiBackstoryOptions, AiBackstoryOutcome, BACKSTORY_JSON_SCHEMA, BACKSTORY_MAX_LENGTH, BACKSTORY_MAX_TOKENS, BACKSTORY_MIN_LENGTH, BACKSTORY_TIMEOUT_MS, buildBackstoryMessages() (+17 more)

### Community 49 - "Docker Image Mirroring"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, env, GHCR_TOKEN, SOURCE_IMAGE, TARGET_IMAGE, jobs (+17 more)

### Community 50 - "Build and Deployment Scripts"
Cohesion: 0.08
Nodes (26): scripts, build, cf-typegen, contract:emit, db:seed, db:sign, db:update, db:verify (+18 more)

### Community 51 - "Workspace Theme Settings"
Cohesion: 0.18
Nodes (19): themeIcon(), ThemeToggle(), toggle(), OPTIONS, ProseFontToggle(), select(), applyProseFont(), applyTheme() (+11 more)

### Community 52 - "Scene Draft Persistence"
Cohesion: 0.19
Nodes (23): SceneEditorProps, SceneSnapshot, draftKey(), isDraftRecoverable(), isDraftStorageAvailable(), loadDraft(), saveDraft(), SceneDraft (+15 more)

### Community 53 - "Outline Tree Management"
Cohesion: 0.13
Nodes (17): OutlinePatchInput, DragPayload, DropHint, OutlinerProps, Renaming, DropHint, PlanningGridProps, SceneDrag (+9 more)

### Community 54 - "Token Budget Visualization"
Cohesion: 0.15
Nodes (20): ArchitectRail(), ArchitectRailProps, progressionSummary(), BudgetBreakdownItem, lastVisibleSegment(), SEGMENT_BAR_CLASSES, SEGMENT_ORDER, TokenBudgetBar() (+12 more)

### Community 55 - "Scene Editor Actions"
Cohesion: 0.13
Nodes (21): SceneEditor(), applyCraft(), diffAgainstSaved(), discardDraft(), flushSave(), handleKeyDown(), handleRestoreRevision(), isSnapshotDirty() (+13 more)

### Community 56 - "System Settings UI"
Cohesion: 0.11
Nodes (17): react-dom@^19.3.1, react, react-dom, PromptSummary, SystemPromptsPanel(), SettingsPage(), mockGetUser, mockRedirect (+9 more)

### Community 57 - "Card Interchange Service"
Cohesion: 0.11
Nodes (22): CardExportInput, CardExportResult, CardImportResult, CardUpload, DetectedCard, LorebookExportResult, LorebookImportResult, CARD_MAPPING_VERSION (+14 more)

### Community 58 - "Lorebook Export Logic"
Cohesion: 0.16
Nodes (21): serializeLorebook(), applyActivationOverrides(), buildLorebookExportSources(), CODEX_TYPES, commitInterchangeBatch(), exportFilename(), exportLorebook(), findImportedGroupEntryIds() (+13 more)

### Community 59 - "New Relic Monitoring"
Cohesion: 0.09
Nodes (21): env, GHA_RUN_ID, GHA_RUN_NAME, GHA_TOKEN, NEW_RELIC_LICENSE_KEY, jobs, new-relic-exporter, name (+13 more)

### Community 60 - "API Client Utilities"
Cohesion: 0.16
Nodes (14): apiDelete(), apiGet(), apiPost(), apiPostForm(), ApiRequestError, request(), CraftToolsState, useCraftTools() (+6 more)

### Community 61 - "Dependabot Lockfile Automation"
Cohesion: 0.10
Nodes (20): jobs, update-lockfile, name, on, pull_request, workflow_dispatch, permissions, contents (+12 more)

### Community 62 - "Codex Editor Sections"
Cohesion: 0.17
Nodes (19): CodexChipRemoveButton(), CodexAliasesSection(), CodexAliasesSectionProps, CodexAliasItem(), CodexAliasItemProps, CodexProgressionCard(), CodexProgressionCardProps, CodexProgressionsSection() (+11 more)

### Community 63 - "Manuscript Import UI"
Cohesion: 0.15
Nodes (15): errorMessage(), IMPORT_ACCEPT, ImportManuscriptDialog(), buildForm(), handleApplyStructure(), handleConfirm(), handlePreview(), nextNumber() (+7 more)

### Community 64 - "Supabase Middleware Configuration"
Cohesion: 0.13
Nodes (12): cloudflare.config.ts, @supabase/ssr@0.12.7, @supabase/ssr, CookieToSet, updateSession(), Database, config, proxy() (+4 more)

### Community 65 - "TypeScript Configuration"
Cohesion: 0.10
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 66 - "Auth and Signup"
Cohesion: 0.19
Nodes (16): dynamic, parseAuthPayload(), POST(), dynamic, parseAuthPayload(), POST(), DEFAULT_TURNSTILE_SITE_KEY, getClientIp() (+8 more)

### Community 67 - "Import Structure Overrides"
Cohesion: 0.16
Nodes (14): blankTitle(), hasBlankTitle(), ImportManuscriptDialogProps, ImportManuscriptResult, plural(), applyStructureOverride(), ImportSceneOverride, ImportStructureOverride (+6 more)

### Community 68 - "Character Card Serialization"
Cohesion: 0.19
Nodes (19): characterBookEntrySourceKey(), cloneObject(), detectCardVersion(), JSON_LIMITS, overlayCharacterBook(), overlayCharacterBookEntry(), parseCharacterCard(), serializeCharacterCard() (+11 more)

### Community 69 - "Relation Linker UI"
Cohesion: 0.20
Nodes (14): RelationLinkerModal(), handleSubmit(), onTargetKeyDown(), pick(), RelationLinkerModalProps, getPredicate(), RELATION_PREDICATES, RelationPredicate (+6 more)

### Community 70 - "Manuscript Structure Parsing"
Cohesion: 0.20
Nodes (16): DOCX_STYLE_MAP, buildManuscript(), ensureAct(), ensureChapter(), ensureScene(), startScene(), countWords(), inferLevels() (+8 more)

### Community 71 - "AI Tool Routes"
Cohesion: 0.22
Nodes (15): dynamic, limiters, POST(), dynamic, limiters, POST(), getCharacterBackstory(), fallback() (+7 more)

### Community 72 - "Workspace View Switcher"
Cohesion: 0.14
Nodes (15): MODES, ModeSwitcher(), ModeSwitcherProps, SaveStatus, SAVE_LABELS, SaveStateLabel, StatusPill(), StatusPillProps (+7 more)

### Community 73 - "AI Rate Limiting"
Cohesion: 0.17
Nodes (13): BackstoryDeps, BackstoryFallbackReason, BackstoryResult, Counter, createRateLimiter(), createToolAiLimiters(), evict(), GLOBAL_RATE_LIMIT_KEY (+5 more)

### Community 74 - "Docker Test Environment"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, start_period, test, timeout (+8 more)

### Community 75 - "Auth and Health Sync"
Cohesion: 0.20
Nodes (11): @supabase/supabase-js, vite-plus, dynamic, GET(), dynamic, NovelWorkspacePage(), db, avatarUrlFromUser() (+3 more)

### Community 76 - "Name Generator Content"
Cohesion: 0.24
Nodes (13): FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE, BackstoryContext, GENDER_OPTIONS (+5 more)

### Community 77 - "Character Card Decoding"
Cohesion: 0.24
Nodes (15): decodePngBase64(), importCharacterCard(), previewCharacterCard(), toCardInput(), characterBookToWorldInfo(), parseCardYaml(), parseEmbeddedBook(), readCardRoot() (+7 more)

### Community 78 - "Relation Adjacency Engine"
Cohesion: 0.16
Nodes (8): AdjacencyHop, ExpandedEntry, ExpandFromSeedInput, ExpandFromSeedResult, RelationEngine, dfs(), RelationTraversalDirection, SkippedCycleEdge

### Community 79 - "Trope Premise Generation"
Cohesion: 0.17
Nodes (14): ChatMessage, OpenRouterOutcome, buildPremiseMessages(), COPY_RULE_VIOLATIONS, hasWrittenDate(), MONTHS, parsePremiseContent(), PREMISE_JSON_SCHEMA (+6 more)

### Community 80 - "Cloudflare Worker Config"
Cohesion: 0.22
Nodes (9): PRODUCTION_LOG_DESTINATIONS, PRODUCTION_TRACE_DESTINATIONS, resolveObservabilityConfig(), responseStoreServiceBinding, @vinext/cloudflare@^1.3.3, @cloudflare/vite-plugin@^2.0.0-rc.1, @cloudflare/vite-plugin, @vinext/cloudflare (+1 more)

### Community 81 - "Prisma Request Scoping"
Cohesion: 0.15
Nodes (8): vinext@^1.4.4, vinext, BoundTransaction, FakeClient, globalForPrisma, loadPrismaModule(), { postgres }, TransactionOutcome

### Community 82 - "Workspace Node Operations"
Cohesion: 0.31
Nodes (11): apiPatch(), WritingWorkspace(), createNode(), deleteNode(), moveNode(), renameNode(), renderCenter(), renderOutlineRail() (+3 more)

### Community 83 - "HTML to Block Conversion"
Cohesion: 0.29
Nodes (12): collapse(), elementText(), walk(), htmlToBlocks(), push(), visit(), isElement(), isItalicOnly() (+4 more)

### Community 84 - "Auth UI Components"
Cohesion: 0.20
Nodes (8): LogoutButton(), handleLogout(), createSupabaseBrowserClient(), mockPush, mockRefresh, mockRouter, mockSignOut, renderAndCapture()

### Community 85 - "Analytics and Layout"
Cohesion: 0.27
Nodes (7): metadata, RootLayout(), BetterStackConfig, buildBetterStackInitScript(), buildHostnameEnvironmentExpression(), PRODUCTION_ANALYTICS_HOSTNAMES, serializeForInlineScript()

### Community 86 - "Stage Console Transcript"
Cohesion: 0.27
Nodes (10): resolveAgentName(), StageConsolePanel(), runNextBeat(), StageConsolePanelProps, TranscriptEntry, nextFixtureBeat(), RehearsalBeat, STAGE_FIXTURE_AGENTS (+2 more)

### Community 87 - "Interchange Matrix Definitions"
Cohesion: 0.20
Nodes (9): InterchangeMatrixDocument, InterchangeSupport, InterchangeVariant, V1_INTERCHANGE_MATRIX, V1_INTERCHANGE_POLICY, VARIANT_DEFINITIONS, INTERCHANGE_ENVELOPE_KEY, cardJson (+1 more)

### Community 88 - "Backstory Validation Tests"
Cohesion: 0.23
Nodes (11): asTrimmedString(), BACKSTORY_BODY_MAX_LENGTH, BACKSTORY_NAME_MAX_LENGTH, isPlausibleName(), parseBackstoryInput(), createBackstoryLimiters(), completion(), deps() (+3 more)

### Community 89 - "Postgres Container Config"
Cohesion: 0.18
Nodes (11): password, username, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, credentials, env, image (+3 more)

### Community 90 - "Codex Budget Calculation"
Cohesion: 0.35
Nodes (10): buildMentionItems(), buildProgressionItems(), buildRelationItems(), buildSeedItems(), CodexEntryDetail, CodexEntrySummary, deriveBudgetBreakdown(), sumTokens() (+2 more)

### Community 91 - "SonarQube Quality Analysis"
Cohesion: 0.20
Nodes (9): concurrency, cancel-in-progress, group, jobs, name, permissions, contents, packages (+1 more)

### Community 92 - "Dependency Overrides"
Cohesion: 0.20
Nodes (10): overrides, brace-expansion, hono, @hono/node-server, lodash, minimatch, sharp, source-map-js (+2 more)

### Community 93 - "Playwright E2E Tests"
Cohesion: 0.44
Nodes (5): @playwright/test, advanceOnboardingToBookStep(), authenticateAndSeedSample(), authenticateAsNewUser(), launchUser()

### Community 94 - "DNS Host Resolution"
Cohesion: 0.22
Nodes (6): defaultHostResolver(), HostResolver, isNoRecordError(), NO_RECORD_CODES, resolve4, resolve6

### Community 95 - "Progression Timeline UI"
Cohesion: 0.31
Nodes (6): LoadState, ProgressionCard, ProgressionTimelineDrawer(), ProgressionTimelineDrawerProps, flattenScenesInReadingOrder(), SceneCoordinate

### Community 96 - "BYOK Credentials UI"
Cohesion: 0.29
Nodes (7): ByokCredentialsPanel(), onSubmit(), hintDisplay(), PROVIDERS, AiProviderName, CredentialDto, mockCredentials

### Community 97 - "Context Inspector UI"
Cohesion: 0.28
Nodes (6): ContextInspectorDrawer(), ContextInspectorDrawerProps, SOURCES, mockFetch(), props, response()

### Community 98 - "Context Request Validation"
Cohesion: 0.33
Nodes (7): ContextAssemblyOptions, isOptionalCount(), isOptionalString(), isPlainObject(), parseAssembleContextBody(), ValidationResult, AssembleSceneContextInput

### Community 99 - "Trope Premise Service"
Cohesion: 0.28
Nodes (7): AiFailureReason, ToolAiLimiters, comboTropes(), getTropePremise(), PremiseDeps, PremiseFallbackReason, PremiseResult

### Community 100 - "Trope Premise Testing"
Cohesion: 0.28
Nodes (8): PREMISE_BODY_MAX_LENGTH, COMBO, completion(), deps(), INPUT, mockFetch(), post(), TROPE_IDS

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

## Knowledge Gaps
- **11 isolated node(s):** `PATH`, `PATH`, `Codex Engines`, `Code Review Graph Instructions`, `AI Capabilities` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1025 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vite-plus` connect `Auth and Health Sync` to `AI Provider Configuration`, `AI Output Constraints`, `Export and Component Routes`, `Stripe Subscription Integration`, `Character Backstory Input`, `Prompt Generation Engine`, `Craft Tool UI`, `Codex Editor Management`, `AI Assistant Drawer`, `Codex API Routes`, `Tool Landing Pages`, `Test Database Setup`, `AI Credential Management`, `Story Trope Catalog`, `DOCX Export Service`, `Project Dependencies`, `AI Capability Routes`, `Database Entity Routes`, `Library Creation UI`, `Tool Contract Definitions`, `Prompt Variable Defaults`, `Waitlist Management`, `Codex Interchange Routes`, `AI Scene Generation`, `Lorebook Parsing Logic`, `Date and Revision Utilities`, `Codex Creation Modals`, `Context Assembly Engine`, `Character Card PNG Metadata`, `Rich Text Editor`, `SEO and Metadata`, `Context Inspection Formatting`, `Outline and Locking`, `Manuscript Import Service`, `Outliner Drag-and-Drop`, `Credential Encryption`, `AI Drawer Tests`, `Prisma ORM Setup`, `Turnstile Bot Protection`, `Mention Detection UI`, `Workspace Theme Settings`, `Outline Tree Management`, `Token Budget Visualization`, `Scene Editor Actions`, `System Settings UI`, `Lorebook Export Logic`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `Supabase Middleware Configuration`, `Auth and Signup`, `Import Structure Overrides`, `Relation Linker UI`, `Name Generator Content`, `Character Card Decoding`, `Relation Adjacency Engine`, `Cloudflare Worker Config`, `Prisma Request Scoping`, `Auth UI Components`, `Analytics and Layout`, `Interchange Matrix Definitions`, `Backstory Validation Tests`, `DNS Host Resolution`, `Progression Timeline UI`, `BYOK Credentials UI`, `Context Inspector UI`, `Context Request Validation`, `Trope Premise Testing`, `Craft Route Entitlements`?**
  _High betweenness centrality (0.389) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `Codex Engines` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AI Provider Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.053009883198562445 - nodes in this community are weakly interconnected._
- **Why does `react` connect `System Settings UI` to `Stripe Subscription Integration`, `Craft Tool UI`, `Codex Editor Management`, `AI Assistant Drawer`, `Codex API Routes`, `Tool Landing Pages`, `Project Dependencies`, `Library Creation UI`, `Waitlist Management`, `Codex Creation Modals`, `Rich Text Editor`, `Prompt Result Actions`, `Outliner Drag-and-Drop`, `Runtime Dependencies`, `AI Drawer Tests`, `Turnstile Bot Protection`, `Mention Detection UI`, `Workspace Theme Settings`, `Scene Draft Persistence`, `Outline Tree Management`, `Token Budget Visualization`, `Scene Editor Actions`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `Import Structure Overrides`, `Relation Linker UI`, `Workspace View Switcher`, `Name Generator Content`, `Auth UI Components`, `Stage Console Transcript`, `Codex Budget Calculation`, `Progression Timeline UI`, `BYOK Credentials UI`, `Context Inspector UI`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `AI Output Constraints` be split into smaller, more focused modules?**
  _Cohesion score 0.049850634802091114 - nodes in this community are weakly interconnected._
- **Why does `temporal-polyfill` connect `Date and Revision Utilities` to `Export and Component Routes`, `Stripe Subscription Integration`, `Outline and Locking`, `Manuscript Import Service`, `Codex API Routes`, `Runtime Dependencies`, `Auth and Health Sync`, `AI Credential Management`, `Prisma ORM Setup`, `Character Card Decoding`, `Project Dependencies`, `AI Capability Routes`, `DOCX Export Service`, `Library Creation UI`, `Lorebook Export Logic`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Export and Component Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.06155950752393981 - nodes in this community are weakly interconnected._