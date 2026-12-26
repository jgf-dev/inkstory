import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { DELETE as deleteAlias } from "../src/app/api/codex/aliases/[id]/route";
import { GET as getEntries, POST as createEntry } from "../src/app/api/codex/entries/route";
import {
  DELETE as deleteEntry,
  GET as getEntry,
  PATCH as updateEntry,
} from "../src/app/api/codex/entries/[id]/route";
import { POST as createAlias } from "../src/app/api/codex/entries/[id]/aliases/route";
import { POST as createTag } from "../src/app/api/codex/entries/[id]/tags/route";
import {
  DELETE as deleteProgression,
  PATCH as updateProgression,
} from "../src/app/api/codex/progressions/[id]/route";
import { POST as createProgression } from "../src/app/api/codex/progressions/route";
import { POST as scanMentions } from "../src/app/api/codex/mentions/route";
import {
  DELETE as deleteRelation,
  PATCH as updateRelation,
} from "../src/app/api/codex/relations/[id]/route";
import { POST as createRelation } from "../src/app/api/codex/relations/route";
import { DELETE as deleteTag } from "../src/app/api/codex/tags/[id]/route";
import { POST as assembleContextRoute } from "../src/app/api/context/assemble/route";
import * as entitlements from "../src/lib/billing/entitlements";
import { PLANS } from "../src/lib/billing/plans";
import { inspectAssembledContext } from "../src/lib/codex/context-inspection";
import { ContextAssemblyError } from "../src/lib/codex/context-assembler";
import * as codexService from "../src/lib/codex/service";
import { CodexError } from "../src/lib/codex/service";

const mockGetUser = vi.fn();
vi.mock("../src/lib/supabase/server", () => ({
  createSupabaseServerClient: vi.fn().mockResolvedValue({
    auth: {
      getUser: () => mockGetUser(),
    },
  }),
}));

