# Graph Report - inkstory  (2026-12-17)

## Corpus Check
- 471 files · ~316,331 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: (none) 15, .ql 2, .example 1)

## Summary
- 3377 nodes · 9233 edges · 147 communities (128 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.89)
- Token cost: 1,131,535 input · 77,285 output

## Graph Freshness
- Built from commit: `b577377e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AI Provider Configuration
- AI Output Constraints
- Export and Component Routes
- webhook/route.ts
- Character Backstory Input
- Prompt Generation Engine
- Craft Tool UI
- CodexEditor
- resolve.ts
- Database Schema Indexes
- Codex API Routes
- Tool Landing Pages
- Test Database Setup
- credentials/service.ts
- Story Trope Catalog
- DOCX Export Service
- Project Dependencies
- execute.ts
- ByokCredentialsPanel.tsx
- Library Creation UI
- Tool Contract Definitions
- CI Workflow Configuration
- Prompt Variable Defaults
- Waitlist Management
- Codex Interchange Routes
- prompts/index.ts
- capabilities/index.ts
- Date and Revision Utilities
- Codex Creation Modals
- Database Contract Types
- Context Assembly Engine
- character-card.ts
- Rich Text Editor
- SEO and Metadata
- TropeResults.tsx
- Context Inspection Formatting
- novel-structure-lock.test.ts
- GitHub Issue Automation
- Prisma Database Config
- import/index.ts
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
- adult-writing-prompt-generator/page.tsx
- Token Budget Visualization
- checkout/route.ts
- pages.test.ts
- interchange/types.ts
- handlePromptApiError
- New Relic Monitoring
- API Client Utilities
- Dependabot Lockfile Automation
- Codex Editor Sections
- Manuscript Import UI
- proxy.ts
- TypeScript Configuration
- Auth and Signup
- name-generator/params.ts
- waitlist/route.ts
- Relation Linker UI
- character-backstory/input.ts
- trope-premise.test.ts
- ai/preview/route.ts
- trope-premise/input.ts
- Docker Test Environment
- interchange/service.ts
- tools.ts
- codex-ui-dom.test.tsx
- Relation Adjacency Engine
- trope-premise/openrouter.ts
- Cloudflare Worker Config
- Prisma Request Scoping
- credentials/index.ts
- import.test.ts
- Auth UI Components
- Analytics and Layout
- capabilities/route.ts
- Interchange Matrix Definitions
- generate.ts
- Postgres Container Config
- Codex Budget Calculation
- SonarQube Quality Analysis
- Dependency Overrides
- Playwright E2E Tests
- host-resolver.ts
- WritingWorkspace.tsx
- codex-ui.test.ts
- Context Inspector UI
- Context Request Validation
- plans.ts
- AiAssistantDrawer.tsx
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
- Prompts & Portable Component Contracts (`src/lib/prompts`)
- PricingTable.tsx
- ai-credentials-api.test.ts
- billing-api.test.ts
- parsePromptGeneratorParams
- guards.ts
- CodexEditor.tsx
- middleware.ts
- Billing, Plans & Entitlements (`src/lib/billing`)
- useCraftRun.ts
- dashboard/page.tsx
- craft-show-dont-tell.test.ts
- Writing & Outline Structure (`src/lib/writing`)
- Manuscript Export (`src/lib/export`)
- Manuscript Import (`src/lib/import`)
- supabase-clients.test.ts
- LogoutButton.tsx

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
- `setup()` --indirect_call--> `SceneEditor()`  [INFERRED]
  tests/scene-editor-craft-dom.test.tsx → src/app/dashboard/novels/[id]/_components/SceneEditor.tsx
- `Purpose` --references--> `executeChat()`  [INFERRED]
  src/lib/craft/README.md → src/lib/ai/execute.ts
- `renderEditor()` --indirect_call--> `CodexEditor()`  [INFERRED]
  tests/codex-ui-dom.test.tsx → src/app/dashboard/codex/_components/CodexEditor.tsx
- `Modules` --references--> `PromptError`  [INFERRED]
  src/lib/prompts/README.md → src/lib/prompts/errors.ts
- `Modules` --references--> `CraftToolDefinition`  [INFERRED]
  src/lib/craft/README.md → src/lib/craft/tools.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **AI Generation Flow** — src_lib_ai_execute, src_lib_ai_generate, src_lib_ai_providers, src_lib_ai_credentials, src_lib_ai_capabilities [EXTRACTED 1.00]
- **Codex Context Assembly Flow** — src_lib_codex_service, src_lib_codex_context_assembler, src_lib_codex_relation_engine, src_lib_codex_progression_engine [EXTRACTED 1.00]
- **Context Assembly Pipeline** — src_lib_codex_service, src_lib_codex_engines, src_lib_billing_entitlements, src_lib_prompts_service [INFERRED 0.80]
- **Manuscript Lifecycle** — src_lib_import_service, src_lib_writing_service, src_lib_export_service, src_lib_writing_novel_lock [INFERRED 0.85]
- **AI Generation Subsystem** — src_lib_ai_execute, src_lib_codex_context_assembler, src_lib_billing_entitlements [INFERRED 0.90]

## Communities (147 total, 19 thin omitted)

### Community 0 - "AI Provider Configuration"
Cohesion: 0.06
Nodes (72): applyOpenRouterAdvanced(), assertAdvancedControlsMappable(), ANTHROPIC_DEFAULT_BASE_URL, ANTHROPIC_DEFAULT_MAX_TOKENS, ANTHROPIC_DEFAULT_VERSION, AnthropicContentBlock, AnthropicMessagesResponse, AnthropicProviderOptions (+64 more)

### Community 1 - "AI Output Constraints"
Cohesion: 0.11
Nodes (43): MAX_OUTPUT_TOKENS, DIAGNOSIS_WORD_ALLOWANCE, applyCraftDefaults(), contractReadsSlice(), CRAFT_TOKENS_PER_WORD, filterBindingsBySlices(), maxTokensForTargetWords(), MIN_CRAFT_OUTPUT_TOKENS (+35 more)

### Community 2 - "Export and Component Routes"
Cohesion: 0.13
Nodes (38): normalizePromptContract(), readStoredContract(), PromptError, Public Contracts & Invariants, assertCanReadPrompt(), assertCanWritePrompt(), assertMode(), assertNovelOwned() (+30 more)

### Community 3 - "webhook/route.ts"
Cohesion: 0.17
Nodes (20): customerIdOf(), dynamic, epochSecondsToDateTime(), LAPSED_STATUSES, POST(), subscriptionToSnapshot(), PlanTier, Modules (+12 more)

### Community 4 - "Character Backstory Input"
Cohesion: 0.08
Nodes (45): fallback(), FRAGMENTS, GenreFragments, pick(), templateBackstory(), ANY_GENDER_WEIGHTS, buildFirstName(), buildLastName() (+37 more)

### Community 5 - "Prompt Generation Engine"
Cohesion: 0.08
Nodes (49): PROMPT_CATALOG, assemblePrompt(), add(), capitalize(), drawDistinct(), findFragment(), fitsList(), fragmentWeight() (+41 more)

### Community 6 - "Craft Tool UI"
Cohesion: 0.10
Nodes (40): clearCopiedTimer(), CraftApplyResult, CraftInputField(), CraftPanel(), copy(), startRun(), ADAPTIVE_TARGET_RULES, adaptiveTarget() (+32 more)

### Community 7 - "CodexEditor"
Cohesion: 0.19
Nodes (29): CodexEditor(), deleteProgressionGuard(), handleAddAlias(), handleAddTag(), handleDelete(), handleDeleteAlias(), handleDeleteTag(), fieldRowValue() (+21 more)

### Community 8 - "resolve.ts"
Cohesion: 0.14
Nodes (25): CatalogLoadOptions, OpenRouterCatalogLoader, control(), MIN_P_RANGE, minPStatic(), PROVIDER_LABELS, rejectsSamplingParams(), SAMPLING_RESTRICTED_MODELS (+17 more)

### Community 9 - "Database Schema Indexes"
Cohesion: 0.06
Nodes (60): acts_novel_id_deleted_at_idx, acts_novel_id_position_idx, chapters_act_id_deleted_at_idx, chapters_act_id_position_idx, codex_aliases_entry_id_deleted_at_idx, codex_aliases_name_idx, codex_entries_novel_id_deleted_at_idx, codex_entries_owner_id_deleted_at_idx (+52 more)

### Community 10 - "Codex API Routes"
Cohesion: 0.08
Nodes (76): DELETE(), dynamic, dynamic, POST(), DELETE(), dynamic, GET(), PATCH() (+68 more)

### Community 11 - "Tool Landing Pages"
Cohesion: 0.14
Nodes (32): Faq, faqJsonLd(), FaqSection(), MoreToolsSection(), Option, renderOptions(), SelectField(), SubmitRow() (+24 more)

### Community 12 - "Test Database Setup"
Cohesion: 0.07
Nodes (44): dotenv@^18.0.10, databaseUrl, dotenv, DOCKER_BINARIES, ensureTestDatabase(), fail(), isExecutable(), isTestDatabaseReachable() (+36 more)

### Community 13 - "credentials/service.ts"
Cohesion: 0.20
Nodes (19): assertSafeBaseUrl(), assertSafeBaseUrlResolved(), CredentialError, CredentialRow, findActiveByOwnerProviderLabel(), ID_TO_PROVIDER, ipv4ToInt(), isIpLiteral() (+11 more)

### Community 14 - "Story Trope Catalog"
Cohesion: 0.13
Nodes (30): TROPE_CATALOG, areExcluded(), buildExclusionIndex(), clampCount(), DEFAULT_COUNT, drawFree(), fits(), generateTropes() (+22 more)

### Community 15 - "DOCX Export Service"
Cohesion: 0.10
Nodes (41): docx, dynamic, GET(), paragraphs(), QUOTE_STYLE, renderDocx(), RenderOptions, blockquote() (+33 more)

### Community 16 - "Project Dependencies"
Cohesion: 0.06
Nodes (47): devDependencies, autoprefixer@10.6.1, dotenv-cli@11.0.0, happy-dom@^21.0.4, @playwright/test@^1.64.1, postcss@^8.5.32, prisma@8.0.0-rc.34, @prisma/cli@8.0.0-rc.34 (+39 more)

### Community 17 - "execute.ts"
Cohesion: 0.21
Nodes (20): dynamic, POST(), badRequest(), dynamic, POST(), buildAppliedMetadata(), AdvancedControlsRequest, CapabilityProfile (+12 more)

### Community 18 - "ByokCredentialsPanel.tsx"
Cohesion: 0.16
Nodes (12): ByokCredentialsPanel(), onSubmit(), hintDisplay(), PROVIDERS, PromptSummary, SystemPromptsPanel(), SettingsPage(), AiProviderName (+4 more)

### Community 19 - "Library Creation UI"
Cohesion: 0.09
Nodes (35): LibraryCreator(), LibraryCreatorProps, NovelModal(), handleSubmit(), NovelModalProps, SeriesModal(), handleSubmit(), SeriesModalProps (+27 more)

### Community 20 - "Tool Contract Definitions"
Cohesion: 0.09
Nodes (51): PreparedCraftPrompt, assertContextSlicesAllowed(), assertContractWithinLimits(), assertOnlyKeys(), BASE_INPUT_FIELDS, bindCraftInputValue(), BooleanContractInput, CONTEXT_SLICES (+43 more)

### Community 21 - "CI Workflow Configuration"
Cohesion: 0.05
Nodes (47): runs-on, steps, concurrency, cancel-in-progress, group, password, username, permissions (+39 more)

### Community 22 - "Prompt Variable Defaults"
Cohesion: 0.10
Nodes (24): dynamic, POST(), dynamic, POST(), isPromptVariableToken(), PromptErrorCode, classifyBodyTokens(), COMPONENT_FIELDS (+16 more)

### Community 23 - "Waitlist Management"
Cohesion: 0.16
Nodes (19): metadata, WaitlistPage(), waitlistSeo, WaitlistForm(), hasControlChar(), isValidEmail(), isWaitlistSelfReferrer(), normalizeEmail() (+11 more)

### Community 24 - "Codex Interchange Routes"
Cohesion: 0.17
Nodes (19): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+11 more)

### Community 25 - "prompts/index.ts"
Cohesion: 0.10
Nodes (37): GenerationMode, CraftToolDto, SLICE_TOKENS, CraftToolDefinition, emptyBindings(), PROMPT_VARIABLE_TOKENS, PromptBindings, PromptVariableToken (+29 more)

### Community 26 - "capabilities/index.ts"
Cohesion: 0.17
Nodes (20): AVAILABILITY_LABELS, describeApplied(), parseMinPDraft(), AVOIDANCE_GUIDANCE_CLOSE, AVOIDANCE_GUIDANCE_OPEN, escapeGuidanceText(), GuidanceMessage, MAX_AVOIDANCE_GUIDANCE_CHARS (+12 more)

### Community 27 - "Date and Revision Utilities"
Cohesion: 0.09
Nodes (51): DELETE(), dynamic, GET(), isOutlineKind(), OUTLINE_KINDS, PATCH(), POST(), dynamic (+43 more)

### Community 28 - "Codex Creation Modals"
Cohesion: 0.11
Nodes (21): CodexChipRemoveButtonProps, CODEX_TYPES, CodexCreateModal(), CodexCreateModalProps, COLOR_PRESETS, ColorPresetPicker(), ModalFooter(), ModalHeader() (+13 more)

### Community 29 - "Database Contract Types"
Cohesion: 0.05
Nodes (37): AggregateTypes, CodecTypes, ColumnTypeOverrides, ContractBase, DefaultLiteralValue, ExecutionHash, FieldInputTypes, FieldOutputTypes (+29 more)

### Community 30 - "Context Assembly Engine"
Cohesion: 0.09
Nodes (21): assembleContext(), collectSeeds(), compareEntries(), ContextAssemblyData, ContextAssemblyError, ContextAssemblyRequest, ContextProgression, DEFAULT_MAX_CONTEXT_ENTRIES (+13 more)

### Community 31 - "character-card.ts"
Cohesion: 0.06
Nodes (83): CardExportInput, CardUpload, decodePngBase64(), exportCharacterCard(), importCharacterCard(), previewCharacterCard(), toCardInput(), characterBookEntrySourceKey() (+75 more)

### Community 32 - "Rich Text Editor"
Cohesion: 0.13
Nodes (30): @tiptap/core, createEditorHandle(), matches(), rangeText(), RichTextEditor(), RichTextEditorHandle, RichTextEditorProps, selectionOf() (+22 more)

### Community 33 - "SEO and Metadata"
Cohesion: 0.10
Nodes (24): metadata, metadata, metadata, FAQS, FEATURES, metadata, robots(), sitemap() (+16 more)

### Community 34 - "TropeResults.tsx"
Cohesion: 0.12
Nodes (26): COPY_BUTTON_CLASS, ResultActions(), ResultActionsProps, COPIED_FEEDBACK_MS, CopyFeedback, useCopyFeedback(), PromptPartItem, PromptResults() (+18 more)

### Community 35 - "Context Inspection Formatting"
Cohesion: 0.17
Nodes (20): AssembledContext, AssembledContextEntry, ContextEntrySource, ContextInspection, inspectAssembledContext(), escapeXml(), estimateFormattedContextTokens(), estimateFormattedEntryTokens() (+12 more)

### Community 36 - "novel-structure-lock.test.ts"
Cohesion: 0.43
Nodes (3): DbTransaction, lockNovelStructure(), novelStructureLockKey()

### Community 37 - "GitHub Issue Automation"
Cohesion: 0.07
Nodes (29): OPENROUTER_API_KEY, types, jobs, opencode, name, on, issue_comment, pull_request (+21 more)

### Community 38 - "Prisma Database Config"
Cohesion: 0.07
Nodes (29): default, description, options, required, type, concurrency, cancel-in-progress, group (+21 more)

### Community 39 - "import/index.ts"
Cohesion: 0.13
Nodes (33): dynamic, field(), POST(), tooLarge(), readBodyWithLimit(), applyStructureOverride(), invalid(), MAX_OVERRIDE_TITLE_LENGTH (+25 more)

### Community 40 - "Outliner Drag-and-Drop"
Cohesion: 0.06
Nodes (38): OutlinePatchInput, DragPayload, DropHint, Outliner(), clearDrag(), commitRenaming(), finishDrop(), parseDrag() (+30 more)

### Community 41 - "Credential Encryption"
Cohesion: 0.15
Nodes (15): ByokCryptoError, decryptSecret(), EncryptedPayload, encryptSecret(), keyHintFrom(), loadEncryptionKey(), TEST_KEY_B64, { first, where, getUser, getScene } (+7 more)

### Community 42 - "CodeQL Security Analysis"
Cohesion: 0.07
Nodes (29): version, version, version, version, version, version, version, version (+21 more)

### Community 43 - "Runtime Dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @cloudflare/workers-response-store@^1.1.5, docx@9.11.0, mammoth@1.13.0, node-html-parser@9.0.4, pg@8.23.1, react@^19.3.1, react-server-dom-webpack@^19.3.1 (+22 more)

### Community 44 - "vite-plus"
Cohesion: 0.06
Nodes (22): react, @testing-library/react, vite-plus, dynamic, GET(), AiAssistantDrawer(), Reply, setup() (+14 more)

### Community 45 - "Prisma ORM Setup"
Cohesion: 0.16
Nodes (13): @prisma/orm-postgres@8.0.0-rc.24, @prisma/cli-engine@0.10.0, Contract, contract, db, main(), @prisma/cli-engine, @prisma/orm-postgres (+5 more)

### Community 46 - "Turnstile Bot Protection"
Cohesion: 0.14
Nodes (19): ensureTurnstileLoaded(), resolveWidgetTheme(), TurnstileApi, TurnstileRenderOptions, TurnstileWidget(), TurnstileWidgetHandle, TurnstileWidgetProps, Window (+11 more)

### Community 47 - "vite-plus"
Cohesion: 0.23
Nodes (11): aliasText(), CandidateEntity, collectPhrases(), compareByPrecedence(), escapeRegex(), findPhraseMatches(), intervalsOverlap(), MentionMatch (+3 more)

### Community 48 - "story-trope-generator/page.tsx"
Cohesion: 0.13
Nodes (20): react-dom@^19.3.1, react-dom, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE (+12 more)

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
Nodes (39): SceneEditor(), applyCraft(), diffAgainstSaved(), discardDraft(), flushSave(), handleKeyDown(), handleRestoreRevision(), isSnapshotDirty() (+31 more)

### Community 53 - "adult-writing-prompt-generator/page.tsx"
Cohesion: 0.17
Nodes (17): ADULTS_ONLY_NOTICE, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE, GENRE_LABELS (+9 more)

### Community 54 - "Token Budget Visualization"
Cohesion: 0.18
Nodes (18): ArchitectRail(), ArchitectRailProps, progressionSummary(), BudgetBreakdownItem, lastVisibleSegment(), SEGMENT_BAR_CLASSES, SEGMENT_ORDER, TokenBudgetBar() (+10 more)

### Community 55 - "checkout/route.ts"
Cohesion: 0.18
Nodes (16): stripe@^23.1.0, stripe, ACTIVE_SUBSCRIPTION_STATUSES, dynamic, POST(), priceIdFor(), dynamic, POST() (+8 more)

### Community 56 - "pages.test.ts"
Cohesion: 0.18
Nodes (9): mockCodexManager, mockCodexWhere, mockGetUser, mockNovelWhere, mockPush, mockRedirect, mockRefresh, mockSeriesWhere (+1 more)

### Community 57 - "interchange/types.ts"
Cohesion: 0.07
Nodes (47): ContextCandidateEntry, CardExportResult, CardImportResult, DetectedCard, overlayCharacterBookEntry(), activationFlags(), activationSemanticsWarning(), DEFAULT_ENTRY (+39 more)

### Community 58 - "handlePromptApiError"
Cohesion: 0.09
Nodes (32): Ctx, dynamic, filenameStem(), GET(), Ctx, DELETE(), dynamic, PATCH() (+24 more)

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
Cohesion: 0.17
Nodes (19): CodexChipRemoveButton(), CodexAliasesSection(), CodexAliasesSectionProps, CodexAliasItem(), CodexAliasItemProps, CodexProgressionCard(), CodexProgressionCardProps, CodexProgressionsSection() (+11 more)

### Community 63 - "Manuscript Import UI"
Cohesion: 0.11
Nodes (22): blankTitle(), errorMessage(), hasBlankTitle(), IMPORT_ACCEPT, ImportManuscriptDialog(), buildForm(), handleApplyStructure(), handleConfirm() (+14 more)

### Community 64 - "proxy.ts"
Cohesion: 0.25
Nodes (6): cloudflare.config.ts, updateSession(), config, proxy(), mockCreateServerClient, mockGetUser

### Community 65 - "TypeScript Configuration"
Cohesion: 0.12
Nodes (16): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+8 more)

### Community 66 - "Auth and Signup"
Cohesion: 0.19
Nodes (15): dynamic, parseAuthPayload(), POST(), dynamic, parseAuthPayload(), POST(), DEFAULT_TURNSTILE_SITE_KEY, getClientIp() (+7 more)

### Community 67 - "name-generator/params.ts"
Cohesion: 0.21
Nodes (17): clampCount(), isFlavorForGenre(), DEFAULT_GENDER, DEFAULT_GENRE, DEFAULT_NAME_TYPE, parseNameGeneratorParams(), get(), allParams() (+9 more)

### Community 68 - "waitlist/route.ts"
Cohesion: 0.20
Nodes (12): dynamic, errorResponse(), POST(), ReadBodyResult, readBoundedText(), tooLarge(), addWaitlistSignup(), WAITLIST_BODY_MAX_LENGTH (+4 more)

### Community 69 - "Relation Linker UI"
Cohesion: 0.20
Nodes (15): RelationLinkerModal(), handleSubmit(), onTargetKeyDown(), pick(), RelationLinkerModalProps, createCodexRelationAction(), getPredicate(), RELATION_PREDICATES (+7 more)

### Community 70 - "character-backstory/input.ts"
Cohesion: 0.18
Nodes (15): asTrimmedString(), BACKSTORY_BODY_MAX_LENGTH, BACKSTORY_NAME_MAX_LENGTH, CONCRETE_GENDERS, isPlausibleName(), parseBackstoryInput(), ParsedBackstoryInput, BackstoryInput (+7 more)

### Community 71 - "trope-premise.test.ts"
Cohesion: 0.09
Nodes (39): dynamic, limiters, POST(), dynamic, limiters, POST(), BackstoryDeps, BackstoryFallbackReason (+31 more)

### Community 72 - "ai/preview/route.ts"
Cohesion: 0.19
Nodes (12): dynamic, POST(), applyAvoidanceGuidance(), joinPromptMessages(), handleAiApiError(), isGenerationMode(), resolveContextTokenBudget(), byok() (+4 more)

### Community 73 - "trope-premise/input.ts"
Cohesion: 0.21
Nodes (14): ToolAiLimiters, findTrope(), GenreFilter, Trope, comboTropes(), ParsedPremiseInput, parseGenre(), parsePremiseInput() (+6 more)

### Community 74 - "Docker Test Environment"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, start_period, test, timeout (+8 more)

### Community 75 - "interchange/service.ts"
Cohesion: 0.08
Nodes (42): prisma/contract.prisma, temporal-polyfill, DbOrm, ensureCodexEntryQuota(), ensureNovelQuota(), getEntitlements(), getPlanTierForUser(), serializeLorebook() (+34 more)

### Community 76 - "tools.ts"
Cohesion: 0.09
Nodes (18): CONTINUITY_LINES, CRAFT_SECTIONED_SYSTEM_BODY, CRAFT_SYSTEM_BODY, CRAFT_TOOLS, CraftInputDefaults, defineTool(), DESCRIBE, DESCRIBE_USER_BODY (+10 more)

### Community 77 - "codex-ui-dom.test.tsx"
Cohesion: 0.13
Nodes (18): updateCodexRelationGuard(), Modal(), modalInputClasses, modalLabelClasses, ModalProps, ProgressionEditorModalProps, RELATION_TYPE_PRESETS, RelationEditorModal() (+10 more)

### Community 78 - "Relation Adjacency Engine"
Cohesion: 0.15
Nodes (9): AdjacencyHop, ExpandedEntry, ExpandFromSeedInput, ExpandFromSeedResult, RelationEdge, RelationEngine, dfs(), RelationTraversalDirection (+1 more)

### Community 79 - "trope-premise/openrouter.ts"
Cohesion: 0.08
Nodes (40): AiBackstoryOptions, AiBackstoryOutcome, BACKSTORY_JSON_SCHEMA, BACKSTORY_MAX_LENGTH, BACKSTORY_MAX_TOKENS, BACKSTORY_MIN_LENGTH, BACKSTORY_TIMEOUT_MS, buildBackstoryMessages() (+32 more)

### Community 80 - "Cloudflare Worker Config"
Cohesion: 0.18
Nodes (11): PRODUCTION_LOG_DESTINATIONS, PRODUCTION_TRACE_DESTINATIONS, resolveObservabilityConfig(), responseStoreServiceBinding, @vinext/cloudflare@^1.3.3, cf@^1.0.0-rc.1, @cloudflare/vite-plugin@^2.0.0-rc.1, cf (+3 more)

### Community 81 - "Prisma Request Scoping"
Cohesion: 0.15
Nodes (8): vinext@^1.4.4, vinext, BoundTransaction, FakeClient, globalForPrisma, loadPrismaModule(), { postgres }, TransactionOutcome

### Community 82 - "credentials/index.ts"
Cohesion: 0.20
Nodes (11): AI_PROVIDERS, createProviderFromCredential(), PatchCredentialInput, providerIdFromName(), providerNameFromId(), resolveProviderConfig(), SECRET_FIELD_NAMES, setHostResolver() (+3 more)

### Community 83 - "import.test.ts"
Cohesion: 0.13
Nodes (24): collapse(), elementText(), walk(), htmlToBlocks(), push(), visit(), isElement(), isItalicOnly() (+16 more)

### Community 84 - "Auth UI Components"
Cohesion: 0.17
Nodes (7): mockPush, mockRefresh, mockRouter, mockSignOut, renderAndCapture(), exclude, include

### Community 85 - "Analytics and Layout"
Cohesion: 0.36
Nodes (6): RootLayout(), BetterStackConfig, buildBetterStackInitScript(), buildHostnameEnvironmentExpression(), PRODUCTION_ANALYTICS_HOSTNAMES, serializeForInlineScript()

### Community 86 - "capabilities/route.ts"
Cohesion: 0.29
Nodes (9): dynamic, GET(), summarizeProfile(), CapabilityError, handleCapabilityApiError(), invalid(), parseAdvancedControls(), REJECTED_REQUEST_KEYS (+1 more)

### Community 87 - "Interchange Matrix Definitions"
Cohesion: 0.18
Nodes (12): dynamic, GET(), getInterchangeMatrix(), InterchangeMatrixDocument, InterchangeSupport, InterchangeVariant, V1_INTERCHANGE_MATRIX, V1_INTERCHANGE_POLICY (+4 more)

### Community 88 - "generate.ts"
Cohesion: 0.16
Nodes (11): buildSceneMessages(), BuildScenePromptInput, DEFAULT_AI_GATEWAY_BASE_URL, DEFAULT_AI_MODEL, DEFAULT_MAX_CONTENT_CHARS_FOR_PROMPT, DEFAULT_TEMPERATURE, GatewayChatResponse, GenerateTextOptions (+3 more)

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
Cohesion: 0.22
Nodes (9): overrides, brace-expansion, hono, @hono/node-server, lodash, minimatch, sharp, source-map-js (+1 more)

### Community 93 - "Playwright E2E Tests"
Cohesion: 0.44
Nodes (5): @playwright/test, advanceOnboardingToBookStep(), authenticateAndSeedSample(), authenticateAsNewUser(), launchUser()

### Community 94 - "host-resolver.ts"
Cohesion: 0.22
Nodes (6): defaultHostResolver(), HostResolver, isNoRecordError(), NO_RECORD_CODES, resolve4, resolve6

### Community 95 - "WritingWorkspace.tsx"
Cohesion: 0.09
Nodes (26): RelationChipData, MentionGroup, MentionsPanel(), MentionsPanelProps, LoadState, ProgressionCard, ProgressionTimelineDrawer(), ProgressionTimelineDrawerProps (+18 more)

### Community 96 - "codex-ui.test.ts"
Cohesion: 0.20
Nodes (7): CodexManager(), CodexPage(), dynamic, mockGetEntryAction, mockGetUser, mockRedirect, mockSyncAuthUser

### Community 97 - "Context Inspector UI"
Cohesion: 0.28
Nodes (6): ContextInspectorDrawer(), ContextInspectorDrawerProps, SOURCES, mockFetch(), props, response()

### Community 98 - "Context Request Validation"
Cohesion: 0.26
Nodes (9): dynamic, POST(), ContextAssemblyOptions, isOptionalCount(), isOptionalString(), isPlainObject(), parseAssembleContextBody(), ValidationResult (+1 more)

### Community 99 - "plans.ts"
Cohesion: 0.48
Nodes (5): DEFAULT_PLAN_TIER, PLAN_PRICING, PlanLimits, PLANS, tierForPriceId()

### Community 100 - "AiAssistantDrawer.tsx"
Cohesion: 0.22
Nodes (9): AiAssistantDrawerProps, GenerateOutcome, GenerateSuccess, MODE_LABELS, PreviewResult, PromptPreview, AppliedGenerationMetadata, CapabilitySummary (+1 more)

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

### Community 129 - "craft-panel-dom.test.tsx"
Cohesion: 0.09
Nodes (23): COPIED_FEEDBACK_MS, DEFAULT_MAX_OUTPUT_TOKENS, EXPAND_TARGET_GROWTH, SHOW_DONT_TELL_CONDENSE_RATIO, SHOW_DONT_TELL_MIN_TARGET_WORDS, SHOW_DONT_TELL_TARGET_GROWTH, listCraftTools(), toCraftToolDto() (+15 more)

### Community 130 - "Prompts & Portable Component Contracts (`src/lib/prompts`)"
Cohesion: 0.40
Nodes (4): API Routes, Prompts & Portable Component Contracts (`src/lib/prompts`), Purpose, Verification

### Community 131 - "PricingTable.tsx"
Cohesion: 0.26
Nodes (12): limitsFootnote(), manageBilling(), ManagePlanButton(), periodDisplay(), postJson(), priceDisplay(), PricingTable(), PricingTableProps (+4 more)

### Community 132 - "ai-credentials-api.test.ts"
Cohesion: 0.20
Nodes (21): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), PUT(), getAuthenticatedUser() (+13 more)

### Community 133 - "billing-api.test.ts"
Cohesion: 0.20
Nodes (7): constructEventAsync, createCheckoutSession, createPortalSession, mockGetUser, mockStripeConfigured, mockWebhookConfigured, retrieveSubscription

### Community 134 - "parsePromptGeneratorParams"
Cohesion: 0.31
Nodes (8): parseLockedIds(), parsePromptGeneratorParams(), get(), getParamValues(), LOCK_SEPARATOR, parseFilterOption(), splitLockIds(), toggleLock()

### Community 135 - "guards.ts"
Cohesion: 0.25
Nodes (6): EXPLICIT_PATTERNS, findViolations(), GuardViolation, MINOR_PATTERNS, NON_CONSENT_PATTERNS, statesTwoAdultAges()

### Community 136 - "CodexEditor.tsx"
Cohesion: 0.17
Nodes (11): CODEX_TYPES, handleSave(), CodexEditorProps, CustomFieldRow, linkerChipsFromEntry(), parseFieldValue(), SceneOption, sceneOptionsFromOutline() (+3 more)

### Community 137 - "middleware.ts"
Cohesion: 0.43
Nodes (4): @supabase/ssr@0.12.7, @supabase/ssr, CookieToSet, Database

### Community 138 - "Billing, Plans & Entitlements (`src/lib/billing`)"
Cohesion: 0.33
Nodes (5): Billing, Plans & Entitlements (`src/lib/billing`), Environment Variables & API Routes, Public Contracts & Invariants, Purpose, Verification

### Community 139 - "useCraftRun.ts"
Cohesion: 0.32
Nodes (7): CraftPanelProps, EditorSelection, CraftApiSuccess, CraftRunRequest, CraftRunResult, CraftRunState, useCraftRun()

### Community 140 - "dashboard/page.tsx"
Cohesion: 0.19
Nodes (12): @supabase/supabase-js, ALLOWED_OTP_TYPES, dynamic, GET(), hasControlCharacters(), resolveSafeRedirectUrl(), dynamic, NovelWorkspacePage() (+4 more)

### Community 141 - "craft-show-dont-tell.test.ts"
Cohesion: 0.11
Nodes (21): CraftResult, findMarkers(), malformed(), markerPattern(), MAX_CRAFT_OUTPUT_CHARS, parseDiagnosisAndProse(), shapeCraftResult(), stripTrailingCommentary() (+13 more)

### Community 142 - "Writing & Outline Structure (`src/lib/writing`)"
Cohesion: 0.33
Nodes (5): API Routes, Public Contracts & Invariants, Purpose, Verification, Writing & Outline Structure (`src/lib/writing`)

### Community 143 - "Manuscript Export (`src/lib/export`)"
Cohesion: 0.40
Nodes (4): API Route, Manuscript Export (`src/lib/export`), Purpose, Verification

### Community 144 - "Manuscript Import (`src/lib/import`)"
Cohesion: 0.40
Nodes (4): API Route, Manuscript Import (`src/lib/import`), Purpose, Verification

### Community 146 - "LogoutButton.tsx"
Cohesion: 0.83
Nodes (3): LogoutButton(), handleLogout(), createSupabaseBrowserClient()

## Knowledge Gaps
- **11 isolated node(s):** `PATH`, `PATH`, `Codex Engines`, `Code Review Graph Instructions`, `AI Capabilities` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1048 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vite-plus` connect `vite-plus` to `AI Provider Configuration`, `AI Output Constraints`, `Export and Component Routes`, `Character Backstory Input`, `Prompt Generation Engine`, `Craft Tool UI`, `CodexEditor`, `Codex API Routes`, `Tool Landing Pages`, `Test Database Setup`, `credentials/service.ts`, `Story Trope Catalog`, `DOCX Export Service`, `Project Dependencies`, `ByokCredentialsPanel.tsx`, `Library Creation UI`, `Tool Contract Definitions`, `Prompt Variable Defaults`, `Waitlist Management`, `Codex Interchange Routes`, `prompts/index.ts`, `capabilities/index.ts`, `Date and Revision Utilities`, `Context Assembly Engine`, `character-card.ts`, `Rich Text Editor`, `SEO and Metadata`, `Context Inspection Formatting`, `novel-structure-lock.test.ts`, `import/index.ts`, `Outliner Drag-and-Drop`, `Credential Encryption`, `Prisma ORM Setup`, `Turnstile Bot Protection`, `vite-plus`, `story-trope-generator/page.tsx`, `Workspace Theme Settings`, `SceneEditor.tsx`, `adult-writing-prompt-generator/page.tsx`, `Token Budget Visualization`, `checkout/route.ts`, `pages.test.ts`, `interchange/types.ts`, `handlePromptApiError`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `proxy.ts`, `Auth and Signup`, `waitlist/route.ts`, `Relation Linker UI`, `trope-premise.test.ts`, `ai/preview/route.ts`, `interchange/service.ts`, `codex-ui-dom.test.tsx`, `Relation Adjacency Engine`, `Cloudflare Worker Config`, `Prisma Request Scoping`, `credentials/index.ts`, `import.test.ts`, `Auth UI Components`, `Analytics and Layout`, `Interchange Matrix Definitions`, `generate.ts`, `host-resolver.ts`, `WritingWorkspace.tsx`, `codex-ui.test.ts`, `Context Inspector UI`, `Context Request Validation`, `plans.ts`, `Craft Route Entitlements`, `craft-panel-dom.test.tsx`, `PricingTable.tsx`, `ai-credentials-api.test.ts`, `billing-api.test.ts`, `dashboard/page.tsx`, `craft-show-dont-tell.test.ts`, `supabase-clients.test.ts`?**
  _High betweenness centrality (0.366) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `Codex Engines` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AI Provider Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.059751735745844727 - nodes in this community are weakly interconnected._
