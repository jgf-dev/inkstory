import { inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vite-plus/test";
import {
  exportFilename,
  ExportError,
  parseExportedMarkdown,
  parseExportOptions,
  renderDocx,
  renderExport,
  renderMarkdown,
  SCENE_BREAK,
  selectExportTree,
  type ExportNovel,
  type ExportOptions,
} from "../src/lib/export";

const novel: ExportNovel = {
  id: "n1",
  title: "The Glass Tide",
  subtitle: "A Novel",
  acts: [
    {
      id: "a1",
      title: "Act One",
      chapters: [
        {
          id: "c1",
          title: "Arrival",
          scenes: [
            {
              id: "s1",
              title: "Harbor",
              subtitle: "Dawn",
              content: "Mira stepped off the ferry.\n\nThe gulls screamed.",
              summary: "Mira arrives.",
            },
            { id: "s2", title: "Inn", subtitle: null, content: "She took a room.", summary: null },
          ],
        },
      ],
    },
    {
      id: "a2",
      title: "Act Two",
      chapters: [
        {
          id: "c2",
          title: "Storm",
          scenes: [
            { id: "s3", title: "Squall", subtitle: null, content: "Rain.", summary: "It rains." },
          ],
        },
      ],
    },
  ],
};

const base: ExportOptions = parseExportOptions(new URLSearchParams());

/** One act, two chapters, two scenes each: exercises per-chapter scene breaks. */
const twoChapters: ExportNovel = {
  id: "n2",
  title: "Two Chapters",
  subtitle: null,
  acts: [
    {
      id: "a1",
      title: "Only Act",
      chapters: ["One", "Two"].map((name, c) => ({
        id: `c${c}`,
        title: `Chapter ${name}`,
        scenes: [0, 1].map((s) => ({
          id: `c${c}s${s}`,
          title: `Scene ${c}.${s}`,
          subtitle: null,
          content: `Prose ${c}.${s}.`,
          summary: null,
        })),
      })),
    },
  ],
};

const untitledScenes = { ...base, includeActTitles: false, includeSceneTitles: false };

/** Reads a UTF-8 entry from an in-memory ZIP buffer using Node's built-in zlib. */
function readZipEntry(buf: Buffer, entryName: string): string {
  const minEocdOffset = Math.max(0, buf.length - 65557);
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= minEocdOffset; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50 && i + 22 + buf.readUInt16LE(i + 20) === buf.length) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error(`Invalid zip archive: EOCD not found while reading "${entryName}"`);
  }

  const cdSize = buf.readUInt32LE(eocdOffset + 12);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  const cdEnd = cdOffset + cdSize;
  let offset = cdOffset;

  while (offset + 46 <= cdEnd) {
    if (buf.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error(`Invalid zip central directory header at offset ${offset}`);
    }
    const method = buf.readUInt16LE(offset + 10);
    const compressedSize = buf.readUInt32LE(offset + 20);
    const nameLen = buf.readUInt16LE(offset + 28);
    const extraLen = buf.readUInt16LE(offset + 30);
    const commentLen = buf.readUInt16LE(offset + 32);
    const localHeaderOffset = buf.readUInt32LE(offset + 42);
    const name = buf.subarray(offset + 46, offset + 46 + nameLen).toString("utf8");
    offset += 46 + nameLen + extraLen + commentLen;

    if (name !== entryName) continue;
    if (buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
      throw new Error(`Invalid zip local file header for "${entryName}"`);
    }
    const lhNameLen = buf.readUInt16LE(localHeaderOffset + 26);
    const lhExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
    const raw = buf.subarray(dataStart, dataStart + compressedSize);
    if (method === 0) return raw.toString("utf8");
    if (method === 8) return inflateRawSync(raw).toString("utf8");
    throw new Error(`Unsupported zip compression method ${method} for "${entryName}"`);
  }

  throw new Error(`Zip entry "${entryName}" not found`);
}

/** Paragraph style + text, in order, from a rendered DOCX. */
function docxParagraphs(buf: Buffer): { style: string | null; text: string }[] {
  const xml = readZipEntry(buf, "word/document.xml");
  return [...xml.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map(([p]) => ({
    style: /<w:pStyle w:val="([^"]+)"/.exec(p)?.[1] ?? null,
    text: [...p.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map((m) => m[1]).join(""),
  }));
}