describe("Codex REST Route Handlers", () => {
  const userId = "api-test-user-1";

  beforeEach(() => {
    vi.clearAllMocks();
    mockGetUser.mockResolvedValue({
      data: { user: { id: userId, email: "api@inkstory.local" } },
    });
  });

  describe("Authentication Guard", () => {
    it("returns 401 when unauthenticated on GET /api/codex/entries @T434dd847", async () => {
      mockGetUser.mockResolvedValueOnce({ data: { user: null } });

      const req = new NextRequest("http://localhost:3000/api/codex/entries?novelId=novel-1");
      const res = await getEntries(req);

      expect(res.status).toBe(401);
      const json = await res.json<any>();
      expect(json.error).toBe("Unauthorized");
    });

    it("returns 401 when unauthenticated on POST /api/codex/entries @Tdab143a2", async () => {
      mockGetUser.mockResolvedValueOnce({ data: { user: null } });

      const req = new NextRequest("http://localhost:3000/api/codex/entries", {
        method: "POST",
        body: JSON.stringify({ name: "Ghost" }),
      });
      const res = await createEntry(req);

      expect(res.status).toBe(401);
    });
  });

  describe("GET & POST /api/codex/entries", () => {
    it("returns 400 when neither novelId nor seriesId is specified @Tb69ff6db", async () => {
      const req = new NextRequest("http://localhost:3000/api/codex/entries");
      const res = await getEntries(req);

      expect(res.status).toBe(400);
      const json = await res.json<any>();
      expect(json.error).toMatch(/Must specify novelId or seriesId/);
    });

    it("returns entries for novelId @Tfa6e851a", async () => {
      const mockEntries = [{ id: "entry-1", name: "Mara" }] as any;
      vi.spyOn(codexService, "listCodexEntriesForNovel").mockResolvedValueOnce(mockEntries);

      const req = new NextRequest(
        "http://localhost:3000/api/codex/entries?novelId=novel-1&type=CHARACTER&search=Mara",
      );
      const res = await getEntries(req);

      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.entries).toEqual(mockEntries);
      expect(codexService.listCodexEntriesForNovel).toHaveBeenCalledWith(
        userId,
        "novel-1",
        expect.objectContaining({ type: "CHARACTER", search: "Mara" }),
      );
    });

    it("returns entries for seriesId with seriesOnly flag @Tbcf6ef04", async () => {
      const mockEntries = [{ id: "entry-lore", name: "Lore" }] as any;
      vi.spyOn(codexService, "listCodexEntriesForSeries").mockResolvedValueOnce(mockEntries);

      const req = new NextRequest(
        "http://localhost:3000/api/codex/entries?seriesId=series-1&seriesOnly=true",
      );
      const res = await getEntries(req);

      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.entries).toEqual(mockEntries);
    });

    it("creates an entry and returns 201 @T141acdb1", async () => {
      const mockEntry = { id: "new-entry", name: "New Hero" } as any;
      vi.spyOn(codexService, "createCodexEntry").mockResolvedValueOnce(mockEntry);

      const req = new NextRequest("http://localhost:3000/api/codex/entries", {
        method: "POST",
        body: JSON.stringify({ name: "New Hero", novelId: "novel-1" }),
      });
      const res = await createEntry(req);

      expect(res.status).toBe(201);
      const json = await res.json<any>();
      expect(json.entry).toEqual(mockEntry);
    });

    it("maps CodexError to appropriate status code @T10a094a4", async () => {
      vi.spyOn(codexService, "createCodexEntry").mockRejectedValueOnce(
        new CodexError("Scoping error", "SCOPING_ERROR", 422),
      );

      const req = new NextRequest("http://localhost:3000/api/codex/entries", {
        method: "POST",
        body: JSON.stringify({ name: "Bad Scope" }),
      });
      const res = await createEntry(req);

      expect(res.status).toBe(422);
      const json = await res.json<any>();
      expect(json.error).toBe("Scoping error");
      expect(json.code).toBe("SCOPING_ERROR");
    });
  });

  describe("Single Entry Operations (/api/codex/entries/[id])", () => {
    it("gets entry by id @Te7218a7e", async () => {
      const mockEntry = { id: "entry-1", name: "Found" } as any;
      vi.spyOn(codexService, "getCodexEntry").mockResolvedValueOnce(mockEntry);

      const req = new NextRequest("http://localhost:3000/api/codex/entries/entry-1");
      const res = await getEntry(req, { params: Promise.resolve({ id: "entry-1" }) });

      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.entry).toEqual(mockEntry);
    });

    it("updates entry by id @T00907919", async () => {
      const mockUpdated = { id: "entry-1", name: "Updated Name" } as any;
      vi.spyOn(codexService, "updateCodexEntry").mockResolvedValueOnce(mockUpdated);

      const req = new NextRequest("http://localhost:3000/api/codex/entries/entry-1", {
        method: "PATCH",
        body: JSON.stringify({ name: "Updated Name" }),
      });
      const res = await updateEntry(req, { params: Promise.resolve({ id: "entry-1" }) });

      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.entry).toEqual(mockUpdated);
    });

    it("deletes entry by id (soft and hard) @T399d2cf6", async () => {
      vi.spyOn(codexService, "deleteCodexEntry").mockResolvedValueOnce({
        success: true,
        id: "entry-1",
        deleted: "soft",
      });

      const req = new NextRequest("http://localhost:3000/api/codex/entries/entry-1", {
        method: "DELETE",
      });
      const res = await deleteEntry(req, { params: Promise.resolve({ id: "entry-1" }) });

      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.deleted).toBe("soft");
    });
  });

  describe("Aliases, Tags, Relations, Progressions Endpoints", () => {
    it("handles alias creation and deletion @T3f68a282", async () => {
      vi.spyOn(codexService, "createCodexAlias").mockResolvedValueOnce({
        id: "alias-1",
        name: "Shadow",
      } as any);
      vi.spyOn(codexService, "deleteCodexAlias").mockResolvedValueOnce({
        success: true,
        id: "alias-1",
      });

      const createReq = new NextRequest("http://localhost:3000/api/codex/entries/entry-1/aliases", {
        method: "POST",
        body: JSON.stringify({ name: "Shadow" }),
      });
      const createRes = await createAlias(createReq, {
        params: Promise.resolve({ id: "entry-1" }),
      });
      expect(createRes.status).toBe(201);

      const delReq = new NextRequest("http://localhost:3000/api/codex/aliases/alias-1", {
        method: "DELETE",
      });
      const delRes = await deleteAlias(delReq, { params: Promise.resolve({ id: "alias-1" }) });
      expect(delRes.status).toBe(200);
    });

    it("handles tag creation and deletion @T6d07a6e1", async () => {
      vi.spyOn(codexService, "createCodexTag").mockResolvedValueOnce({
        id: "tag-1",
        name: "Mage",
      } as any);
      vi.spyOn(codexService, "deleteCodexTag").mockResolvedValueOnce({
        success: true,
        id: "tag-1",
      });

      const createReq = new NextRequest("http://localhost:3000/api/codex/entries/entry-1/tags", {
        method: "POST",
        body: JSON.stringify({ name: "Mage", color: "#3b82f6" }),
      });
      const createRes = await createTag(createReq, {
        params: Promise.resolve({ id: "entry-1" }),
      });
      expect(createRes.status).toBe(201);

      const delReq = new NextRequest("http://localhost:3000/api/codex/tags/tag-1", {
        method: "DELETE",
      });
      const delRes = await deleteTag(delReq, { params: Promise.resolve({ id: "tag-1" }) });
      expect(delRes.status).toBe(200);
    });

    it("handles relation creation, update, and deletion @Teb04ef71", async () => {
      vi.spyOn(codexService, "createCodexRelation").mockResolvedValueOnce({
        id: "rel-1",
        relationType: "ALLY",
      } as any);
      vi.spyOn(codexService, "updateCodexRelation").mockResolvedValueOnce({
        id: "rel-1",
        relationType: "ENEMY",
      } as any);
      vi.spyOn(codexService, "deleteCodexRelation").mockResolvedValueOnce({
        success: true,
        id: "rel-1",
      });

      const createReq = new NextRequest("http://localhost:3000/api/codex/relations", {
        method: "POST",
        body: JSON.stringify({
          sourceEntryId: "entry-1",
          targetEntryId: "entry-2",
          relationType: "ALLY",
        }),
      });
      const createRes = await createRelation(createReq);
      expect(createRes.status).toBe(201);

      const updateReq = new NextRequest("http://localhost:3000/api/codex/relations/rel-1", {
        method: "PATCH",
        body: JSON.stringify({ relationType: "ENEMY" }),
      });
      const updateRes = await updateRelation(updateReq, {
        params: Promise.resolve({ id: "rel-1" }),
      });
      expect(updateRes.status).toBe(200);

      const delReq = new NextRequest("http://localhost:3000/api/codex/relations/rel-1", {
        method: "DELETE",
      });
      const delRes = await deleteRelation(delReq, { params: Promise.resolve({ id: "rel-1" }) });
      expect(delRes.status).toBe(200);
    });

    it("handles progression creation, update, and deletion @T163b46d5", async () => {
      vi.spyOn(codexService, "createCodexProgression").mockResolvedValueOnce({
        id: "prog-1",
        description: "Awakened",
      } as any);
      vi.spyOn(codexService, "updateCodexProgression").mockResolvedValueOnce({
        id: "prog-1",
        description: "Transformed",
      } as any);
      vi.spyOn(codexService, "deleteCodexProgression").mockResolvedValueOnce({
        success: true,
        id: "prog-1",
      });

      const createReq = new NextRequest("http://localhost:3000/api/codex/progressions", {
        method: "POST",
        body: JSON.stringify({
          entryId: "entry-1",
          sceneId: "scene-1",
          description: "Awakened",
        }),
      });
      const createRes = await createProgression(createReq);
      expect(createRes.status).toBe(201);

      const updateReq = new NextRequest("http://localhost:3000/api/codex/progressions/prog-1", {
        method: "PATCH",
        body: JSON.stringify({ description: "Transformed" }),
      });
      const updateRes = await updateProgression(updateReq, {
        params: Promise.resolve({ id: "prog-1" }),
      });
      expect(updateRes.status).toBe(200);

      const delReq = new NextRequest("http://localhost:3000/api/codex/progressions/prog-1", {
        method: "DELETE",
      });
      const delRes = await deleteProgression(delReq, {
        params: Promise.resolve({ id: "prog-1" }),
      });
      expect(delRes.status).toBe(200);
    });

    it("handles POST /api/codex/mentions with novelId or sceneId @T70679cd8", async () => {
      vi.spyOn(codexService, "scanMentionsInNovel").mockResolvedValueOnce({
        matchedEntryIds: ["entry-1"],
        matches: [],
      });
      vi.spyOn(codexService, "scanMentionsInScene").mockResolvedValueOnce({
        matchedEntryIds: ["entry-1"],
        matches: [],
      });

      const novelReq = new NextRequest("http://localhost:3000/api/codex/mentions", {
        method: "POST",
        body: JSON.stringify({ text: "Mara appeared", novelId: "novel-1" }),
      });
      const novelRes = await scanMentions(novelReq);
      expect(novelRes.status).toBe(200);

      const sceneReq = new NextRequest("http://localhost:3000/api/codex/mentions", {
        method: "POST",
        body: JSON.stringify({ text: "Mara appeared", sceneId: "scene-1" }),
      });
      const sceneRes = await scanMentions(sceneReq);
      expect(sceneRes.status).toBe(200);

      const invalidReq = new NextRequest("http://localhost:3000/api/codex/mentions", {
        method: "POST",
        body: JSON.stringify({ text: "" }),
      });
      const invalidRes = await scanMentions(invalidReq);
      expect(invalidRes.status).toBe(400);

      const missingScopeReq = new NextRequest("http://localhost:3000/api/codex/mentions", {
        method: "POST",
        body: JSON.stringify({ text: "Mara appeared" }),
      });
      const missingScopeRes = await scanMentions(missingScopeReq);
      expect(missingScopeRes.status).toBe(400);
      const missingScopeJson = await missingScopeRes.json<any>();
      expect(missingScopeJson.code).toBe("VALIDATION_FAILED");
      expect(missingScopeJson.error).toMatch(/Must specify novelId or sceneId/);
    });

    it("returns 400 with INVALID_JSON when request body contains malformed JSON @T8be43b52", async () => {
      const malformedReq = new NextRequest("http://localhost:3000/api/codex/entries", {
        method: "POST",
        body: "{ malformed json: ",
        headers: { "Content-Type": "application/json" },
      });
      const res = await createEntry(malformedReq);
      expect(res.status).toBe(400);
      const json = await res.json<any>();
      expect(json.code).toBe("INVALID_JSON");
      expect(json.error).toMatch(/Malformed or invalid JSON body/);
    });
  });
  describe("POST /api/context/assemble (STO-1171)", () => {
    beforeEach(() => {
      vi.spyOn(entitlements, "getEntitlements").mockResolvedValue(PLANS.FREE);
    });
    const post = (body: unknown) =>
      assembleContextRoute(
        new NextRequest("http://localhost:3000/api/context/assemble", {
          method: "POST",
          body: typeof body === "string" ? body : JSON.stringify(body),
        }),
      );

    it("returns 401 when unauthenticated", async () => {
      mockGetUser.mockResolvedValueOnce({ data: { user: null } });
      const res = await post({ sceneId: "scene-1" });
      expect(res.status).toBe(401);
    });

    it("returns 400 for invalid bodies @T2f37462a", async () => {
      const res = await post({ beatText: "no scene" });
      expect(res.status).toBe(400);
      const json = await res.json<any>();
      expect(json.code).toBe("VALIDATION_FAILED");
      expect(json.error).toMatch(/sceneId/);
    });

    it("returns 400 for malformed JSON @T310d5605", async () => {
      const res = await post("{not json");
      expect(res.status).toBe(400);
      expect((await res.json<any>()).code).toBe("INVALID_JSON");
    });

    it("returns the assembled context for the authenticated user @T730aabb2", async () => {
      const context = {
        entries: [
          {
            id: "entry-1",
            type: "CHARACTER",
            name: "Mara",
            aliases: [],
            description: "Hero.",
            trackingMode: "detected" as const,
            source: "mention" as const,
            appliedProgressionIds: [],
          },
        ],
        meta: { totalCandidates: 1, finalCount: 1, truncated: false, sceneId: "scene-1" },
      };
      const spy = vi
        .spyOn(codexService, "assembleCodexContextForScene")
        .mockResolvedValueOnce(context);

      const res = await post({
        sceneId: "scene-1",
        beatText: "Mara arrives.",
        manualAttachmentIds: ["entry-2"],
        options: { maxEntries: 10 },
      });

      expect(res.status).toBe(200);
      expect(await res.json<any>()).toEqual(
        inspectAssembledContext(context, PLANS.FREE.maxContextTokens),
      );
      expect(res.headers.get("Cache-Control")).toBe("private, no-store");
      expect(spy).toHaveBeenCalledWith(userId, {
        sceneId: "scene-1",
        novelId: undefined,
        beatText: "Mara arrives.",
        recentProse: undefined,
        manualAttachmentIds: ["entry-2"],
        options: { maxEntries: 10 },
      });
    });

    it("maps Codex and assembly errors to HTTP statuses @T3dfa55ea", async () => {
      vi.spyOn(codexService, "assembleCodexContextForScene")
        .mockRejectedValueOnce(new CodexError("Scene not found", "NOT_FOUND", 404))
        .mockRejectedValueOnce(new ContextAssemblyError("Scene missing from reading order"))
        .mockRejectedValueOnce(new Error("boom"));

      const notFound = await post({ sceneId: "missing" });
      expect(notFound.status).toBe(404);

      const assembly = await post({ sceneId: "scene-1" });
      expect(assembly.status).toBe(422);
      expect((await assembly.json<any>()).code).toBe("CONTEXT_ASSEMBLY_FAILED");

      const internal = await post({ sceneId: "scene-1" });
      expect(internal.status).toBe(500);
    });
  });
});

