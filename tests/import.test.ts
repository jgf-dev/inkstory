import { Temporal } from "temporal-polyfill";
import { NextRequest } from "next/server";
import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { POST as importRoute } from "../src/app/api/books/[id]/import/route";
import { GET as exportRoute } from "../src/app/api/books/[id]/export/route";
import {
  buildManuscript,
  countWords,
  detectedTitleUpdate,
  detectFormat,
  docxToHtml,
  htmlToBlocks,
  importManuscript,
  ImportError,
  inferLevels,
  isSceneBreak,
  markdownToBlocks,
  MAX_IMPORT_BYTES,
  parseManuscript,
  previewManuscript,
  readBodyWithLimit,
  type ImportManuscript,
} from "../src/lib/import";
import {
  loadNovelForExport,
  parseExportedMarkdown,
  parseExportOptions,
  renderDocx,
  renderMarkdown,
  type ExportNovel,
} from "../src/lib/export";
import { db } from "../src/lib/prisma";

const mockGetUser = vi.fn();
vi.mock("../src/lib/supabase/server", () => ({
  createSupabaseServerClient: vi.fn().mockResolvedValue({
    auth: { getUser: () => mockGetUser() },
  }),
}));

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

describe("import service + route (database) @S7a102055", { timeout: 30_000 }, () => {
  const runId = crypto.randomUUID();
  const userId = crypto.randomUUID();
  const otherUserId = crypto.randomUUID();
  const novelId = `test-import-novel-${runId}`;
  const deletedNovelId = `test-import-novel-deleted-${runId}`;

  const post = (id: string, fields: Record<string, string | Blob>) => {
    const form = new FormData();
    for (const [k, v] of Object.entries(fields)) form.append(k, v);
    return importRoute(
      new NextRequest(`http://localhost/api/books/${id}/import`, { method: "POST", body: form }),
      {
        params: Promise.resolve({ id }),
      },
    );
  };
  const mdFile = (text: string, name = "book.md") =>
    new File([text], name, { type: "text/markdown" });

  beforeAll(async () => {
    const now = Temporal.Now.plainDateTimeISO();
    for (const id of [userId, otherUserId]) {
      await db.orm.public.User.upsert({
        create: { id, email: `import-${id}@inkstory.local`, updatedAt: now },
        update: { updatedAt: now },
      });
    }
    await db.orm.public.Novel.create({
      id: novelId,
      ownerId: userId,
      title: "Import Test",
      updatedAt: now,
    });
    await db.orm.public.Novel.create({
      id: deletedNovelId,
      ownerId: userId,
      title: "Gone",
      updatedAt: now,
      deletedAt: now,
    });
    await db.orm.public.Act.create({
      id: `test-import-existing-${runId}`,
      novelId,
      title: "Existing",
      position: 0,
      updatedAt: now,
    });
  });

  afterAll(async () => {
    await db.orm.public.Novel.where({ id: novelId }).delete();
    await db.orm.public.Novel.where({ id: deletedNovelId }).delete();
    for (const id of [userId, otherUserId]) await db.orm.public.User.where({ id }).delete();
  });

  beforeEach(() => mockGetUser.mockResolvedValue({ data: { user: { id: userId } } }));

  it("returns 401 without a user @T9e056f80", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null } });
    expect((await post(novelId, { file: mdFile("x") })).status).toBe(401);
  });

  it("returns 404 for another user's, a deleted or a missing book @T1db42b73", async () => {
    mockGetUser.mockResolvedValue({ data: { user: { id: otherUserId } } });
    expect((await post(novelId, { file: mdFile("x") })).status).toBe(404);
    mockGetUser.mockResolvedValue({ data: { user: { id: userId } } });
    expect((await post(deletedNovelId, { file: mdFile("x") })).status).toBe(404);
    expect((await post("missing", { file: mdFile("x") })).status).toBe(404);
    await expect(
      importManuscript(otherUserId, novelId, { title: null, subtitle: null, acts: [] }),
    ).rejects.toMatchObject({ status: 404 });
  });

  it("validates the upload @T82540da1", async () => {
    expect((await post(novelId, {})).status).toBe(400);
    expect((await post(novelId, { file: mdFile("x", "book.pdf") })).status).toBe(415);
    const big = new File([new Uint8Array(MAX_IMPORT_BYTES + 1)], "big.md");
    expect((await post(novelId, { file: big })).status).toBe(413);
    const declaredTooBig = await importRoute(
      new NextRequest(`http://localhost/api/books/${novelId}/import`, {
        method: "POST",
        body: "x",
        headers: { "content-length": String(MAX_IMPORT_BYTES * 2) },
      }),
      { params: Promise.resolve({ id: novelId }) },
    );
    expect(declaredTooBig.status).toBe(413);
    const notForm = await importRoute(
      new NextRequest(`http://localhost/api/books/${novelId}/import`, {
        method: "POST",
        body: "{}",
        headers: { "content-type": "application/json" },
      }),
      { params: Promise.resolve({ id: novelId }) },
    );
    expect(notForm.status).toBe(400);
    const empty = await post(novelId, { file: mdFile("", "e.md"), confirm: "true" });
    expect(empty.status).toBe(400);
  });

  it("caps a streamed body that has no Content-Length @Td3b126c5", async () => {
    let pulled = 0;
    const chunk = new Uint8Array(1024 * 1024);
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        pulled += 1;
        if (pulled > 50) controller.close();
        else controller.enqueue(chunk);
      },
    });
    const req = new NextRequest(`http://localhost/api/books/${novelId}/import`, {
      method: "POST",
      body: stream,
      headers: { "content-type": "multipart/form-data; boundary=x" },
      duplex: "half",
    } as ConstructorParameters<typeof NextRequest>[1]);
    expect(req.headers.get("content-length")).toBeNull();
    const res = await importRoute(req, { params: Promise.resolve({ id: novelId }) });
    expect(res.status).toBe(413);
    // Reading stopped soon after the limit instead of draining all 50 MB.
    expect(pulled).toBeLessThan(15);
  });

  it("reads an empty body as empty @Tccea726b", async () => {
    expect(await readBodyWithLimit(null, 10)).toHaveLength(0);
  });

  it("previews without writing @Tb04d95a6", async () => {
    const res = await post(novelId, { file: mdFile(exportedMd) });
    expect(res.status).toBe(200);
    const { preview } = await res.json<any>();
    expect(preview.totals).toEqual({ acts: 2, chapters: 2, scenes: 3, words: 16, summaries: 2 });
    const acts = await db.orm.public.Act.where((a) => a.novelId.eq(novelId)).all();
    expect(acts).toHaveLength(1);
  });

  it("returns 500 on unexpected errors @Tb79d1649", async () => {
    mockGetUser.mockRejectedValueOnce(new Error("boom"));
    expect((await post(novelId, { file: mdFile("x") })).status).toBe(500);
  });

  it("leaves nothing behind when a write fails part-way @Tc1d10f14", async () => {
    const scene = { subtitle: null, summary: null, content: "x", wordCount: 1 };
    const bad: ImportManuscript = {
      title: null,
      subtitle: null,
      acts: [
        {
          title: "Rollback 1",
          chapters: [{ title: `C1-${runId}`, scenes: [{ ...scene, title: `Ok-${runId}` }] }],
        },
        // NOT NULL violation on scenes.title, after act 1 has been written.
        {
          title: "Rollback 2",
          chapters: [{ title: `C2-${runId}`, scenes: [{ ...scene, title: null as never }] }],
        },
      ],
    };
    await expect(importManuscript(userId, novelId, bad)).rejects.toThrow();
    const acts = await db.orm.public.Act.where((a) => a.novelId.eq(novelId)).all();
    expect(acts.map((a) => a.title)).toEqual(["Existing"]);
    const chapters = await db.orm.public.Chapter.where((c) => c.actId.eq(acts[0].id)).all();
    expect(chapters).toHaveLength(0);
    for (const title of [`C1-${runId}`, `C2-${runId}`]) {
      expect(await db.orm.public.Chapter.where({ title }).first()).toBeNull();
    }
    expect(await db.orm.public.Scene.where({ title: `Ok-${runId}` }).first()).toBeNull();
  });

  it("serialises concurrent imports into one book so act positions stay unique @Td3ed754f", async () => {
    const raceNovelId = `test-import-race-${runId}`;
    const now = Temporal.Now.plainDateTimeISO();
    await db.orm.public.Novel.create({
      id: raceNovelId,
      ownerId: userId,
      title: "Race",
      updatedAt: now,
    });
    try {
      const scene = { subtitle: null, summary: null, content: "x", wordCount: 1 };
      const manuscript = (tag: string): ImportManuscript => ({
        title: null,
        subtitle: null,
        acts: [1, 2, 3].map((n) => ({
          title: `${tag}-${n}`,
          chapters: [{ title: `${tag}-c${n}`, scenes: [{ ...scene, title: `${tag}-s${n}` }] }],
        })),
      });
      await Promise.all([
        importManuscript(userId, raceNovelId, manuscript("A")),
        importManuscript(userId, raceNovelId, manuscript("B")),
        importManuscript(userId, raceNovelId, manuscript("C")),
      ]);
      const acts = await db.orm.public.Act.where((a) => a.novelId.eq(raceNovelId)).all();
      const positions = acts.map((a) => a.position).sort((a, b) => a - b);
      expect(positions).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
      // Each import's acts stay together and in order.
      const byPosition = [...acts].sort((a, b) => a.position - b.position).map((a) => a.title);
      for (let i = 0; i < 9; i += 3) {
        const tag = byPosition[i].split("-")[0];
        expect(byPosition.slice(i, i + 3)).toEqual([`${tag}-1`, `${tag}-2`, `${tag}-3`]);
      }
    } finally {
      await db.orm.public.Novel.where({ id: raceNovelId }).delete();
    }
  });

  it("applies a manual structure override to preview and confirm (STO-1211) @T4520e9d5", async () => {
    const overrideNovelId = `test-import-override-${runId}`;
    await db.orm.public.Novel.create({
      id: overrideNovelId,
      ownerId: userId,
      title: "Override",
      updatedAt: Temporal.Now.plainDateTimeISO(),
    });
    try {
      const structure = JSON.stringify({
        scenes: [
          { title: "Harbor", act: "Part One", chapter: "Arrival" },
          { title: "Inn", act: null, chapter: "Night" },
          { title: "Squall", act: null, chapter: null },
        ],
      });
      const previewRes = await post(overrideNovelId, { file: mdFile(exportedMd), structure });
      expect(previewRes.status).toBe(200);
      const { preview } = await previewRes.json<any>();
      expect(preview.totals).toMatchObject({ acts: 1, chapters: 2, scenes: 3, words: 16 });
      expect(await db.orm.public.Act.where((a) => a.novelId.eq(overrideNovelId)).all()).toEqual([]);

      const res = await post(overrideNovelId, {
        file: mdFile(exportedMd),
        structure,
        confirm: "true",
      });
      expect(res.status).toBe(201);
      const acts = await db.orm.public.Act.where((a) => a.novelId.eq(overrideNovelId)).all();
      expect(acts.map((a) => a.title)).toEqual(["Part One"]);
      const chapters = await db.orm.public.Chapter.where((c) => c.actId.eq(acts[0].id)).all();
      const night = chapters.find((c) => c.title === "Night");
      expect(chapters.map((c) => c.title).sort()).toEqual(["Arrival", "Night"]);
      const scenes = await db.orm.public.Scene.where((s) => s.chapterId.eq(night!.id)).all();
      const squall = scenes.find((s) => s.title === "Squall");
      expect(scenes.map((s) => s.title).sort()).toEqual(["Inn", "Squall"]);
      expect(squall).toMatchObject({ position: 1, content: "Rain fell for days." });

      const mismatch = await post(overrideNovelId, {
        file: mdFile(exportedMd),
        structure: JSON.stringify({ scenes: [{ title: "x", act: "A", chapter: "C" }] }),
      });
      expect(mismatch.status).toBe(400);
      expect((await mismatch.json<any>()).code).toBe("VALIDATION_FAILED");
      const bad = await post(overrideNovelId, { file: mdFile(exportedMd), structure: "{" });
      expect(bad.status).toBe(400);
    } finally {
      await db.orm.public.Novel.where({ id: overrideNovelId }).delete();
    }
  });

  it("applies the detected title and subtitle only when asked (STO-1213) @T38e797d1", async () => {
    const titleNovelId = `test-import-title-${runId}`;
    await db.orm.public.Novel.create({
      id: titleNovelId,
      ownerId: userId,
      title: "Untitled",
      updatedAt: Temporal.Now.plainDateTimeISO(),
    });
    try {
      const kept = await post(titleNovelId, { file: mdFile(exportedMd), confirm: "true" });
      expect(kept.status).toBe(201);
      expect((await kept.json<any>()).titleApplied).toBe(false);
      let novel = await db.orm.public.Novel.where({ id: titleNovelId }).first();
      expect(novel).toMatchObject({ title: "Untitled", subtitle: null });

      const applied = await post(titleNovelId, {
        file: mdFile(exportedMd),
        confirm: "true",
        applyTitle: "true",
      });
      expect(applied.status).toBe(201);
      const body = await applied.json<any>();
      expect(body.titleApplied).toBe(true);
      expect(body.actIds).toHaveLength(2);
      novel = await db.orm.public.Novel.where({ id: titleNovelId }).first();
      expect(novel).toMatchObject({ title: "The Glass Tide", subtitle: "A Novel" });

      // No detected title: the flag is a no-op and the book keeps its title.
      const untitled = await post(titleNovelId, {
        file: mdFile("Just prose, no headings."),
        confirm: "true",
        applyTitle: "true",
      });
      expect((await untitled.json<any>()).titleApplied).toBe(false);
      novel = await db.orm.public.Novel.where({ id: titleNovelId }).first();
      expect(novel?.title).toBe("The Glass Tide");
    } finally {
      await db.orm.public.Novel.where({ id: titleNovelId }).delete();
    }
  });

  it("import → edit → export round-trip keeps structure and text (md + docx) @Tecd6c9ec", async () => {
    // 1. Import (summaries on).
    const res = await post(novelId, { file: mdFile(exportedMd), confirm: "true" });
    expect(res.status).toBe(201);
    const { actIds, preview } = await res.json<any>();
    expect(actIds).toHaveLength(2);
    expect(preview.totals.scenes).toBe(3);

    const loaded = await loadNovelForExport(userId, novelId);
    expect(loaded.acts.map((a) => a.title)).toEqual(["Existing", "Act One", "Act Two"]);
    const inn = loaded.acts[1].chapters[0].scenes[1];
    const stored = await db.orm.public.Scene.where({ id: inn.id }).first();
    expect(stored?.wordCount).toBe(4);

    // 2. Edit a scene.
    await db.orm.public.Scene.where({ id: inn.id }).update({ content: "She took the attic room." });

    // 3. Export as Markdown and DOCX via the route.
    const exp = async (q: string) =>
      exportRoute(new NextRequest(`http://localhost/api/books/${novelId}/export?${q}`), {
        params: Promise.resolve({ id: novelId }),
      });
    const md = await (await exp("format=md&content=both")).text();
    const docx = Buffer.from(await (await exp("format=docx&content=both")).arrayBuffer());

    // 4. Re-import both and compare with the edited source.
    const expected = [
      { title: "Existing", chapters: [] },
      { title: "Act One", chapters: [{ title: "Arrival", scenes: ["Harbor", "Inn"] }] },
      { title: "Act Two", chapters: [{ title: "Storm", scenes: ["Squall"] }] },
    ];
    const fromMd = await parseManuscript(md, "md", opts);
    const fromDocx = await parseManuscript(docx, "docx", opts);
    for (const m of [fromMd, fromDocx]) {
      expect(m.title).toBe("Import Test");
      expect(shape(m)).toEqual(expected);
      expect(m.acts[1].chapters[0].scenes[0]).toMatchObject({
        subtitle: "Dawn",
        content: "Mira stepped off the ferry.\n\nThe gulls screamed.",
      });
      expect(m.acts[1].chapters[0].scenes[1].content).toBe("She took the attic room.");
      expect(m.acts[2].chapters[0].scenes[0].content).toBe("Rain fell for days.");
    }
    for (const m of [fromMd, fromDocx]) {
      expect(m.acts[1].chapters[0].scenes[0].summary).toBe("Mira arrives.");
      expect(m.acts[1].chapters[0].scenes[1].summary).toBeNull();
    }
    expect(fromMd.acts[2].chapters[0].scenes[0].summary).toBe("It rains.\nHard.");
    // DOCX joins a summary's lines into one Quote paragraph.
    expect(fromDocx.acts[2].chapters[0].scenes[0].summary).toBe("It rains. Hard.");
  });
});
