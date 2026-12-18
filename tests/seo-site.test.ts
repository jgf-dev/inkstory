import { describe, expect, it } from "vite-plus/test";
// vinext does not export its metadata renderers; import them directly so the
// tests check the exact text/XML the framework serves.
import { robotsToText, sitemapToXml } from "../node_modules/vinext/dist/server/metadata-routes.js";
import { GET as getLlmsTxt } from "../src/app/llms.txt/route";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { buildLlmsTxt } from "../src/lib/seo/llms";
import {
  HSTS_HEADER_NAME,
  HSTS_HEADER_VALUE,
  SECURITY_HEADER_RULES,
} from "../src/lib/seo/security-headers";
import {
  AUTH_PAGE_ROBOTS,
  DISALLOWED_PREFIXES,
  NOINDEX_ROBOTS,
  PUBLIC_PAGES,
  SITEMAP_URL,
  SITE_URL,
  absoluteUrl,
  buildSitemap,
  publicPageSeo,
} from "../src/lib/seo/site";
import { PROMPT_GENERATOR_PATH } from "../src/lib/tools/adult-prompts/params";
import { NAME_GENERATOR_PATH } from "../src/lib/tools/name-generator/params";
import { TROPE_GENERATOR_PATH } from "../src/lib/tools/story-tropes/params";
import { config as proxyConfig } from "../src/proxy";

describe("absoluteUrl @S13e9fd1d", () => {
  it("joins paths onto the canonical origin @Tf6ac3ead", () => {
    expect(absoluteUrl("/")).toBe("https://syncodex.xyz/");
    expect(absoluteUrl("/waitlist")).toBe("https://syncodex.xyz/waitlist");
  });

  it("rejects relative paths @T032fb9b3", () => {
    expect(() => absoluteUrl("waitlist")).toThrow(/must start with/);
  });
});