describe("loadNovelSceneReadingOrder direct unit test @S326eb020", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns correct scene order map for acts, chapters, and scenes @T272583fc", async () => {
    const mockActs = [
      { id: "act-1", novelId: "novel-1", position: 0, deletedAt: null },
      { id: "act-2", novelId: "novel-1", position: 1, deletedAt: null },
    ] as any;
    const mockChapters = [
      { id: "chap-1", actId: "act-1", position: 0, deletedAt: null },
      { id: "chap-2", actId: "act-2", position: 0, deletedAt: null },
      { id: "chap-orphan", actId: "act-unknown", position: 0, deletedAt: null },
    ] as any;
    const mockScenes = [
      { id: "scene-1", chapterId: "chap-1", position: 0, deletedAt: null },
      { id: "scene-2", chapterId: "chap-2", position: 1, deletedAt: null },
      { id: "scene-orphan", chapterId: "chap-missing", position: 2, deletedAt: null },
    ] as any;

    const { db } = await import("../src/lib/prisma");
    vi.spyOn(db.orm.public.Act, "where").mockReturnValue({
      where: () => ({ all: async () => mockActs }),
    } as any);
    vi.spyOn(db.orm.public.Chapter, "where").mockReturnValue({
      where: () => ({ all: async () => mockChapters }),
    } as any);
    vi.spyOn(db.orm.public.Scene, "where").mockReturnValue({
      where: () => ({ all: async () => mockScenes }),
    } as any);

    const orderMap = await codexService.loadNovelSceneReadingOrder("novel-1");
    expect(orderMap.size).toBe(2);
    expect(orderMap.get("scene-1")).toEqual({
      sceneId: "scene-1",
      actPosition: 0,
      chapterPosition: 0,
      scenePosition: 0,
    });
    expect(orderMap.get("scene-2")).toEqual({
      sceneId: "scene-2",
      actPosition: 1,
      chapterPosition: 0,
      scenePosition: 1,
    });
  });

  it("returns empty map when novel has no acts @T659257bb", async () => {
    const { db } = await import("../src/lib/prisma");
    vi.spyOn(db.orm.public.Act, "where").mockReturnValue({
      where: () => ({ all: async () => [] }),
    } as any);

    const orderMap = await codexService.loadNovelSceneReadingOrder("novel-empty");
    expect(orderMap.size).toBe(0);
  });

  it("returns empty map when acts exist but chapters query returns empty array @T32d1dbd6", async () => {
    const { db } = await import("../src/lib/prisma");
    vi.spyOn(db.orm.public.Act, "where").mockReturnValue({
      where: () => ({ all: async () => [{ id: "act-1", position: 0 }] }),
    } as any);
    vi.spyOn(db.orm.public.Chapter, "where").mockReturnValue({
      where: () => ({ all: async () => [] }),
    } as any);

    const orderMap = await codexService.loadNovelSceneReadingOrder("novel-no-chapters");
    expect(orderMap.size).toBe(0);
  });

  it("returns empty map when chapters exist but none match valid act IDs @T41e941e5", async () => {
    const { db } = await import("../src/lib/prisma");
    vi.spyOn(db.orm.public.Act, "where").mockReturnValue({
      where: () => ({ all: async () => [{ id: "act-1", position: 0 }] }),
    } as any);
    vi.spyOn(db.orm.public.Chapter, "where").mockReturnValue({
      where: () => ({ all: async () => [{ id: "chap-1", actId: "act-other", position: 0 }] }),
    } as any);

    const orderMap = await codexService.loadNovelSceneReadingOrder("novel-no-valid-chapters");
    expect(orderMap.size).toBe(0);
  });
});
