# Graph Report - inkstory  (2026-12-17)

## Corpus Check
- 473 files · ~316,630 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: (none) 16, .ql 2, .example 1)

## Summary
- 3392 nodes · 9288 edges · 145 communities (126 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 160 edges (avg confidence: 0.89)
- Token cost: 1,131,535 input · 77,285 output

## Graph Freshness
- Built from commit: `ed2ef673`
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
- story-trope-generator/page.tsx
- Test Database Setup
- credentials/service.ts
- story-trope-generator.test.ts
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
- character-name-generator/page.tsx
- Docker Image Mirroring
- Build and Deployment Scripts
- Workspace Theme Settings
- SceneEditor.tsx
- NovelOutline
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
- story-trope-generator-page.test.tsx
- Relation Linker UI
- ai-providers.test.ts
- character-backstory/service.ts
- codex-ui.test.ts
- trope-premise/input.ts
- Docker Test Environment
- interchange/service.ts
- story-trope-generator.test.ts
- CodexEditor.tsx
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
- @testing-library/react
- codex-ui.test.ts
- Context Inspector UI
- waitlist/route.ts
- ai-generate.test.ts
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
- WritingWorkspace.tsx
- trope-premise/openrouter.ts
- trope-premise/input.ts
- seo-canonical-metadata.test.ts
- settings/page.tsx
- vite-plus
- [id]/page.tsx
- craft-show-dont-tell.test.ts
- byPositionThenCreated
- Billing, Plans & Entitlements (`src/lib/billing`)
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
- `setup()` --indirect_call--> `AiAssistantDrawer()`  [INFERRED]
  tests/writing-workspace-dom.test.tsx → src/app/dashboard/novels/[id]/_components/AiAssistantDrawer.tsx
- `Purpose` --references--> `executeChat()`  [INFERRED]
  src/lib/craft/README.md → src/lib/ai/execute.ts
- `main()` --calls--> `ensureSystemDefaultPrompts()`  [EXTRACTED]
  prisma/seed.ts → src/lib/prompts/service.ts
- `post()` --calls--> `POST()`  [EXTRACTED]
  tests/trope-premise.test.ts → src/app/api/tools/trope-premise/route.ts
- `renderEditor()` --indirect_call--> `CodexEditor()`  [INFERRED]
  tests/codex-ui-dom.test.tsx → src/app/dashboard/codex/_components/CodexEditor.tsx

## Import Cycles
- None detected.

## Communities (145 total, 19 thin omitted)

### Community 0 - "providers/index.ts"
Cohesion: 0.06
Nodes (72): applyOpenRouterAdvanced(), assertAdvancedControlsMappable(), ANTHROPIC_DEFAULT_BASE_URL, ANTHROPIC_DEFAULT_MAX_TOKENS, ANTHROPIC_DEFAULT_VERSION, AnthropicContentBlock, AnthropicMessagesResponse, AnthropicProviderOptions (+64 more)

### Community 1 - "tools.ts"
Cohesion: 0.13
Nodes (40): applyCraftDefaults(), contractReadsSlice(), CRAFT_TOKENS_PER_WORD, filterBindingsBySlices(), maxTokensForTargetWords(), MIN_CRAFT_OUTPUT_TOKENS, renderCraftPrompt(), resolveToolInputs() (+32 more)

### Community 2 - "Export and Component Routes"
Cohesion: 0.12
Nodes (41): normalizePromptContract(), readStoredContract(), PromptError, Public Contracts & Invariants, assertCanReadPrompt(), assertCanWritePrompt(), assertMode(), assertNovelOwned() (+33 more)

### Community 3 - "webhook/route.ts"
Cohesion: 0.07
Nodes (42): stripe@^23.1.0, stripe, ACTIVE_SUBSCRIPTION_STATUSES, dynamic, POST(), priceIdFor(), dynamic, POST() (+34 more)

### Community 4 - "Character Backstory Input"
Cohesion: 0.07
Nodes (54): CONCRETE_GENDERS, ParsedBackstoryInput, FRAGMENTS, GenreFragments, pick(), BackstoryInput, BackstorySource, ANY_GENDER_WEIGHTS (+46 more)

### Community 5 - "Prompt Generation Engine"
Cohesion: 0.06
Nodes (61): PROMPT_CATALOG, assemblePrompt(), add(), capitalize(), drawDistinct(), findFragment(), fitsList(), fragmentWeight() (+53 more)

### Community 6 - "craft/client.ts"
Cohesion: 0.08
Nodes (50): clearCopiedTimer(), CraftInputField(), CraftPanel(), copy(), startRun(), CraftPanelProps, EditorSelection, CraftRunRequest (+42 more)

### Community 7 - "CodexEditor"
Cohesion: 0.24
Nodes (24): updateCodexRelationGuard(), handleSubmit(), RelationEditorModal(), handleDelete(), handleSubmit(), createCodexAliasAction(), createCodexProgressionAction(), createCodexRelationAction() (+16 more)

### Community 8 - "resolve.ts"
Cohesion: 0.09
Nodes (46): AVAILABILITY_LABELS, describeApplied(), parseMinPDraft(), AVOIDANCE_GUIDANCE_CLOSE, AVOIDANCE_GUIDANCE_OPEN, escapeGuidanceText(), GuidanceMessage, MAX_AVOIDANCE_GUIDANCE_CHARS (+38 more)

### Community 9 - "Database Schema Indexes"
Cohesion: 0.06
Nodes (60): acts_novel_id_deleted_at_idx, acts_novel_id_position_idx, chapters_act_id_deleted_at_idx, chapters_act_id_position_idx, codex_aliases_entry_id_deleted_at_idx, codex_aliases_name_idx, codex_entries_novel_id_deleted_at_idx, codex_entries_owner_id_deleted_at_idx (+52 more)

### Community 10 - "Codex API Routes"
Cohesion: 0.11
Nodes (50): dynamic, GET(), ActionResult, ContextAssemblyOptions, Codex Engines, CodexError, commitInterchangeBatch(), assembleCodexContextForScene() (+42 more)

### Community 11 - "story-trope-generator/page.tsx"
Cohesion: 0.11
Nodes (45): Faq, faqJsonLd(), FaqSection(), MoreToolsSection(), Option, renderOptions(), SelectField(), SubmitRow() (+37 more)

### Community 12 - "Test Database Setup"
Cohesion: 0.07
Nodes (44): dotenv@^18.0.10, databaseUrl, dotenv, DOCKER_BINARIES, ensureTestDatabase(), fail(), isExecutable(), isTestDatabaseReachable() (+36 more)

### Community 13 - "credentials/service.ts"
Cohesion: 0.11
Nodes (43): defaultHostResolver(), HostResolver, isNoRecordError(), NO_RECORD_CODES, AI_PROVIDERS, AiProviderName, assertNoSecretFields(), assertSafeBaseUrl() (+35 more)

### Community 14 - "story-trope-generator.test.ts"
Cohesion: 0.12
Nodes (27): TROPE_CATALOG, areExcluded(), buildExclusionIndex(), clampCount(), DEFAULT_COUNT, drawFree(), fits(), generateTropes() (+19 more)

### Community 15 - "export/service.ts"
Cohesion: 0.09
Nodes (44): dynamic, GET(), paragraphs(), QUOTE_STYLE, renderDocx(), RenderOptions, blockquote(), oneLine() (+36 more)

### Community 16 - "Project Dependencies"
Cohesion: 0.05
Nodes (49): devDependencies, autoprefixer@10.6.1, dotenv-cli@11.0.0, happy-dom@^21.0.4, @playwright/test@^1.64.1, postcss@^8.5.32, prisma@8.0.0-rc.34, @prisma/cli@8.0.0-rc.34 (+41 more)

### Community 17 - "execute.ts"
Cohesion: 0.12
Nodes (35): dynamic, GET(), dynamic, POST(), dynamic, POST(), badRequest(), dynamic (+27 more)

### Community 18 - "ByokCredentialsPanel.tsx"
Cohesion: 0.10
Nodes (45): DELETE(), dynamic, dynamic, POST(), DELETE(), dynamic, GET(), PATCH() (+37 more)

### Community 19 - "Library Creation UI"
Cohesion: 0.08
Nodes (37): LibraryCreator(), LibraryCreatorProps, NovelModal(), handleSubmit(), NovelModalProps, SeriesModal(), handleSubmit(), SeriesModalProps (+29 more)

### Community 20 - "Tool Contract Definitions"
Cohesion: 0.09
Nodes (43): assertContextSlicesAllowed(), assertContractWithinLimits(), assertOnlyKeys(), BASE_INPUT_FIELDS, bindCraftInputValue(), BooleanContractInput, CONTEXT_SLICES, CONTRACT_INPUT_TYPES (+35 more)

### Community 21 - "CI Workflow Configuration"
Cohesion: 0.05
Nodes (47): runs-on, steps, concurrency, cancel-in-progress, group, password, username, permissions (+39 more)

### Community 22 - "portable.ts"
Cohesion: 0.11
Nodes (24): dynamic, POST(), dynamic, POST(), ContractAttribution, ContractOutput, COMPONENT_FIELDS, ENVELOPE_FIELDS (+16 more)

### Community 23 - "validation.ts"
Cohesion: 0.16
Nodes (18): metadata, WaitlistPage(), waitlistSeo, WaitlistForm(), hasControlChar(), isValidEmail(), normalizeEmail(), normalizeReferrer() (+10 more)

### Community 24 - "Codex Interchange Routes"
Cohesion: 0.13
Nodes (24): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+16 more)

