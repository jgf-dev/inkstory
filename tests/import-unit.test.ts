import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import { describe, expect, it } from "vite-plus/test";
import {
  buildManuscript,
  countWords,
  detectedTitleUpdate,
  detectFormat,
  docxToHtml,
  htmlToBlocks,
  ImportError,
  inferLevels,
  isSceneBreak,
  markdownToBlocks,
  parseManuscript,
  previewManuscript,
  type ImportManuscript,
} from "../src/lib/import";
import {
  parseExportedMarkdown,
  parseExportOptions,
  renderDocx,
  renderMarkdown,
  type ExportNovel,
} from "../src/lib/export";

const opts = { summaries: true };

const exportedMd = `# The Glass Tide

_A Novel_

## Act One

### Arrival

#### Harbor

_Dawn_

> Mira arrives.

Mira stepped off the ferry.

The gulls screamed.

#### Inn

She took a room.

## Act Two

### Storm

#### Squall

> It rains.
> Hard.

Rain fell for days.
`;

function shape(m: ImportManuscript) {
  return m.acts.map((a) => ({
    title: a.title,
    chapters: a.chapters.map((c) => ({ title: c.title, scenes: c.scenes.map((s) => s.title) })),
  }));
}

describe("helpers @Se5e51028", () => {
  it("counts words @T57572de5", () => {
    expect(countWords("  Mira stepped — off the ferry. ")).toBe(5);
    expect(countWords("")).toBe(0);
    expect(countWords("l'été 2026 *")).toBe(2);
  });

  it("recognises scene breaks @T001b9f81", () => {
    for (const b of ["* * *", "***", "---", "- - -", "___", "#", "§"]) {
      expect(isSceneBreak(b)).toBe(true);
    }
    expect(isSceneBreak("** bold **")).toBe(false);
    expect(isSceneBreak("--")).toBe(false);
  });

  it("detects formats @Tadc9dffa", () => {
    expect(detectFormat("book.MD")).toBe("md");
    expect(detectFormat("book.markdown")).toBe("md");
    expect(detectFormat("book.htm")).toBe("html");
    expect(detectFormat("book.html")).toBe("html");
    expect(detectFormat("book.docx")).toBe("docx");
    expect(detectFormat("book.txt", "docx")).toBe("docx");
    expect(() => detectFormat("book.pdf")).toThrow(ImportError);
    expect(() => detectFormat("")).toThrow(/Unsupported/);
  });
});

