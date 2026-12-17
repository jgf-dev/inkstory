/**
 * OpenRouter call for the trope generator's AI mode (STO-1314), on the shared
 * free-tools client. Output must match a one-field JSON schema and the copy
 * rules below before it is ever rendered.
 */
import {
  DEFAULT_AI_TIMEOUT_MS,
  parseStringFieldContent,
  requestOpenRouterJson,
  type ChatMessage,
  type OpenRouterOptions,
  type OpenRouterOutcome,
} from "@/lib/tools/shared/openrouter";
import { ANY } from "@/lib/tools/story-tropes/types";
import type { PremiseInput } from "./types";

export const PREMISE_MAX_TOKENS = 180;
export const PREMISE_TIMEOUT_MS = DEFAULT_AI_TIMEOUT_MS;
export const PREMISE_MIN_LENGTH = 60;
export const PREMISE_MAX_LENGTH = 600;

export const PREMISE_JSON_SCHEMA = {
  name: "trope_premise",
  strict: true,
  schema: {
    type: "object",
    properties: {
      premise: {
        type: "string",
        description: "Two or three sentences of story premise, plain prose.",
      },
    },
    required: ["premise"],
    additionalProperties: false,
  },
} as const;

/**
 * Copy rules on top of the shared link/currency/markup filter: no pricing,
 * no promises or guarantees, no real-world dates, modern years (1900–2099) or
 * launch timelines, and no product names.
 */
const COPY_RULE_VIOLATIONS = [
  /\b(?:prices?|pricing|priced|discounts?|subscriptions?|subscribe|free trial|refunds?)\b/i,
  /\b(?:guarantee[sd]?|(?:we|i) promise|promise you|you will love|money back)\b/i,
  /\b(?:19|20)\d{2}\b/,
  /\b(?:launch(?:es|ing)? (?:date|day|soon)|coming soon|release date|available now|sign up|pre-?order)\b/i,
  /\b(?:syncodex|inkstory|openrouter)\b/i,
];

const FULL_MONTHS = new Set([
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]);

const ABBR_MONTHS = new Set([
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]);

/** Written calendar dates like "March 3rd", "Jan. 12", "3 March", or "3rd of March". */
const MONTH_DAY_DATE = /\b([A-Z][a-z]{2,8})(\.?) (\d{1,2})(?:st|nd|rd|th)?\b/g;
const DAY_MONTH_DATE = /\b(\d{1,2})(?:st|nd|rd|th)? (?:of )?([A-Z][a-z]{2,8})\b/g;

function isMonthToken(word: string, hasDot: boolean): boolean {
  return hasDot ? ABBR_MONTHS.has(word) : FULL_MONTHS.has(word) || ABBR_MONTHS.has(word);
}

function isCalendarDay(rawDay: string): boolean {
  const day = Number(rawDay);
  return day >= 1 && day <= 31;
}

function hasWrittenDate(text: string): boolean {
  for (const [, word, dot, rawDay] of text.matchAll(MONTH_DAY_DATE)) {
    if (isCalendarDay(rawDay) && isMonthToken(word, dot === ".")) return true;
  }
  for (const [, rawDay, word] of text.matchAll(DAY_MONTH_DATE)) {
    if (isCalendarDay(rawDay) && isMonthToken(word, false)) return true;
  }
  return false;
}

export function violatesCopyRules(text: string): boolean {
  return hasWrittenDate(text) || COPY_RULE_VIOLATIONS.some((pattern) => pattern.test(text));
}

export function buildPremiseMessages(input: PremiseInput): ChatMessage[] {
  const tropeLines = input.tropes.map((trope) => `- ${trope.name}: ${trope.description}`);
  const genre = input.genre === ANY ? "any genre" : input.genre;
  return [
    {
      role: "system",
      content:
        "You write short original story premises for novelists. Reply with JSON only, shaped " +
        'as {"premise": "..."}. Write two or three sentences of plain prose that combine every ' +
        "listed trope into one story setup: who, what they want, and what stands in the way. " +
        "No lists, headings, links, prices, promises, guarantees, real-world dates, years, " +
        "release or launch timelines, products or brand names. Keep it suitable for all audiences.",
    },
    { role: "user", content: `Genre: ${genre}\nTropes:\n${tropeLines.join("\n")}` },
  ];
}

/** Validates the model's message content against the premise schema and copy rules. */
export function parsePremiseContent(content: unknown): string | null {
  const text = parseStringFieldContent(content, {
    field: "premise",
    minLength: PREMISE_MIN_LENGTH,
    maxLength: PREMISE_MAX_LENGTH,
  });
  return text && !violatesCopyRules(text) ? text : null;
}

export function requestAiPremise(
  input: PremiseInput,
  options: OpenRouterOptions,
): Promise<OpenRouterOutcome<string>> {
  return requestOpenRouterJson({
    ...options,
    timeoutMs: options.timeoutMs ?? PREMISE_TIMEOUT_MS,
    title: "Story trope generator",
    messages: buildPremiseMessages(input),
    maxTokens: PREMISE_MAX_TOKENS,
    temperature: 0.9,
    jsonSchema: PREMISE_JSON_SCHEMA,
    parse: parsePremiseContent,
  });
}