describe("publicPageSeo @Sc3c69a6a", () => {
  it("returns a path-only canonical and matching Open Graph URL @T24fdd618", () => {
    expect(publicPageSeo("/")).toEqual({
      alternates: { canonical: "https://syncodex.xyz/" },
      openGraph: { url: "https://syncodex.xyz/" },
    });
    expect(publicPageSeo("/waitlist")).toEqual({
      alternates: { canonical: "https://syncodex.xyz/waitlist" },
      openGraph: { url: "https://syncodex.xyz/waitlist" },
    });
  });

  it("strips query strings and hashes so shareable filters stay out of the canonical @Tfd3f9d75", () => {
    expect(publicPageSeo("/tools/character-name-generator?genre=fantasy&seed=1")).toEqual(
      publicPageSeo("/tools/character-name-generator"),
    );
    expect(publicPageSeo("/waitlist#form")).toEqual(publicPageSeo("/waitlist"));
    expect(publicPageSeo("/login?error=confirmation_failed").alternates.canonical).toBe(
      "https://syncodex.xyz/login",
    );
    expect(publicPageSeo("/signup?ref=1#top").openGraph.url).not.toMatch(/[?#]/);
  });

  it("rejects relative paths @T4e1a733f", () => {
    expect(() => publicPageSeo("waitlist")).toThrow(/must start with/);
  });
});

describe("NOINDEX_ROBOTS and AUTH_PAGE_ROBOTS", () => {
  it("asks crawlers not to index authenticated surfaces", () => {
    expect(NOINDEX_ROBOTS).toEqual({ index: false, follow: false });
  });

  it("marks auth entry pages noindex while allowing link discovery", () => {
    expect(AUTH_PAGE_ROBOTS).toEqual({ index: false, follow: true });
  });
});

describe("robots.txt @S7b44229d", () => {
  it("allows the public site, blocks private prefixes and points at the sitemap @T48dacc8e", () => {
    const config = robots();
    expect(config.sitemap).toBe(SITEMAP_URL);
    expect(config.rules).toEqual([
      { userAgent: "*", allow: "/", disallow: [...DISALLOWED_PREFIXES] },
    ]);

    const text = robotsToText(config);
    expect(text).toContain("User-Agent: *");
    expect(text).toContain("Allow: /");
    expect(text).toContain("Disallow: /api/");
    expect(text).toContain("Disallow: /auth/");
    expect(text).toContain("Disallow: /dashboard");
    expect(text).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  it("never disallows a page listed in the sitemap @T1e7092d2", () => {
    for (const page of PUBLIC_PAGES) {
      for (const prefix of DISALLOWED_PREFIXES) {
        expect(page.path.startsWith(prefix)).toBe(false);
      }
    }
  });
});

describe("sitemap.xml", () => {
  it("lists every indexable public page once with an absolute canonical URL", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls).toEqual([
      "https://syncodex.xyz/",
      "https://syncodex.xyz/tools/character-name-generator",
      "https://syncodex.xyz/tools/story-trope-generator",
      "https://syncodex.xyz/waitlist",
    ]);
    expect(urls).toContain(`https://syncodex.xyz${NAME_GENERATOR_PATH}`);
    expect(urls).toContain(`https://syncodex.xyz${TROPE_GENERATOR_PATH}`);
    expect(urls).not.toContain(`https://syncodex.xyz${PROMPT_GENERATOR_PATH}`);
    expect(urls).not.toContain("https://syncodex.xyz/login");
    expect(urls).not.toContain("https://syncodex.xyz/signup");
    expect(new Set(urls).size).toBe(urls.length);
    for (const entry of entries) {
      expect(entry.priority).toBeGreaterThanOrEqual(0);
      expect(entry.priority).toBeLessThanOrEqual(1);
    }
  });

  it("renders valid sitemap XML @Tbdec241a", () => {
    const xml = sitemapToXml(sitemap());
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain("<loc>https://syncodex.xyz/tools/character-name-generator</loc>");
    expect(xml).toContain("<changefreq>weekly</changefreq>");
  });

  it("builds entries from a custom page list @T21c61a4a", () => {
    expect(buildSitemap([{ path: "/x", changeFrequency: "daily", priority: 0.5 }])).toEqual([
      { url: "https://syncodex.xyz/x", changeFrequency: "daily", priority: 0.5 },
    ]);
  });
});

describe("llms.txt", () => {
  it("serves HTTP 200 text/plain with canonical public links and discovery references", async () => {
    const res = getLlmsTxt();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/plain; charset=utf-8");

    const body = await res.text();
    expect(body).toBe(buildLlmsTxt());
    expect(body).toContain("# Syncodex (InkStory)");
    expect(body).toContain(`${SITE_URL}/`);
    expect(body).toContain(`${SITE_URL}/waitlist`);
    expect(body).toContain(`${SITE_URL}${NAME_GENERATOR_PATH}`);
    expect(body).toContain(`${SITE_URL}${TROPE_GENERATOR_PATH}`);
    expect(body).toContain(`${SITE_URL}/sitemap.xml`);
    expect(body).toContain(`${SITE_URL}/robots.txt`);
  });
});

describe("security headers (HSTS)", () => {
  it("applies Strict-Transport-Security across all routes", () => {
    expect(SECURITY_HEADER_RULES).toContainEqual({
      source: "/:path*",
      headers: [
        {
          key: HSTS_HEADER_NAME,
          value: HSTS_HEADER_VALUE,
        },
      ],
    });
    expect(HSTS_HEADER_VALUE).toContain("max-age=31536000");
    expect(HSTS_HEADER_VALUE).toContain("includeSubDomains");
  });
});

describe("proxy matcher crawler exclusions", () => {
  it("skips robots.txt, sitemap.xml, and llms.txt", () => {
    const pattern = new RegExp(`^${proxyConfig.matcher[0]}$`);
    expect(pattern.test("/robots.txt")).toBe(false);
    expect(pattern.test("/sitemap.xml")).toBe(false);
    expect(pattern.test("/llms.txt")).toBe(false);
    expect(pattern.test("/")).toBe(true);
    expect(pattern.test("/dashboard")).toBe(true);
  });
});
