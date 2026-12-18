import { buildLlmsTxt } from "@/lib/seo/llms";

/** Served at `/llms.txt` for AI crawlers and agents. */
export function GET(): Response {
  return new Response(buildLlmsTxt(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