### Community 25 - "prompts/index.ts"
Cohesion: 0.17
Nodes (26): emptyBindings(), isPromptVariableToken(), PROMPT_VARIABLE_TOKENS, PromptBindings, PromptVariableToken, VARIABLE_PATTERN, CRAFT_INPUT_KEYS, CraftInputBindings (+18 more)

### Community 26 - "createSupabaseServerClient"
Cohesion: 0.09
Nodes (52): characterBookEntrySourceKey(), characterBookToWorldInfo(), cloneObject(), detectCardVersion(), JSON_LIMITS, overlayCharacterBook(), overlayCharacterBookEntry(), parseCardYaml() (+44 more)

### Community 27 - "writing/service.ts"
Cohesion: 0.12
Nodes (34): asContentDoc(), asContentFormat(), assertSceneAccess(), checkpointScene(), computeNextPosition(), createOutlineNode(), CreateOutlineNodeInput, createSceneRevisionSnapshot() (+26 more)

### Community 28 - "Codex Creation Modals"
Cohesion: 0.17
Nodes (17): react, CODEX_TYPES, CodexCreateModal(), CodexCreateModalProps, COLOR_PRESETS, ColorPresetPicker(), ModalFooter(), ModalHeader() (+9 more)

### Community 29 - "Database Contract Types"
Cohesion: 0.05
Nodes (37): AggregateTypes, CodecTypes, ColumnTypeOverrides, ContractBase, DefaultLiteralValue, ExecutionHash, FieldInputTypes, FieldOutputTypes (+29 more)