- **Why does `react` connect `vite-plus` to `craft-panel-dom.test.tsx`, `PricingTable.tsx`, `Craft Tool UI`, `CodexEditor.tsx`, `Tool Landing Pages`, `useCraftRun.ts`, `Project Dependencies`, `LogoutButton.tsx`, `Library Creation UI`, `ByokCredentialsPanel.tsx`, `Waitlist Management`, `Codex Creation Modals`, `Rich Text Editor`, `TropeResults.tsx`, `Outliner Drag-and-Drop`, `Runtime Dependencies`, `Turnstile Bot Protection`, `story-trope-generator/page.tsx`, `Workspace Theme Settings`, `SceneEditor.tsx`, `adult-writing-prompt-generator/page.tsx`, `Token Budget Visualization`, `pages.test.ts`, `API Client Utilities`, `Codex Editor Sections`, `Manuscript Import UI`, `Relation Linker UI`, `codex-ui-dom.test.tsx`, `Auth UI Components`, `Codex Budget Calculation`, `WritingWorkspace.tsx`, `codex-ui.test.ts`, `Context Inspector UI`, `AiAssistantDrawer.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `AI Output Constraints` be split into smaller, more focused modules?**
  _Cohesion score 0.10857142857142857 - nodes in this community are weakly interconnected._
- **Why does `temporal-polyfill` connect `interchange/service.ts` to `Export and Component Routes`, `webhook/route.ts`, `ai-credentials-api.test.ts`, `billing-api.test.ts`, `Codex API Routes`, `dashboard/page.tsx`, `credentials/service.ts`, `DOCX Export Service`, `Project Dependencies`, `Library Creation UI`, `Date and Revision Utilities`, `character-card.ts`, `novel-structure-lock.test.ts`, `import/index.ts`, `Runtime Dependencies`, `Prisma ORM Setup`, `SceneEditor.tsx`, `credentials/index.ts`, `import.test.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Export and Component Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.12846068660022147 - nodes in this community are weakly interconnected._