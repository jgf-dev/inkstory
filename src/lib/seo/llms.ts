/**
 * Plain-text `llms.txt` directory for AI assistants and crawlers.
 *
 * Follows the llms.txt convention (https://llmstxt.org/) with canonical
 * `syncodex.xyz` URLs derived from `site.ts` so links never drift.
 */
import { absoluteUrl, SITE_URL } from "@/lib/seo/site";
import { NAME_GENERATOR_PATH } from "@/lib/tools/name-generator/params";
import { TROPE_GENERATOR_PATH } from "@/lib/tools/story-tropes/params";

export const LLMS_TXT_PATH = "/llms.txt";

export function buildLlmsTxt(): string {
  return [
    "# Syncodex (InkStory)",
    "",
    "> Syncodex (InkStory) is an AI-aware novel-writing and world-building workspace for fiction authors. It combines a structured Story Codex (characters, locations, items, factions, lore), relation graphs, scene-ordered progressions, and a distraction-free scene editor with token-budgeted AI context assembly.",
    "",
    "## Core Pages",
    "",
    `- [Home](${absoluteUrl("/")}): Overview of the Story Codex, relation graph expansion, temporal progressions, pricing, and FAQ.`,
    `- [Join the Waitlist](${absoluteUrl("/waitlist")}): Sign up for product updates and early access to upcoming Syncodex releases.`,
    "",
    "## Free Writing Tools",
    "",
    `- [Character Name Generator](${absoluteUrl(NAME_GENERATOR_PATH)}): Generate genre-aware fantasy, sci-fi, and fiction character names with optional AI backstory ideas.`,
    `- [Story Trope Generator](${absoluteUrl(TROPE_GENERATOR_PATH)}): Combine plot, romance, character, setting, and tone tropes with lockable slots and premise ideas.`,
    "",
    "## Platform Highlights",
    "",
    "- **AI-Aware Story Codex**: Structured story bible entries with aliases, mention detection, and always-included rules.",
    "- **Relation Graphs & Progressions**: Expand related entries automatically and evolve entry descriptions at specific scenes in reading order.",
    "- **Token-Budgeted Context Assembly**: Ranks, deduplicates, and clamps Codex context to your plan's token budget before every AI request.",
    "- **Bring Your Own Key (BYOK) & Craft Studio**: Connect OpenRouter, OpenAI, Anthropic, Ollama, or LM Studio, and run targeted craft tools (describe, expand, rewrite, show-don't-tell, transitions).",
    "- **Series & Manuscript Portability**: Share Codex entries across multi-book series, import `.docx`/`.md`/`.html`, and export manuscripts.",
    "",
    "## Discovery",
    "",
    `- [Sitemap](${SITE_URL}/sitemap.xml): Canonical list of indexable public pages.`,
    `- [Robots](${SITE_URL}/robots.txt): Crawler directives and sitemap reference.`,
    "",
  ].join("\n");
}
