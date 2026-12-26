import { Temporal } from "temporal-polyfill";
import { NextRequest } from "next/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { GET as exportRoute } from "../src/app/api/books/[id]/export/route";
import {
  exportNovel,
  loadNovelForExport,
  parseExportOptions,
  type ExportOptions,
} from "../src/lib/export";
import { byPositionThenCreated } from "../src/lib/writing/service";
import { db } from "../src/lib/prisma";

const mockGetUser = vi.fn();
vi.mock("../src/lib/supabase/server", () => ({
  createSupabaseServerClient: vi.fn().mockResolvedValue({
    auth: { getUser: () => mockGetUser() },
  }),
}));

const base: ExportOptions = parseExportOptions(new URLSearchParams());

describe("loadNovelForExport batching and ordering @S7bf7158b", () => {
  it("batches queries using .in(ids) and sorts by position then createdAt @T4b40fca1", async () => {
    const novelSpy = vi.spyOn(db.orm.public.Novel, "where").mockReturnValue({
      first: vi.fn().mockResolvedValue({
        id: "nov-1",
        title: "Test Novel",
        subtitle: "Sub",
        deletedAt: null,
        ownerId: "user-1",
      }),
    } as any);

    const actWhereSpy = vi.spyOn(db.orm.public.Act, "where").mockReturnValue({
      where: vi.fn().mockReturnValue({
        all: vi.fn().mockResolvedValue([
          { id: "act-2", title: "Act 2", position: 1, createdAt: "2026-01-01T00:00:00Z" },
          { id: "act-1", title: "Act 1", position: 0, createdAt: "2026-01-01T00:00:00Z" },
        ]),
      }),
    } as any);

    let chapterQueryInArgs: unknown;
    const chapterWhereSpy = vi
      .spyOn(db.orm.public.Chapter, "where")
      .mockImplementation((fn: any) => {
        const predicateMock = {
          actId: {
            in: (ids: string[]) => {
              chapterQueryInArgs = ids;
              return predicateMock;
            },
          },
        };
        if (typeof fn === "function") fn(predicateMock);
        return {
          where: vi.fn().mockReturnValue({
            all: vi.fn().mockResolvedValue([
              {
                id: "ch-2",
                actId: "act-1",
                title: "Ch 2",
                position: 0,
                createdAt: "2026-01-02T00:00:00Z",
              },
              {
                id: "ch-1",
                actId: "act-1",
                title: "Ch 1",
                position: 0,
                createdAt: "2026-01-01T00:00:00Z",
              },
            ]),
          }),
        } as any;
      });

    let sceneQueryInArgs: unknown;
    const sceneWhereSpy = vi.spyOn(db.orm.public.Scene, "where").mockImplementation((fn: any) => {
      const predicateMock = {
        chapterId: {
          in: (ids: string[]) => {
            sceneQueryInArgs = ids;
            return predicateMock;
          },
        },
      };
      if (typeof fn === "function") fn(predicateMock);
      return {
        where: vi.fn().mockReturnValue({
          all: vi.fn().mockResolvedValue([
            {
              id: "sc-2",
              chapterId: "ch-1",
              title: "Scene 2",
              subtitle: null,
              content: "Prose 2",
              summary: null,
              position: 0,
              createdAt: "2026-01-02T00:00:00Z",
            },
            {
              id: "sc-1",
              chapterId: "ch-1",
              title: "Scene 1",
              subtitle: null,
              content: "Prose 1",
              summary: null,
              position: 0,
              createdAt: "2026-01-01T00:00:00Z",
            },
          ]),
        }),
      } as any;
    });

    try {
      const result = await loadNovelForExport("user-1", "nov-1");

      expect(novelSpy).toHaveBeenCalledTimes(1);
      expect(actWhereSpy).toHaveBeenCalledTimes(1);
      // Batch queries: called once for all chapters, once for all scenes
      expect(chapterWhereSpy).toHaveBeenCalledTimes(1);
      expect(sceneWhereSpy).toHaveBeenCalledTimes(1);

      expect(chapterQueryInArgs).toEqual(["act-1", "act-2"]);
      expect(sceneQueryInArgs).toEqual(["ch-1", "ch-2"]);

      expect(result.acts[0].id).toBe("act-1");
      expect(result.acts[1].id).toBe("act-2");
      // ch-1 was created before ch-2, so tie-break puts ch-1 first
      expect(result.acts[0].chapters[0].id).toBe("ch-1");
      expect(result.acts[0].chapters[1].id).toBe("ch-2");
      // sc-1 was created before sc-2, so tie-break puts sc-1 first
      expect(result.acts[0].chapters[0].scenes[0].id).toBe("sc-1");
      expect(result.acts[0].chapters[0].scenes[1].id).toBe("sc-2");
    } finally {
      novelSpy.mockRestore();
      actWhereSpy.mockRestore();
      chapterWhereSpy.mockRestore();
      sceneWhereSpy.mockRestore();
    }
  });

  it("byPositionThenCreated tie-breaks identical positions by createdAt and id @Tea5cc92c", () => {
    const older = { id: "b", position: 1, createdAt: "2026-01-01T00:00:00Z" };
    const newer = { id: "a", position: 1, createdAt: "2026-01-02T00:00:00Z" };
    const sameTimeA = { id: "a", position: 1, createdAt: "2026-01-01T00:00:00Z" };

    expect([newer, older].sort(byPositionThenCreated)).toEqual([older, newer]);
    expect([older, sameTimeA].sort(byPositionThenCreated)).toEqual([sameTimeA, older]);
  });
});

