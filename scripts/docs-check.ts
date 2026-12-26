/**
 * Deterministic documentation & Mermaid validator CLI (`bun run docs:check`).
 */

import { runRepoDocsCheck } from "./docs-check-lib";

const result = runRepoDocsCheck(process.cwd());

if (result.issues.length === 0) {
  console.log(
    `docs:check passed (${result.checkedFiles} markdown files, ${result.models} models, ${result.enums} enums, ${result.apiRoutes} API routes, ${result.craftTools} craft tools)`,
  );
  process.exit(0);
}

console.error(`docs:check found ${result.issues.length} issue(s):`);
for (const issue of result.issues) {
  const location = issue.line !== undefined ? `${issue.file}:${issue.line}` : issue.file;
  console.error(`  ${location} [${issue.rule}] ${issue.message}`);
}
process.exit(1);