describe("parseExportOptions @S29293556", () => {
  it("applies defaults @T415a2783", () => {
    expect(base).toEqual({
      format: "md",
      content: "prose",
      includeActTitles: true,
      includeChapterTitles: true,
      includeSceneTitles: true,
      includeSubtitles: true,
      actIds: [],
      chapterIds: [],
      sceneIds: [],
    });
  });

  it("parses all flags and id lists @T10559c77", () => {
    const o = parseExportOptions(
      new URLSearchParams(
        "format=DOCX&content=both&actTitles=0&chapterTitles=no&sceneTitles=false&subtitles=yes&actIds=a1,a2&sceneIds=s1&sceneIds=s2&chapterIds=",
      ),
    );
    expect(o).toMatchObject({
      format: "docx",
      content: "both",
      includeActTitles: false,
      includeChapterTitles: false,
      includeSceneTitles: false,
      includeSubtitles: true,
      actIds: ["a1", "a2"],
      chapterIds: [],
      sceneIds: ["s1", "s2"],
    });
    expect(parseExportOptions(new URLSearchParams("subtitles=1")).includeSubtitles).toBe(true);
  });

  it.each(["format=pdf", "content=notes", "actTitles=maybe"])("rejects %s", (q) => {
    expect(() => parseExportOptions(new URLSearchParams(q))).toThrow(ExportError);
  });
});

describe("selectExportTree @Sdfca4499", () => {
  it("returns everything when nothing is selected @T56ff81fc", () => {
    expect(selectExportTree(novel, base)).toBe(novel);
  });

  it("selects by act, chapter or scene and drops empty branches @T2bdf4244", () => {
    const byScene = selectExportTree(novel, { ...base, sceneIds: ["s2"] });
    expect(byScene.acts.map((a) => a.id)).toEqual(["a1"]);
    expect(byScene.acts[0].chapters[0].scenes.map((s) => s.id)).toEqual(["s2"]);

    const byAct = selectExportTree(novel, { ...base, actIds: ["a2"] });
    expect(byAct.acts.map((a) => a.id)).toEqual(["a2"]);

    const byChapter = selectExportTree(novel, { ...base, chapterIds: ["c1"], sceneIds: ["s3"] });
    expect(
      byChapter.acts.flatMap((a) => a.chapters.flatMap((c) => c.scenes.map((s) => s.id))),
    ).toEqual(["s1", "s2", "s3"]);
  });
});

describe("renderMarkdown @Sa010a10a", () => {
  it("renders headings, subtitles and prose by default @Ta4463bf2", () => {
    const md = renderMarkdown(novel, base);
    expect(md).toContain("# The Glass Tide\n\n_A Novel_");
    expect(md).toContain("## Act One");
    expect(md).toContain("### Arrival");
    expect(md).toContain(
      "#### Harbor\n\n_Dawn_\n\nMira stepped off the ferry.\n\nThe gulls screamed.",
    );
    expect(md).not.toContain("> Mira arrives.");
  });

  it("renders summaries only or both @Tb0e097c6", () => {
    const summaries = renderMarkdown(novel, { ...base, content: "summary" });
    expect(summaries).toContain("> Mira arrives.");
    expect(summaries).not.toContain("ferry");

    const both = renderMarkdown(novel, { ...base, content: "both" });
    expect(both).toContain("> Mira arrives.\n\nMira stepped off the ferry.");
  });

  it("omits act titles and subtitles, and uses scene breaks without scene titles @Ta05507a1", () => {
    const md = renderMarkdown(
      {
        ...novel,
        acts: [
          {
            ...novel.acts[0],
            chapters: [
              {
                ...novel.acts[0].chapters[0],
                scenes: [
                  { ...novel.acts[0].chapters[0].scenes[0], summary: "Line one\n\nLine two" },
                  novel.acts[0].chapters[0].scenes[1],
                ],
              },
            ],
          },
        ],
      },
      {
        ...base,
        content: "both",
        includeActTitles: false,
        includeChapterTitles: false,
        includeSceneTitles: false,
        includeSubtitles: false,
      },
    );
    expect(md).not.toContain("## ");
    expect(md).not.toContain("_A Novel_");
    expect(md).not.toContain("_Dawn_");
    expect(md).toContain("> Line one\n>\n> Line two");
    expect(md.split(SCENE_BREAK)).toHaveLength(2);
  });

  it("does not put a scene break right under an act or chapter heading @T95b5ab70", () => {
    const md = renderMarkdown(novel, { ...base, includeSceneTitles: false });
    expect(md.split(SCENE_BREAK)).toHaveLength(2);
    expect(md).not.toContain(`### Storm\n\n${SCENE_BREAK}`);
  });

  it("resets scene breaks per chapter when chapter titles are shown @Td2557658", () => {
    const md = renderMarkdown(twoChapters, untitledScenes);
    expect(md.split(SCENE_BREAK)).toHaveLength(3);
    expect(md).not.toContain(`### Chapter One\n\n${SCENE_BREAK}`);
    expect(md).not.toContain(`### Chapter Two\n\n${SCENE_BREAK}`);
    expect(md).toContain(`Prose 0.0.\n\n${SCENE_BREAK}\n\nProse 0.1.`);
    expect(md).toContain(`Prose 1.0.\n\n${SCENE_BREAK}\n\nProse 1.1.`);
    expect(md).toContain("Prose 0.1.\n\n### Chapter Two\n\nProse 1.0.");
  });

  it("keeps scene breaks across chapters when no headings separate them @T272e9d8e", () => {
    const md = renderMarkdown(twoChapters, { ...untitledScenes, includeChapterTitles: false });
    expect(md.split(SCENE_BREAK)).toHaveLength(4);
    expect(md).toContain(`Prose 0.1.\n\n${SCENE_BREAK}\n\nProse 1.0.`);
  });

  it("round-trips through parseExportedMarkdown @T1ff37642", () => {
    const parsed = parseExportedMarkdown(renderMarkdown(novel, { ...base, content: "both" }));
    expect(parsed.title).toBe("The Glass Tide");
    expect(parsed.scenes).toEqual([
      {
        act: "Act One",
        chapter: "Arrival",
        title: "Harbor",
        subtitle: "Dawn",
        summary: "Mira arrives.",
        content: "Mira stepped off the ferry.\n\nThe gulls screamed.",
      },
      {
        act: "Act One",
        chapter: "Arrival",
        title: "Inn",
        subtitle: null,
        summary: null,
        content: "She took a room.",
      },
      {
        act: "Act Two",
        chapter: "Storm",
        title: "Squall",
        subtitle: null,
        summary: "It rains.",
        content: "Rain.",
      },
    ]);
    expect(parseExportedMarkdown("preamble\n").scenes).toEqual([]);
  });
});

