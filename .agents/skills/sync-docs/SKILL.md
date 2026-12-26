---
name: sync-docs
description: Audit changed source files against InkStory's mapped architecture docs, subsystem READMEs, and Mermaid diagrams, update stale prose or diagrams, and validate with `bun run docs:check`.
---

# Sync Docs & Diagrams

Use this skill before opening or finalizing a pull request (or when triggered via `/oc sync-docs` on GitHub).

## Procedure

1. **Identify impacted docs**
   - Run `bun run docs:drift` (or pass `-- --base <ref> --head <ref>` for a specific range).
   - Note every subsystem marked `[needs-review]` and every mapped doc listed in `docs/docs-map.json`.
   - Also check `README.md` if API routes or env vars changed, and `CHANGELOG.md` for user-visible features or fixes.

2. **Read source alongside mapped docs**
   - Inspect `git diff origin/main...HEAD` and read every changed source file and its mapped docs (`ARCHITECTURE.md`, `docs/*.md`, `src/lib/*/README.md`).
   - Do **not** guess behavior from commit titles or filenames — verify directly in source.

3. **Audit invariants & Mermaid diagrams**
   - **Security & failure invariants**: Verify auth checks, SSRF/DNS guards, fail-closed gates, rejected formats (e.g., `zTXt`/`iTXt`), and non-fallback BYOK rules.
   - **Execution order in sequence diagrams**: Verify the exact call sequence in Mermaid `sequenceDiagram` blocks matches source (e.g., capability checks before decrypt/DNS).
   - **Schema & API tables**: Confirm Prisma model/enum names, REST routes (including public vs. authenticated notes), Craft tool IDs, and Worker secret vs. local `.env.local` names match code.
   - **Mermaid rendering safety**: Never embed raw HTML-like tags (such as `<codex_context>`) inside Mermaid labels — use plain text or escaped entities.

4. **Update minimally**
   - Edit only stale or missing sections.
   - Avoid adding volatile test-file counts (`132 Vitest suites`, `21 DB_TEST_FILES`) in hand-written prose; point to `tests/` and `DB_TEST_FILES` in `vite.config.ts` instead.

5. **Validate and summarize**
   - Run `bun run format && bun run docs:check`.
   - Report which docs and diagrams were updated (or confirm none needed changes) and paste the `docs:check` result.