describe("markdown import @S5213340d", () => {
  it("parses the export layout into acts, chapters and scenes @Tf0f6c5a0", () => {
    const m = buildManuscript(markdownToBlocks(exportedMd), opts);
    expect(m.title).toBe("The Glass Tide");
    expect(shape(m)).toEqual([
      { title: "Act One", chapters: [{ title: "Arrival", scenes: ["Harbor", "Inn"] }] },
      { title: "Act Two", chapters: [{ title: "Storm", scenes: ["Squall"] }] },
    ]);
    const harbor = m.acts[0].chapters[0].scenes[0];
    expect(harbor).toEqual({
      title: "Harbor",
      subtitle: "Dawn",
      summary: "Mira arrives.",
      content: "Mira stepped off the ferry.\n\nThe gulls screamed.",
      wordCount: 8,
    });
    expect(m.acts[1].chapters[0].scenes[0].summary).toBe("It rains.\nHard.");
  });

  it("keeps blockquotes as prose when summaries are off @T524e7c8e", () => {
    const m = buildManuscript(markdownToBlocks(exportedMd), { summaries: false });
    const squall = m.acts[1].chapters[0].scenes[0];
    expect(squall.summary).toBeNull();
    expect(squall.content).toBe("It rains.\nHard.\n\nRain fell for days.");
  });

  it("splits chapters on scene breaks and invents act and scene names @Tf3fc46a5", () => {
    const md = "# One\n\nA b.\n\n* * *\n\nC d e.\n\n# Two\n\n***\n\nF.\n";
    const m = buildManuscript(markdownToBlocks(md), opts);
    expect(m.title).toBeNull();
    expect(shape(m)).toEqual([
      {
        title: "Act 1",
        chapters: [
          { title: "One", scenes: ["Scene 1", "Scene 2"] },
          { title: "Two", scenes: ["Scene 1"] },
        ],
      },
    ]);
    expect(previewManuscript(m).totals.words).toBe(6);
  });

  it("treats two levels without breaks as chapter + scene @T377df72b", () => {
    const md = "# Book\n\n## Ch\n\n### S1\n\nx\n\n### S2\n\ny\n\n_not a subtitle_\n";
    const m = buildManuscript(markdownToBlocks(md), opts);
    expect(m.title).toBe("Book");
    expect(shape(m)).toEqual([
      { title: "Act 1", chapters: [{ title: "Ch", scenes: ["S1", "S2"] }] },
    ]);
    expect(m.acts[0].chapters[0].scenes[1].content).toBe("y\n\n_not a subtitle_");
  });

  it("treats two levels with breaks as act + chapter @T4e5ec8b4", () => {
    const md = "## A\n\n### C\n\nx\n\n---\n\ny\n\n## B\n\n### D\n\nz\n";
    expect(inferLevels(markdownToBlocks(md))).toEqual({
      title: null,
      act: 2,
      chapter: 3,
      scene: null,
    });
    const m = buildManuscript(markdownToBlocks(md), opts);
    expect(shape(m)).toEqual([
      { title: "A", chapters: [{ title: "C", scenes: ["Scene 1", "Scene 2"] }] },
      { title: "B", chapters: [{ title: "D", scenes: ["Scene 1"] }] },
    ]);
  });

  it("keeps headings deeper than the scene level as prose @Td23e3f8e", () => {
    const m = buildManuscript(
      markdownToBlocks("# T\n\n## A\n\n### C\n\n#### S\n\nx\n\n##### deep\n"),
      opts,
    );
    expect(m.acts[0].chapters[0].scenes[0].content).toBe("x\n\ndeep");
  });

  it("puts heading-less text in one scene and handles CRLF and repeat subtitles @Tb4bd63d8", () => {
    const m = buildManuscript(markdownToBlocks("Just prose.\r\n\r\nMore."), opts);
    expect(shape(m)).toEqual([
      { title: "Act 1", chapters: [{ title: "Chapter 1", scenes: ["Scene 1"] }] },
    ]);
    expect(m.acts[0].chapters[0].scenes[0].content).toBe("Just prose.\n\nMore.");
    const subs = buildManuscript(
      [
        { type: "subtitle", text: "one" },
        { type: "subtitle", text: "two" },
      ],
      opts,
    );
    expect(subs.acts[0].chapters[0].scenes[0]).toMatchObject({ subtitle: "one", content: "_two_" });
  });

  it("treats quote markers indented up to three spaces as quotes @Ta08c6622", () => {
    expect(markdownToBlocks("para\n   > q1\n  >q2\n    > code")).toEqual([
      { type: "paragraph", text: "para" },
      { type: "quote", text: "q1\nq2" },
      { type: "paragraph", text: "> code" },
    ]);
  });

  it("parses a quote right after a paragraph and text after a quote @T5b8db998", () => {
    expect(markdownToBlocks("para\n> q\nafter")).toEqual([
      { type: "paragraph", text: "para" },
      { type: "quote", text: "q" },
      { type: "paragraph", text: "after" },
    ]);
  });
});