### Community 30 - "Context Assembly Engine"
Cohesion: 0.09
Nodes (21): assembleContext(), collectSeeds(), compareEntries(), ContextAssemblyData, ContextAssemblyError, ContextAssemblyRequest, ContextProgression, DEFAULT_MAX_CONTEXT_ENTRIES (+13 more)

### Community 31 - "interchange/png.ts"
Cohesion: 0.10
Nodes (39): decodePngBase64(), exportCharacterCard(), importCharacterCard(), previewCharacterCard(), toCardInput(), base64ToBytes(), bytesToBase64(), CARD_KEYWORDS (+31 more)

### Community 32 - "Rich Text Editor"
Cohesion: 0.13
Nodes (30): @tiptap/core, createEditorHandle(), matches(), rangeText(), RichTextEditor(), RichTextEditorHandle, RichTextEditorProps, selectionOf() (+22 more)

### Community 33 - "SEO and Metadata"
Cohesion: 0.11
Nodes (25): GET(), robots(), sitemap(), buildLlmsTxt(), LLMS_TXT_PATH, HSTS_HEADER_NAME, HSTS_HEADER_VALUE, SECURITY_HEADER_RULES (+17 more)

### Community 34 - "NameResults.tsx"
Cohesion: 0.13
Nodes (21): ResultActions(), useCopyFeedback(), ADULTS_ONLY_NOTICE, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING (+13 more)

### Community 35 - "Context Inspection Formatting"
Cohesion: 0.19
Nodes (17): AssembledContext, AssembledContextEntry, inspectAssembledContext(), escapeXml(), estimateFormattedContextTokens(), estimateFormattedEntryTokens(), estimateWrapperTokens(), formatAssembledContext() (+9 more)

### Community 36 - "novel-structure-lock.test.ts"
Cohesion: 0.43
Nodes (3): DbTransaction, lockNovelStructure(), novelStructureLockKey()

### Community 37 - "GitHub Issue Automation"
Cohesion: 0.07
Nodes (29): OPENROUTER_API_KEY, types, jobs, opencode, name, on, issue_comment, pull_request (+21 more)

### Community 38 - "Prisma Database Config"
Cohesion: 0.07
Nodes (29): default, description, options, required, type, concurrency, cancel-in-progress, group (+21 more)

### Community 39 - "[id]/import/route.ts"
Cohesion: 0.22
Nodes (18): dynamic, field(), POST(), tooLarge(), readBodyWithLimit(), detectFormat(), docxToHtml(), parseManuscript() (+10 more)

### Community 40 - "Outliner Drag-and-Drop"
Cohesion: 0.11
Nodes (18): Outliner(), clearDrag(), commitRenaming(), finishDrop(), parseDrag(), renderNodeActions(), renderRenameInput(), startRenaming() (+10 more)