describe("export service + route (database) @S40e22414", { timeout: 20_000 }, () => {
  const runId = crypto.randomUUID();
  const userId = crypto.randomUUID();
  const otherUserId = crypto.randomUUID();
  const novelId = `test-export-novel-${runId}`;
  const deletedNovelId = `test-export-novel-deleted-${runId}`;
  const act1 = `test-export-act1-${runId}`;
  const act2 = `test-export-act2-${runId}`;
  const ch1 = `test-export-ch1-${runId}`;
  const ch2 = `test-export-ch2-${runId}`;

  beforeAll(async () => {
    const now = Temporal.Now.plainDateTimeISO();
    for (const id of [userId, otherUserId]) {
      await db.orm.public.User.upsert({
        create: { id, email: `export-${id}@inkstory.local`, updatedAt: now },
        update: { updatedAt: now },
      });
    }
    await db.orm.public.Novel.create({
      id: novelId,
      ownerId: userId,
      title: "Export Test",
      subtitle: "Sub",
      updatedAt: now,
    });
    await db.orm.public.Novel.create({
      id: deletedNovelId,
      ownerId: userId,
      title: "Gone",
      updatedAt: now,
      deletedAt: now,
    });
    // Inserted out of order to check position sorting.
    await db.orm.public.Act.create({
      id: act2,
      novelId,
      title: "Second Act",
      position: 1,
      updatedAt: now,
    });
    await db.orm.public.Act.create({
      id: act1,
      novelId,
      title: "First Act",
      position: 0,
      updatedAt: now,
    });
    await db.orm.public.Act.create({
      id: `test-export-act-del-${runId}`,
      novelId,
      title: "Deleted Act",
      position: 2,
      updatedAt: now,
      deletedAt: now,
    });
    await db.orm.public.Chapter.create({ id: ch1, actId: act1, title: "Ch One", updatedAt: now });
    await db.orm.public.Chapter.create({ id: ch2, actId: act2, title: "Ch Two", updatedAt: now });
    await db.orm.public.Scene.create({
      id: `test-export-s2-${runId}`,
      chapterId: ch1,
      title: "Later",
      content: "Second scene.",
      position: 1,
      updatedAt: now,
    });
    await db.orm.public.Scene.create({
      id: `test-export-s1-${runId}`,
      chapterId: ch1,
      title: "Opening",
      content: "First scene.",
      summary: "Opens.",
      position: 0,
      updatedAt: now,
    });
    await db.orm.public.Scene.create({
      id: `test-export-sdel-${runId}`,
      chapterId: ch1,
      title: "Cut",
      content: "Deleted prose.",
      position: 2,
      updatedAt: now,
      deletedAt: now,
    });
    await db.orm.public.Scene.create({
      id: `test-export-s3-${runId}`,
      chapterId: ch2,
      title: "Finale",
      content: "Last scene.",
      updatedAt: now,
    });
  });

  afterAll(async () => {
    await db.orm.public.Novel.where((n) => n.ownerId.eq(userId)).deleteAll();
    await db.orm.public.User.where((u) => u.id.in([userId, otherUserId])).deleteAll();
  });

  beforeEach(() => {
    mockGetUser.mockResolvedValue({ data: { user: { id: userId } } });
  });

  const call = (id: string, query = "") =>
    exportRoute(new NextRequest(`http://localhost:3000/api/books/${id}/export${query}`), {
      params: Promise.resolve({ id }),
    });

  it("exports the novel in reading order, skipping deleted rows @Te094f030", async () => {
    const file = await exportNovel(userId, novelId, base);
    const md = file.body as string;
    expect(md.indexOf("First Act")).toBeLessThan(md.indexOf("Second Act"));
    expect(md.indexOf("First scene.")).toBeLessThan(md.indexOf("Second scene."));
    expect(md).not.toContain("Deleted");
  });

  it("returns Markdown from the route @T251022be", async () => {
    const res = await call(novelId, "?format=md&actIds=" + act2);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Disposition")).toBe('attachment; filename="export-test.md"');
    const text = await res.text();
    expect(text).toContain("Last scene.");
    expect(text).not.toContain("First scene.");
  });

  it("returns DOCX from the route @T9346cb94", async () => {
    const res = await call(novelId, "?format=docx&content=both");
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toMatch(/wordprocessingml/);
    const bytes = new Uint8Array(await res.arrayBuffer());
    expect(String.fromCharCode(bytes[0], bytes[1])).toBe("PK");
  });

  it("returns 401 and 400 @Tab048591", async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: null } });
    expect((await call(novelId)).status).toBe(401);
    expect((await call(novelId, "?format=pdf")).status).toBe(400);
  });

  it("returns 404 (not 403) for another user's book @T1d57d4d1", async () => {
    mockGetUser.mockResolvedValueOnce({ data: { user: { id: otherUserId } } });
    const res = await call(novelId);
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Novel not found", code: "NOT_FOUND" });
    await expect(exportNovel(otherUserId, novelId, base)).rejects.toMatchObject({
      status: 404,
      code: "NOT_FOUND",
    });
  });

  it("returns 404 for a deleted or missing book @T5b74483c", async () => {
    expect((await call(deletedNovelId)).status).toBe(404);
    expect((await call(`missing-${runId}`)).status).toBe(404);
  });

  it("returns 500 on unexpected errors @T5d16f14e", async () => {
    mockGetUser.mockRejectedValueOnce(new Error("boom"));
    expect((await call(novelId)).status).toBe(500);
  });
});