describe("html import @Sa2ef21e5", () => {
  const html = `<!doctype html><html><head><title>x</title><style>p{}</style></head><body>
    <h1>The Glass Tide</h1>
    <h2>Act One</h2><h3>Arrival</h3>
    <h4>Harbor</h4><p><em>Dawn</em></p>
    <blockquote><p>Mira arrives.</p></blockquote>
    <p>Mira stepped <b>off</b> the&nbsp;ferry.</p><p>Line one<br>line two</p>
    <hr><p>After the break.</p>
    <ul><li>A list item</li></ul>
    <h3>Empty</h3>
    <h2>Act Two</h2><h3>Storm</h3><h4>Squall</h4>
    <blockquote>Bare quote</blockquote><p>* * *</p><div>Loose text</div>
    <script>alert(1)</script>
  </body></html>`;

  it("parses headings, subtitles, quotes, breaks and prose @T563565bb", () => {
    const m = buildManuscript(htmlToBlocks(html), opts);
    expect(m.title).toBe("The Glass Tide");
    expect(shape(m)).toEqual([
      {
        title: "Act One",
        chapters: [
          { title: "Arrival", scenes: ["Harbor", "Scene 2"] },
          { title: "Empty", scenes: [] },
        ],
      },
      { title: "Act Two", chapters: [{ title: "Storm", scenes: ["Squall", "Scene 2"] }] },
    ]);
    const [harbor, after] = m.acts[0].chapters[0].scenes;
    expect(harbor.subtitle).toBe("Dawn");
    expect(harbor.summary).toBe("Mira arrives.");
    expect(harbor.content).toBe("Mira stepped off the ferry.\n\nLine one\nline two");
    expect(after.content).toBe("After the break.\n\nA list item");
    expect(m.acts[1].chapters[0].scenes[0].summary).toBe("Bare quote");
    expect(m.acts[1].chapters[0].scenes[1].content).toBe("Loose text");
    expect(JSON.stringify(m)).not.toContain("alert");
  });

  it("previews structure, word counts and warnings @Tea1e33bc", () => {
    const p = previewManuscript(buildManuscript(htmlToBlocks(html), opts));
    expect(p.totals).toEqual({ acts: 2, chapters: 3, scenes: 4, words: 17, summaries: 2 });
    expect(p.acts[0].wordCount).toBe(15);
    expect(p.acts[0].chapters[0].scenes[0]).toEqual({
      title: "Harbor",
      wordCount: 9,
      hasSummary: true,
    });
    expect(p.warnings).toEqual(['Chapter "Empty" has no scenes.']);
    expect(
      previewManuscript({ title: null, subtitle: null, acts: [{ title: "A", chapters: [] }] })
        .warnings,
    ).toEqual(['Act "A" has no chapters.', "No content was found to import."]);
    const empty = previewManuscript({
      title: null,
      subtitle: null,
      acts: [
        {
          title: "A",
          chapters: [
            {
              title: "C",
              scenes: [{ title: "S", subtitle: null, summary: null, content: "", wordCount: 0 }],
            },
          ],
        },
      ],
    });
    expect(empty.warnings).toEqual(['Scene "S" in "C" is empty.']);
  });

  it("marks a class=subtitle paragraph and ignores empty nodes @T95efd236", () => {
    expect(htmlToBlocks('<p class="subtitle">Sub</p><p> </p><h2> </h2>text')).toEqual([
      { type: "subtitle", text: "Sub" },
      { type: "paragraph", text: "text" },
    ]);
  });
});

describe("docx import @S1bfd941e", () => {
  it("maps Word heading styles and quotes @T98f42b42", async () => {
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({ text: "Book", heading: HeadingLevel.TITLE }),
            new Paragraph({ text: "Part I", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ text: "One", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ text: "Opening", heading: HeadingLevel.HEADING_3 }),
            new Paragraph({ text: "The summary.", style: "Quote" }),
            new Paragraph({ children: [new TextRun("Some prose here.")] }),
          ],
        },
      ],
    });
    const buffer = await Packer.toBuffer(doc);
    const m = await parseManuscript(buffer, "docx", opts);
    expect(m.title).toBe("Book");
    expect(shape(m)).toEqual([
      { title: "Part I", chapters: [{ title: "One", scenes: ["Opening"] }] },
    ]);
    expect(m.acts[0].chapters[0].scenes[0]).toMatchObject({
      summary: "The summary.",
      content: "Some prose here.",
      wordCount: 3,
    });
  });

  it("rejects a broken docx @T05f7dca0", async () => {
    await expect(docxToHtml(Buffer.from("not a zip"))).rejects.toMatchObject({ status: 400 });
  });

  it("parses md and html from strings @T76f54b40", async () => {
    expect((await parseManuscript("# T\n\n## A\n\n### C\n\n#### S\n\nx", "md", opts)).title).toBe(
      "T",
    );
    expect((await parseManuscript(Buffer.from("<h1>T</h1><p>x</p>"), "html", opts)).title).toBe(
      "T",
    );
  });
});