describe("renderDocx @Seefd8926", () => {
  it("produces a valid DOCX (zip) containing the text @T17fceb25", async () => {
    const buf = await renderDocx(novel, { ...base, content: "both" });
    expect(buf.subarray(0, 2).toString()).toBe("PK");
    const plain = await renderDocx(novel, {
      ...base,
      includeActTitles: false,
      includeChapterTitles: false,
      includeSceneTitles: false,
      includeSubtitles: false,
    });
    expect(plain.subarray(0, 2).toString()).toBe("PK");
    const texts = docxParagraphs(buf).map((p) => p.text);
    expect(texts).toContain("Mira stepped off the ferry.");
    expect(texts).toContain("Mira arrives.");
  });

  it("writes summaries in Word's Quote style, prose in Normal @T40872ff9", async () => {
    const buf = await renderDocx(novel, { ...base, content: "both" });
    const paras = docxParagraphs(buf);
    expect(paras.find((p) => p.text === "Mira arrives.")?.style).toBe("Quote");
    expect(paras.find((p) => p.text === "It rains.")?.style).toBe("Quote");
    expect(paras.find((p) => p.text === "Mira stepped off the ferry.")?.style).not.toBe("Quote");
    const styles = readZipEntry(buf, "word/styles.xml");
    expect(styles).toMatch(/w:styleId="Quote"[\s\S]*?<w:name w:val="Quote"\/>/);
    const xml = readZipEntry(buf, "word/document.xml");
    const quote = xml.split("<w:p>").find((p) => p.includes("Mira arrives."))!;
    expect(quote).not.toContain("<w:i/>");
  });

  it("puts scene breaks between scenes, never right under a chapter heading @Tbcfb86ca", async () => {
    const paras = docxParagraphs(await renderDocx(twoChapters, untitledScenes));
    expect(paras.map((p) => p.text)).toEqual([
      "Two Chapters",
      "Chapter One",
      "Prose 0.0.",
      SCENE_BREAK,
      "Prose 0.1.",
      "Chapter Two",
      "Prose 1.0.",
      SCENE_BREAK,
      "Prose 1.1.",
    ]);
    expect(paras.find((p) => p.text === "Chapter Two")?.style).toBe("Heading2");

    const flat = docxParagraphs(
      await renderDocx(twoChapters, { ...untitledScenes, includeChapterTitles: false }),
    );
    expect(flat.filter((p) => p.text === SCENE_BREAK)).toHaveLength(3);
  });
});

describe("renderExport / exportFilename @S4c7040e6", () => {
  it("names files and sets content types @T3555cf10", async () => {
    expect(exportFilename("The Glass Tide!", "md")).toBe("the-glass-tide.md");
    expect(exportFilename("???", "docx")).toBe("manuscript.docx");
    const md = await renderExport(novel, base);
    expect(md.contentType).toMatch(/text\/markdown/);
    const docx = await renderExport(novel, { ...base, format: "docx" });
    expect(docx.contentType).toMatch(/wordprocessingml/);
    expect(Buffer.isBuffer(docx.body)).toBe(true);
  });
});