### Community 41 - "Credential Encryption"
Cohesion: 0.13
Nodes (16): ByokCryptoError, decryptSecret(), EncryptedPayload, encryptSecret(), keyHintFrom(), loadEncryptionKey(), TEST_KEY_B64, { first, where, getUser, getScene } (+8 more)

### Community 42 - "CodeQL Security Analysis"
Cohesion: 0.07
Nodes (29): version, version, version, version, version, version, version, version (+21 more)

### Community 43 - "Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @cloudflare/workers-response-store@^1.1.5, docx@9.11.0, mammoth@1.13.0, node-html-parser@9.0.4, pg@8.23.1, react@^19.3.1, react-server-dom-webpack@^19.3.1 (+23 more)

### Community 44 - "vite-plus"
Cohesion: 0.09
Nodes (15): AiAssistantDrawer(), AiAssistantDrawerProps, GenerateOutcome, GenerateSuccess, MODE_LABELS, PreviewResult, PromptPreview, AppliedGenerationMetadata (+7 more)

### Community 45 - "Prisma ORM Setup"
Cohesion: 0.19
Nodes (11): @prisma/orm-postgres@8.0.0-rc.24, Contract, contract, db, main(), @prisma/orm-postgres, DotenvConfig, EnvLike (+3 more)

### Community 46 - "Turnstile Bot Protection"
Cohesion: 0.13
Nodes (19): ensureTurnstileLoaded(), resolveWidgetTheme(), TurnstileApi, TurnstileRenderOptions, TurnstileWidget(), TurnstileWidgetHandle, TurnstileWidgetProps, Window (+11 more)

### Community 47 - "vite-plus"
Cohesion: 0.25
Nodes (12): aliasText(), CandidateEntity, collectPhrases(), compareByPrecedence(), detectMentionsInText(), escapeRegex(), findPhraseMatches(), intervalsOverlap() (+4 more)

### Community 48 - "character-name-generator/page.tsx"
Cohesion: 0.13
Nodes (24): COPY_BUTTON_CLASS, ResultActionsProps, COPIED_FEEDBACK_MS, CopyFeedback, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION (+16 more)

### Community 49 - "Docker Image Mirroring"
Cohesion: 0.08
Nodes (25): concurrency, cancel-in-progress, group, env, GHCR_TOKEN, SOURCE_IMAGE, TARGET_IMAGE, jobs (+17 more)

### Community 50 - "Build and Deployment Scripts"
Cohesion: 0.08
Nodes (26): scripts, build, cf-typegen, contract:emit, db:seed, db:sign, db:update, db:verify (+18 more)

### Community 51 - "Workspace Theme Settings"
Cohesion: 0.19
Nodes (19): themeIcon(), ThemeToggle(), toggle(), OPTIONS, ProseFontToggle(), select(), applyProseFont(), applyTheme() (+11 more)

### Community 52 - "SceneEditor.tsx"
Cohesion: 0.21
Nodes (18): CraftApplyResult, SaveStatus, SceneEditorProps, SceneSnapshot, SceneDraft, POV_LABELS, POV_VALUES, PovValue (+10 more)

### Community 53 - "NovelOutline"
Cohesion: 0.12
Nodes (19): OutlinePatchInput, DragPayload, DropHint, OutlinerProps, Renaming, DropHint, PlanningGridProps, SceneDrag (+11 more)

### Community 54 - "Token Budget Visualization"
Cohesion: 0.20
Nodes (15): lastVisibleSegment(), SEGMENT_BAR_CLASSES, SEGMENT_ORDER, TokenBudgetBar(), TokenBudgetBarProps, BUDGET_SEGMENT_LABELS, BudgetSegmentId, BudgetSegmentInput (+7 more)

### Community 55 - "checkout/route.ts"
Cohesion: 0.12
Nodes (20): SceneEditor(), applyCraft(), diffAgainstSaved(), discardDraft(), flushSave(), handleKeyDown(), handleRestoreRevision(), isSnapshotDirty() (+12 more)

### Community 56 - "pages.test.ts"
Cohesion: 0.18
Nodes (9): mockCodexManager, mockCodexWhere, mockGetUser, mockNovelWhere, mockPush, mockRedirect, mockRefresh, mockSeriesWhere (+1 more)

### Community 57 - "interchange/types.ts"
Cohesion: 0.06
Nodes (61): temporal-polyfill, ContextCandidateEntry, CardExportInput, CardExportResult, CardImportResult, CardUpload, DetectedCard, applyActivationOverrides() (+53 more)

