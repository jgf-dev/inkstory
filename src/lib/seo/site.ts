/**
 * Crawler-facing site configuration: the canonical origin, the public pages
 * listed in `/sitemap.xml`, and the private prefixes `/robots.txt` keeps
 * crawlers out of.
 *
 * Add new public pages (e.g. a new `/tools/*` generator) to `PUBLIC_PAGES`
 * so they show up in the sitemap.
 */
import { NAME_GENERATOR_PATH } from "@/lib/tools/name-generator/params";
import { TROPE_GENERATOR_PATH } from "@/lib/tools/story-tropes/params";

export const SITE_URL = "https://syncodex.xyz";
export const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;

export type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

export interface PublicPage {
  /** Absolute path on the site, starting with `/`. */
  path: string;
  changeFrequency: ChangeFrequency;
  /** Relative priority between 0 and 1. */
  priority: number;
}

export const PUBLIC_PAGES: readonly PublicPage[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: NAME_GENERATOR_PATH, changeFrequency: "monthly", priority: 0.8 },
  { path: TROPE_GENERATOR_PATH, changeFrequency: "monthly", priority: 0.8 },
  { path: "/waitlist", changeFrequency: "monthly", priority: 0.6 },
];
// `/login` and `/signup` are excluded because auth forms are marked `noindex, follow`.
// `/tools/adult-writing-prompt-generator` stays out: that page is noindex
// until the STO-1315 launch blockers (age gate, /privacy, /terms) clear.

/** Signed-in app surfaces, API routes and auth callbacks: not for crawlers. */
export const DISALLOWED_PREFIXES: readonly string[] = ["/api/", "/auth/", "/dashboard"];

/** Builds the canonical absolute URL for a site path. */
export function absoluteUrl(path: string): string {
  if (!path.startsWith("/")) {
    throw new Error(`Site paths must start with "/": ${path}`);
  }
  return `${SITE_URL}${path}`;
}

function pathWithoutQueryOrHash(path: string): string {
  const cut = path.search(/[?#]/);
  return cut === -1 ? path : path.slice(0, cut);
}

/**
 * Canonical URL and matching Open Graph URL for a public page.
 * Query strings and hashes are stripped so shareable tool filters
 * do not leak into `<link rel="canonical">` or `og:url`.
 */
export function publicPageSeo(path: string): {
  alternates: { canonical: string };
  openGraph: { url: string };
} {
  const url = absoluteUrl(pathWithoutQueryOrHash(path));
  return {
    alternates: { canonical: url },
    openGraph: { url },
  };
}

/** Authenticated app surfaces should not be indexed and get no canonical. */
export const NOINDEX_ROBOTS = { index: false, follow: false } as const;

/** Auth entry forms (`/login`, `/signup`) should stay out of search indexes while letting crawlers follow links. */
export const AUTH_PAGE_ROBOTS = { index: false, follow: true } as const;

export interface RobotsRule {
  userAgent: string;
  allow: string;
  disallow: string[];
}

export interface RobotsConfig {
  rules: RobotsRule[];
  sitemap: string;
}

export function buildRobots(): RobotsConfig {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [...DISALLOWED_PREFIXES] }],
    sitemap: SITEMAP_URL,
  };
}

export interface SitemapEntry {
  url: string;
  changeFrequency: ChangeFrequency;
  priority: number;
}

export function buildSitemap(pages: readonly PublicPage[] = PUBLIC_PAGES): SitemapEntry[] {
  return pages.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
