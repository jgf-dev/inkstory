import { describe, expect, it } from "vite-plus/test";
import { metadata as dashboardMetadata } from "../src/app/dashboard/layout";
import { metadata as rootMetadata } from "../src/app/layout";
import { metadata as loginMetadata } from "../src/app/login/page";
import { metadata as homeMetadata } from "../src/app/page";
import { metadata as signupMetadata } from "../src/app/signup/page";
import { metadata as adultPromptMetadata } from "../src/app/tools/adult-writing-prompt-generator/page";
import { metadata as nameGeneratorMetadata } from "../src/app/tools/character-name-generator/page";
import { metadata as tropeGeneratorMetadata } from "../src/app/tools/story-trope-generator/page";
import { metadata as waitlistMetadata } from "../src/app/waitlist/page";
import { SITE_URL, absoluteUrl, publicPageSeo } from "../src/lib/seo/site";
import { PROMPT_GENERATOR_PATH } from "../src/lib/tools/adult-prompts/params";
import { NAME_GENERATOR_PATH } from "../src/lib/tools/name-generator/params";
import { TROPE_GENERATOR_PATH } from "../src/lib/tools/story-tropes/params";

const PUBLIC_PAGES = [
  { path: "/", metadata: homeMetadata },
  { path: "/waitlist", metadata: waitlistMetadata },
  { path: "/login", metadata: loginMetadata },
  { path: "/signup", metadata: signupMetadata },
  { path: NAME_GENERATOR_PATH, metadata: nameGeneratorMetadata },
  { path: TROPE_GENERATOR_PATH, metadata: tropeGeneratorMetadata },
  { path: PROMPT_GENERATOR_PATH, metadata: adultPromptMetadata },
] as const;

describe("root metadataBase @S8fffe393", () => {
  it("uses the canonical origin from site.ts @Te007359b", () => {
    expect(String(rootMetadata.metadataBase)).toBe(`${SITE_URL}/`);
  });
});

describe("public page canonicals (STO-1331) @Sa1bde444", () => {
  it.each(PUBLIC_PAGES)(
    "$path sets alternates.canonical and openGraph.url to the path-only absolute URL",
    ({ path, metadata }) => {
      const expected = publicPageSeo(path);
      expect(metadata.alternates).toEqual(expected.alternates);
      expect(metadata.openGraph).toMatchObject(expected.openGraph);
      expect(expected.alternates.canonical).toBe(absoluteUrl(path));
      expect(expected.alternates.canonical).not.toMatch(/[?#]/);
      expect(expected.openGraph.url).not.toMatch(/[?#]/);
    },
  );
});

describe("unique SEO titles and descriptions for /, /login, /signup", () => {
  const CORE_PAGES = [
    { path: "/", metadata: homeMetadata },
    { path: "/login", metadata: loginMetadata },
    { path: "/signup", metadata: signupMetadata },
  ] as const;

  it("uses unique, descriptive titles (35-65 chars) distinct from the root fallback", () => {
    const rootTitle = typeof rootMetadata.title === "string" ? rootMetadata.title : "";
    const titles = CORE_PAGES.map(({ metadata }) =>
      typeof metadata.title === "string" ? metadata.title : "",
    );
    expect(new Set(titles).size).toBe(CORE_PAGES.length);
    for (const title of titles) {
      expect(title).not.toBe(rootTitle);
      expect(title.length).toBeGreaterThanOrEqual(35);
      expect(title.length).toBeLessThanOrEqual(65);
    }
  });

  it("uses unique meta descriptions distinct from the root fallback", () => {
    const descriptions = CORE_PAGES.map(({ metadata }) => metadata.description ?? "");
    expect(new Set(descriptions).size).toBe(CORE_PAGES.length);
    for (const description of descriptions) {
      expect(description).not.toBe(rootMetadata.description);
      expect(description.length).toBeGreaterThanOrEqual(70);
    }
  });

  it("marks /login and /signup noindex, follow while keeping / indexable", () => {
    expect(loginMetadata.robots).toEqual({ index: false, follow: true });
    expect(signupMetadata.robots).toEqual({ index: false, follow: true });
    expect(homeMetadata.robots).toBeUndefined();
  });
});

describe("unique SEO titles and descriptions for /, /login, /signup", () => {
  const CORE_PAGES = [
    { path: "/", metadata: homeMetadata },
    { path: "/login", metadata: loginMetadata },
    { path: "/signup", metadata: signupMetadata },
  ] as const;

  it("uses unique, descriptive titles (35-65 chars) distinct from the root fallback", () => {
    const rootTitle = typeof rootMetadata.title === "string" ? rootMetadata.title : "";
    const titles = CORE_PAGES.map(({ metadata }) =>
      typeof metadata.title === "string" ? metadata.title : "",
    );
    expect(new Set(titles).size).toBe(CORE_PAGES.length);
    for (const title of titles) {
      expect(title).not.toBe(rootTitle);
      expect(title.length).toBeGreaterThanOrEqual(35);
      expect(title.length).toBeLessThanOrEqual(65);
    }
  });

  it("uses unique meta descriptions distinct from the root fallback", () => {
    const descriptions = CORE_PAGES.map(({ metadata }) => metadata.description ?? "");
    expect(new Set(descriptions).size).toBe(CORE_PAGES.length);
    for (const description of descriptions) {
      expect(description).not.toBe(rootMetadata.description);
      expect(description.length).toBeGreaterThanOrEqual(70);
    }
  });

  it("marks /login and /signup noindex, follow while keeping / indexable", () => {
    expect(loginMetadata.robots).toEqual({ index: false, follow: true });
    expect(signupMetadata.robots).toEqual({ index: false, follow: true });
    expect(homeMetadata.robots).toBeUndefined();
  });
});

describe("authenticated route metadata @Se94f1228", () => {
  it("noindexes /dashboard and does not emit a canonical or og:url @Td5b062da", () => {
    expect(dashboardMetadata.robots).toEqual({ index: false, follow: false });
    expect(dashboardMetadata.alternates).toBeUndefined();
    expect(dashboardMetadata.openGraph).toBeUndefined();
  });
});