### Community 58 - "handlePromptApiError"
Cohesion: 0.10
Nodes (29): Ctx, dynamic, filenameStem(), GET(), Ctx, DELETE(), dynamic, PATCH() (+21 more)

### Community 59 - "New Relic Monitoring"
Cohesion: 0.09
Nodes (21): env, GHA_RUN_ID, GHA_RUN_NAME, GHA_TOKEN, NEW_RELIC_LICENSE_KEY, jobs, new-relic-exporter, name (+13 more)

### Community 60 - "API Client Utilities"
Cohesion: 0.14
Nodes (18): apiDelete(), apiGet(), apiPatch(), apiPost(), apiPostForm(), ApiRequestError, request(), CraftApiSuccess (+10 more)

### Community 61 - "Dependabot Lockfile Automation"
Cohesion: 0.10
Nodes (20): jobs, update-lockfile, name, on, pull_request, workflow_dispatch, permissions, contents (+12 more)

### Community 62 - "Codex Editor Sections"
Cohesion: 0.17
Nodes (19): CodexChipRemoveButton(), CodexAliasesSection(), CodexAliasesSectionProps, CodexAliasItem(), CodexAliasItemProps, CodexProgressionCard(), CodexProgressionCardProps, CodexProgressionsSection() (+11 more)

### Community 63 - "ImportManuscriptDialog"
Cohesion: 0.15
Nodes (15): errorMessage(), IMPORT_ACCEPT, ImportManuscriptDialog(), buildForm(), handleApplyStructure(), handleConfirm(), handlePreview(), nextNumber() (+7 more)

### Community 64 - "server.ts"
Cohesion: 0.12
Nodes (15): cloudflare.config.ts, @supabase/ssr@0.12.7, @supabase/ssr, LogoutButton(), handleLogout(), createSupabaseBrowserClient(), CookieToSet, updateSession() (+7 more)

### Community 65 - "TypeScript Configuration"
Cohesion: 0.10
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 66 - "Auth and Signup"
Cohesion: 0.19
Nodes (15): dynamic, parseAuthPayload(), POST(), dynamic, parseAuthPayload(), POST(), DEFAULT_TURNSTILE_SITE_KEY, getClientIp() (+7 more)

### Community 67 - "import.test.ts"
Cohesion: 0.15
Nodes (18): blankTitle(), hasBlankTitle(), ImportManuscriptDialogProps, ImportManuscriptResult, plural(), applyStructureOverride(), ImportSceneOverride, ImportStructureOverride (+10 more)

### Community 68 - "story-trope-generator-page.test.tsx"
Cohesion: 0.11
Nodes (25): react-dom@^19.3.1, react-dom, FAQS, INTRO, OG_TITLE, PAGE_DESCRIPTION, PAGE_HEADING, PAGE_TITLE (+17 more)

### Community 69 - "Relation Linker UI"
Cohesion: 0.12
Nodes (22): Modal(), modalInputClasses, modalLabelClasses, ModalProps, RELATION_TYPE_PRESETS, RelationDraft, RelationEditorModalProps, RelationChipData (+14 more)

### Community 70 - "ai-providers.test.ts"
Cohesion: 0.20
Nodes (16): DOCX_STYLE_MAP, buildManuscript(), ensureAct(), ensureChapter(), ensureScene(), startScene(), countWords(), inferLevels() (+8 more)

### Community 71 - "character-backstory/service.ts"
Cohesion: 0.14
Nodes (24): dynamic, limiters, POST(), dynamic, limiters, POST(), asTrimmedString(), BACKSTORY_BODY_MAX_LENGTH (+16 more)

### Community 72 - "codex-ui.test.ts"
Cohesion: 0.13
Nodes (11): CodexChipRemoveButtonProps, CodexManager(), CodexManagerProps, TYPE_PILLS, CodexPage(), dynamic, a11yClasses, mockGetEntryAction (+3 more)

### Community 73 - "trope-premise/input.ts"
Cohesion: 0.15
Nodes (16): AiBackstoryOptions, BackstoryDeps, BackstoryFallbackReason, BackstoryResult, AiFailureReason, Counter, GLOBAL_RATE_LIMIT_KEY, RateLimiter (+8 more)

### Community 74 - "Docker Test Environment"
Cohesion: 0.12
Nodes (16): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, interval, retries, start_period, test, timeout (+8 more)

### Community 75 - "interchange/service.ts"
Cohesion: 0.26
Nodes (10): prisma/contract.prisma, createDbClient(), createRequestDbClient(), getDbClient(), getRequestDbClient, getSingletonDbClient(), getValidDbUrl(), globalForPrisma (+2 more)