describe("export → import round-trip (in memory) @S277ea33b", () => {
  const novel: ExportNovel = {
    id: "n1",
    title: "The Glass Tide",
    subtitle: null,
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
                content: "Mira stepped off.\n\nGulls.",
                summary: "Arrives.",
              },
              {
                id: "s2",
                title: "Inn",
                subtitle: null,
                content: "She took a room.",
                summary: null,
              },
            ],
          },
        ],
      },
    ],
  };
  const all = parseExportOptions(new URLSearchParams("content=both"));

  it("markdown matches parseExportedMarkdown @T01c22759", async () => {
    const md = renderMarkdown(novel, all);
    const m = await parseManuscript(md, "md", opts);
    const scenes = m.acts.flatMap((a) =>
      a.chapters.flatMap((c) =>
        c.scenes.map((s) => ({
          act: a.title,
          chapter: c.title,
          title: s.title,
          subtitle: s.subtitle,
          summary: s.summary,
          content: s.content,
        })),
      ),
    );
    expect(scenes).toEqual(parseExportedMarkdown(md).scenes);
  });

  it("docx keeps structure and prose @T017f4180", async () => {
    const prose = parseExportOptions(new URLSearchParams());
    const m = await parseManuscript(await renderDocx(novel, prose), "docx", opts);
    expect(m.title).toBe("The Glass Tide");
    expect(shape(m)).toEqual([
      { title: "Act One", chapters: [{ title: "Arrival", scenes: ["Harbor", "Inn"] }] },
    ]);
    expect(m.acts[0].chapters[0].scenes[0]).toMatchObject({
      subtitle: "Dawn",
      content: "Mira stepped off.\n\nGulls.",
    });
  });

  it("docx reads Quote-style summaries back as summaries @Tf5fd3e9b", async () => {
    const m = await parseManuscript(await renderDocx(novel, all), "docx", opts);
    const [harbor, inn] = m.acts[0].chapters[0].scenes;
    expect(harbor).toMatchObject({
      subtitle: "Dawn",
      summary: "Arrives.",
      content: "Mira stepped off.\n\nGulls.",
    });
    expect(inn.summary).toBeNull();
    const off = await parseManuscript(await renderDocx(novel, all), "docx", { summaries: false });
    expect(off.acts[0].chapters[0].scenes[0]).toMatchObject({
      summary: null,
      content: "Arrives.\n\nMira stepped off.\n\nGulls.",
    });
  });
});

describe("detectedTitleUpdate (STO-1213) @S2b78494e", () => {
  it("returns only the detected, trimmed fields @T6ae3dcd5", () => {
    expect(detectedTitleUpdate({ title: " Book ", subtitle: " Sub " })).toEqual({
      title: "Book",
      subtitle: "Sub",
    });
    expect(detectedTitleUpdate({ title: "Book", subtitle: null })).toEqual({ title: "Book" });
    expect(detectedTitleUpdate({ title: null, subtitle: "Sub" })).toEqual({ subtitle: "Sub" });
  });

  it("returns null when nothing was detected @T9506e90b", () => {
    expect(detectedTitleUpdate({ title: null, subtitle: null })).toBeNull();
    expect(detectedTitleUpdate({ title: "  ", subtitle: "" })).toBeNull();
  });
});