### Community 76 - "story-trope-generator.test.ts"
Cohesion: 0.08
Nodes (20): CONTINUITY_LINES, CRAFT_SECTIONED_SYSTEM_BODY, CRAFT_SYSTEM_BODY, CRAFT_TOOLS, CraftInputDefaults, defineTool(), DESCRIBE, DESCRIBE_USER_BODY (+12 more)

### Community 77 - "CodexEditor.tsx"
Cohesion: 0.09
Nodes (28): CODEX_TYPES, CodexEditor(), deleteProgressionGuard(), handleAddAlias(), handleAddTag(), handleDelete(), handleDeleteAlias(), handleDeleteTag() (+20 more)

### Community 78 - "Relation Adjacency Engine"
Cohesion: 0.15
Nodes (9): AdjacencyHop, ExpandedEntry, ExpandFromSeedInput, ExpandFromSeedResult, RelationEdge, RelationEngine, dfs(), RelationTraversalDirection (+1 more)

### Community 79 - "trope-premise/openrouter.ts"
Cohesion: 0.12
Nodes (25): AiBackstoryOutcome, BACKSTORY_JSON_SCHEMA, BACKSTORY_MAX_LENGTH, BACKSTORY_MAX_TOKENS, BACKSTORY_MIN_LENGTH, BACKSTORY_TIMEOUT_MS, buildBackstoryMessages(), flavorLabel() (+17 more)

### Community 80 - "Cloudflare Worker Config"
Cohesion: 0.17
Nodes (11): PRODUCTION_LOG_DESTINATIONS, PRODUCTION_TRACE_DESTINATIONS, resolveObservabilityConfig(), responseStoreServiceBinding, @vinext/cloudflare@^1.3.3, cf@^1.0.0-rc.1, @cloudflare/vite-plugin@^2.0.0-rc.1, cf (+3 more)

### Community 81 - "Prisma Request Scoping"
Cohesion: 0.15
Nodes (8): vinext@^1.4.4, vinext, BoundTransaction, FakeClient, globalForPrisma, loadPrismaModule(), { postgres }, TransactionOutcome

### Community 82 - "ai-credentials-service.test.ts"
Cohesion: 0.27
Nodes (11): ContextInspectorDrawer(), WritingWorkspace(), createNode(), deleteNode(), moveNode(), renameNode(), renderCenter(), renderOutlineRail() (+3 more)

### Community 83 - "import.test.ts"
Cohesion: 0.29
Nodes (12): collapse(), elementText(), walk(), htmlToBlocks(), push(), visit(), isElement(), isItalicOnly() (+4 more)

### Community 84 - "Auth UI Components"
Cohesion: 0.25
Nodes (5): mockPush, mockRefresh, mockRouter, mockSignOut, renderAndCapture()

### Community 85 - "character-card.ts"
Cohesion: 0.27
Nodes (7): metadata, RootLayout(), BetterStackConfig, buildBetterStackInitScript(), buildHostnameEnvironmentExpression(), PRODUCTION_ANALYTICS_HOSTNAMES, serializeForInlineScript()

### Community 86 - "execute.ts"
Cohesion: 0.27
Nodes (10): resolveAgentName(), StageConsolePanel(), runNextBeat(), StageConsolePanelProps, TranscriptEntry, nextFixtureBeat(), RehearsalBeat, STAGE_FIXTURE_AGENTS (+2 more)

### Community 87 - "Interchange Matrix Definitions"
Cohesion: 0.18
Nodes (12): dynamic, GET(), getInterchangeMatrix(), InterchangeMatrixDocument, InterchangeSupport, InterchangeVariant, V1_INTERCHANGE_MATRIX, V1_INTERCHANGE_POLICY (+4 more)

### Community 88 - "generate.ts"
Cohesion: 0.12
Nodes (16): BuildScenePromptInput, DEFAULT_AI_GATEWAY_BASE_URL, DEFAULT_MAX_CONTENT_CHARS_FOR_PROMPT, DEFAULT_MAX_OUTPUT_TOKENS, GatewayChatResponse, GenerateTextOptions, GENERATION_MODES, MAX_OUTPUT_TOKENS (+8 more)

### Community 89 - "Postgres Container Config"
Cohesion: 0.18
Nodes (11): password, username, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, credentials, env, image (+3 more)

### Community 90 - "name-generator.test.ts"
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

### Community 95 - "@testing-library/react"
Cohesion: 0.15
Nodes (9): @testing-library/react, LoadState, ProgressionCard, ProgressionTimelineDrawer(), ProgressionMode, flattenScenesInReadingOrder(), SceneCoordinate, Handler (+1 more)

### Community 96 - "codex-ui.test.ts"
Cohesion: 0.33
Nodes (6): ByokCredentialsPanel(), onSubmit(), hintDisplay(), PROVIDERS, CredentialDto, mockCredentials

### Community 97 - "Context Inspector UI"
Cohesion: 0.24
Nodes (7): ContextInspectorDrawerProps, SOURCES, ContextEntrySource, ContextInspection, mockFetch(), props, response()

### Community 98 - "waitlist/route.ts"
Cohesion: 0.19
Nodes (13): dynamic, errorResponse(), POST(), ReadBodyResult, readBoundedText(), tooLarge(), addWaitlistSignup(), isWaitlistSelfReferrer() (+5 more)

### Community 99 - "ai-generate.test.ts"
Cohesion: 0.12
Nodes (24): dynamic, POST(), buildSceneMessages(), DEFAULT_AI_MODEL, isAiConfigured(), DbOrm, ensureCodexEntryQuota(), ensureNovelQuota() (+16 more)

### Community 100 - "AiAssistantDrawer.tsx"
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

### Community 106 - "craft-show-dont-tell.test.ts"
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

### Community 129 - "CraftPanel"
Cohesion: 0.15
Nodes (13): COPIED_FEEDBACK_MS, listCraftTools(), toCraftToolDto(), dto(), builtIn(), DESCRIBE, EXPAND, EXPANDish (+5 more)

### Community 130 - "prompts-contracts.test.ts"
Cohesion: 0.14
Nodes (17): GenerationMode, PromptComponentContract, PortablePromptComponent, API Routes, Modules, Prompts & Portable Component Contracts (`src/lib/prompts`), Purpose, Verification (+9 more)

### Community 131 - "PricingTable.tsx"
Cohesion: 0.21
Nodes (14): limitsFootnote(), manageBilling(), ManagePlanButton(), periodDisplay(), postJson(), priceDisplay(), PricingTable(), PricingTableProps (+6 more)

### Community 132 - "ai-credentials-api.test.ts"
Cohesion: 0.32
Nodes (13): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), PUT(), getAuthenticatedUser() (+5 more)

### Community 133 - "trope-premise.test.ts"
Cohesion: 0.27
Nodes (11): toEpochMs(), toIsoString(), clearDraft(), draftKey(), isDraftRecoverable(), isDraftStorageAvailable(), loadDraft(), saveDraft() (+3 more)

### Community 134 - "WritingWorkspace.tsx"
Cohesion: 0.09
Nodes (24): ArchitectRail(), progressionSummary(), MentionGroup, MentionsPanel(), MentionsPanelProps, MODES, ModeSwitcher(), ModeSwitcherProps (+16 more)

### Community 135 - "trope-premise/openrouter.ts"
Cohesion: 0.19
Nodes (13): ChatMessage, buildPremiseMessages(), COPY_RULE_VIOLATIONS, hasWrittenDate(), MONTHS, parsePremiseContent(), PREMISE_JSON_SCHEMA, PREMISE_MAX_LENGTH (+5 more)

### Community 136 - "trope-premise/input.ts"
Cohesion: 0.27
Nodes (10): findTrope(), GenreFilter, Trope, ParsedPremiseInput, parseGenre(), parsePremiseInput(), PREMISE_BODY_MAX_LENGTH, ComboTrope (+2 more)

### Community 137 - "seo-canonical-metadata.test.ts"
Cohesion: 0.22
Nodes (7): metadata, metadata, metadata, metadata, AUTH_PAGE_ROBOTS, NOINDEX_ROBOTS, PUBLIC_PAGES

### Community 138 - "settings/page.tsx"
Cohesion: 0.29
Nodes (5): PromptSummary, SystemPromptsPanel(), SettingsPage(), mockGetUser, mockRedirect

### Community 139 - "vite-plus"
Cohesion: 0.32
Nodes (4): vite-plus, dynamic, GET(), ENTRIES

### Community 140 - "[id]/page.tsx"
Cohesion: 0.20
Nodes (12): @supabase/supabase-js, ALLOWED_OTP_TYPES, dynamic, GET(), hasControlCharacters(), resolveSafeRedirectUrl(), dynamic, NovelWorkspacePage() (+4 more)

### Community 141 - "craft-show-dont-tell.test.ts"
Cohesion: 0.11
Nodes (22): AiError, CraftResult, findMarkers(), malformed(), markerPattern(), MAX_CRAFT_OUTPUT_CHARS, parseDiagnosisAndProse(), shapeCraftResult() (+14 more)

### Community 142 - "byPositionThenCreated"
Cohesion: 0.33
Nodes (5): API Routes, Public Contracts & Invariants, Purpose, Verification, Writing & Outline Structure (`src/lib/writing`)

### Community 143 - "Billing, Plans & Entitlements (`src/lib/billing`)"
Cohesion: 0.33
Nodes (5): Billing, Plans & Entitlements (`src/lib/billing`), Environment Variables & API Routes, Public Contracts & Invariants, Purpose, Verification

### Community 144 - "Manuscript Import (`src/lib/import`)"
Cohesion: 0.40
Nodes (4): API Route, Manuscript Import (`src/lib/import`), Purpose, Verification

## Knowledge Gaps
- **11 isolated node(s):** `PATH`, `PATH`, `Codex Engines`, `Code Review Graph Instructions`, `AI Capabilities` (+6 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1053 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vite-plus` connect `vite-plus` to `providers/index.ts`, `tools.ts`, `Export and Component Routes`, `webhook/route.ts`, `Character Backstory Input`, `Prompt Generation Engine`, `craft/client.ts`, `CodexEditor`, `resolve.ts`, `Codex API Routes`, `Test Database Setup`, `credentials/service.ts`, `story-trope-generator.test.ts`, `export/service.ts`, `Project Dependencies`, `ByokCredentialsPanel.tsx`, `Library Creation UI`, `Tool Contract Definitions`, `portable.ts`, `validation.ts`, `Codex Interchange Routes`, `prompts/index.ts`, `createSupabaseServerClient`, `writing/service.ts`, `Codex Creation Modals`, `Context Assembly Engine`, `interchange/png.ts`, `Rich Text Editor`, `SEO and Metadata`, `NameResults.tsx`, `Context Inspection Formatting`, `novel-structure-lock.test.ts`, `[id]/import/route.ts`, `Outliner Drag-and-Drop`, `Credential Encryption`, `vite-plus`, `Prisma ORM Setup`, `Turnstile Bot Protection`, `vite-plus`, `character-name-generator/page.tsx`, `Workspace Theme Settings`, `NovelOutline`, `Token Budget Visualization`, `checkout/route.ts`, `pages.test.ts`, `interchange/types.ts`, `handlePromptApiError`, `API Client Utilities`, `Codex Editor Sections`, `ImportManuscriptDialog`, `server.ts`, `Auth and Signup`, `import.test.ts`, `story-trope-generator-page.test.tsx`, `Relation Linker UI`, `character-backstory/service.ts`, `codex-ui.test.ts`, `interchange/service.ts`, `CodexEditor.tsx`, `Relation Adjacency Engine`, `Cloudflare Worker Config`, `Prisma Request Scoping`, `Auth UI Components`, `character-card.ts`, `Interchange Matrix Definitions`, `generate.ts`, `character-backstory.test.ts`, `@testing-library/react`, `codex-ui.test.ts`, `Context Inspector UI`, `waitlist/route.ts`, `ai-generate.test.ts`, `AiAssistantDrawer.tsx`, `craft-show-dont-tell.test.ts`, `CraftPanel`, `PricingTable.tsx`, `ai-credentials-api.test.ts`, `trope-premise.test.ts`, `WritingWorkspace.tsx`, `seo-canonical-metadata.test.ts`, `settings/page.tsx`, `[id]/page.tsx`, `craft-show-dont-tell.test.ts`?**
  _High betweenness centrality (0.356) - this node is a cross-community bridge._
- **What connects `PATH`, `PATH`, `Codex Engines` to the rest of the system?**
  _11 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `providers/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059751735745844727 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Codex Creation Modals` to `CraftPanel`, `PricingTable.tsx`, `WritingWorkspace.tsx`, `craft/client.ts`, `settings/page.tsx`, `story-trope-generator/page.tsx`, `vite-plus`, `Project Dependencies`, `Library Creation UI`, `validation.ts`, `Rich Text Editor`, `NameResults.tsx`, `Outliner Drag-and-Drop`, `Runtime Dependencies`, `vite-plus`, `Turnstile Bot Protection`, `character-name-generator/page.tsx`, `Workspace Theme Settings`, `SceneEditor.tsx`, `NovelOutline`, `Token Budget Visualization`, `checkout/route.ts`, `pages.test.ts`, `API Client Utilities`, `Codex Editor Sections`, `ImportManuscriptDialog`, `server.ts`, `import.test.ts`, `story-trope-generator-page.test.tsx`, `Relation Linker UI`, `codex-ui.test.ts`, `CodexEditor.tsx`, `Auth UI Components`, `execute.ts`, `name-generator.test.ts`, `@testing-library/react`, `codex-ui.test.ts`, `Context Inspector UI`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `tools.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12588652482269502 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Build and Deployment Scripts` to `Project Dependencies`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Export and Component Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.12173913043478261 - nodes in this community are weakly interconnected._