import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import {
  DELETE as deleteOutline,
  GET as getOutline,
  PATCH as patchOutline,
  POST as postOutline,
} from "../src/app/api/novels/[id]/outline/route";
import { GET as getScene, PATCH as patchScene } from "../src/app/api/scenes/[id]/route";
import {
  GET as getRevisions,
  POST as checkpointRevision,
} from "../src/app/api/scenes/[id]/revisions/route";
import { POST as restoreRevision } from "../src/app/api/scenes/[id]/revisions/[revisionId]/restore/route";
import * as writingService from "../src/lib/writing/service";
import { CodexError } from "../src/lib/codex/errors";

const mockGetUser = vi.fn();
vi.mock("../src/lib/supabase/server", () => ({
  createSupabaseServerClient: vi.fn().mockResolvedValue({
    auth: {
      getUser: () => mockGetUser(),
    },
  }),
}));

describe("Writing REST Route Handlers", () => {
  const userId = "writing-api-user";
  const novelId = "novel-1";
  const sceneId = "scene-1";

  beforeEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
    mockGetUser.mockResolvedValue({
      data: { user: { id: userId, email: "writing@inkstory.local" } },
    });
  });

  describe("auth guard", () => {
    it("returns 401 on outline GET when unauthenticated @T551cbb5f", async () => {
      mockGetUser.mockResolvedValueOnce({ data: { user: null } });
      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`);
      const res = await getOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(401);
    });

    it("returns 401 on scene PATCH when unauthenticated @Tfe3a2e4f", async () => {
      mockGetUser.mockResolvedValueOnce({ data: { user: null } });
      const req = new NextRequest(`http://localhost:3000/api/scenes/${sceneId}`, {
        method: "PATCH",
        body: JSON.stringify({ content: "x" }),
      });
      const res = await patchScene(req, { params: Promise.resolve({ id: sceneId }) });
      expect(res.status).toBe(401);
    });
  });

  describe("GET/PATCH/POST/DELETE outline", () => {
    it("returns the outline tree @Tb6c83428", async () => {
      const outline = {
        novel: { id: novelId, title: "N" },
        acts: [],
        totals: { acts: 0, chapters: 0, scenes: 0, words: 0 },
      } as any;
      vi.spyOn(writingService, "getNovelOutline").mockResolvedValueOnce(outline);

      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`);
      const res = await getOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.outline).toEqual(outline);
    });

    it("creates a scene node and returns 201 @Tddefb9a2", async () => {
      const created = { kind: "scene", node: { id: "scene-2", title: "New Scene" } } as any;
      vi.spyOn(writingService, "createOutlineNode").mockResolvedValueOnce(created);

      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
        method: "POST",
        body: JSON.stringify({ kind: "scene", parentId: "chapter-1" }),
      });
      const res = await postOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(201);
      expect(writingService.createOutlineNode).toHaveBeenCalledWith(
        userId,
        novelId,
        expect.objectContaining({ kind: "scene", parentId: "chapter-1" }),
      );
    });

    it("rejects invalid kind on create @T9d107626", async () => {
      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
        method: "POST",
        body: JSON.stringify({ kind: "paragraph" }),
      });
      const res = await postOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(400);
    });

    it("maps service errors to status codes @T511e7d7e", async () => {
      vi.spyOn(writingService, "createOutlineNode").mockRejectedValueOnce(
        new CodexError("Act not found in this novel", "NOT_FOUND", 404),
      );
      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
        method: "POST",
        body: JSON.stringify({ kind: "chapter", parentId: "nope" }),
      });
      const res = await postOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(404);
    });

    it("renames and/or moves on PATCH @T0a04bebe", async () => {
      vi.spyOn(writingService, "renameOutlineNode").mockResolvedValueOnce({
        id: "scene-1",
        kind: "scene",
        title: "Renamed",
      } as any);
      vi.spyOn(writingService, "moveOutlineNode").mockResolvedValueOnce({
        id: "scene-1",
        kind: "scene",
        moved: true,
      } as any);

      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
        method: "PATCH",
        body: JSON.stringify({ kind: "scene", id: "scene-1", title: "Renamed", direction: "up" }),
      });
      const res = await patchOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.renamed.title).toBe("Renamed");
      expect(json.moved.moved).toBe(true);
    });

    it("rejects PATCH without title or direction @T6f1791ef", async () => {
      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
        method: "PATCH",
        body: JSON.stringify({ kind: "scene", id: "scene-1" }),
      });
      const res = await patchOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(400);
    });

    it("reorders via toIndex on PATCH @T883b8882", async () => {
      vi.spyOn(writingService, "moveOutlineNode").mockResolvedValueOnce({
        id: "scene-1",
        kind: "scene",
        moved: true,
      } as any);
      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
        method: "PATCH",
        body: JSON.stringify({ kind: "scene", id: "scene-1", toIndex: 2 }),
      });
      const res = await patchOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(200);
      expect(writingService.moveOutlineNode).toHaveBeenCalledWith(userId, novelId, {
        kind: "scene",
        id: "scene-1",
        direction: undefined,
        toIndex: 2,
      });
    });

    it("rejects PATCH with both direction and toIndex @Ta0f9e144", async () => {
      const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
        method: "PATCH",
        body: JSON.stringify({ kind: "scene", id: "scene-1", direction: "up", toIndex: 0 }),
      });
      const res = await patchOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(400);
    });

    it("rejects PATCH with invalid toIndex @T4f174566", async () => {
      for (const invalid of [-1, 1.5, "0"]) {
        const req = new NextRequest(`http://localhost:3000/api/novels/${novelId}/outline`, {
          method: "PATCH",
          body: JSON.stringify({ kind: "scene", id: "scene-1", toIndex: invalid }),
        });
        const res = await patchOutline(req, { params: Promise.resolve({ id: novelId }) });
        expect(res.status).toBe(400);
      }
    });

    it("soft-deletes via DELETE with kind and nodeId @T3ba8a337", async () => {
      vi.spyOn(writingService, "deleteOutlineNode").mockResolvedValueOnce({
        id: "scene-1",
        kind: "scene",
        deleted: true,
      } as any);
      const req = new NextRequest(
        `http://localhost:3000/api/novels/${novelId}/outline?kind=scene&nodeId=scene-1`,
        { method: "DELETE" },
      );
      const res = await deleteOutline(req, { params: Promise.resolve({ id: novelId }) });
      expect(res.status).toBe(200);
      expect(writingService.deleteOutlineNode).toHaveBeenCalledWith(
        userId,
        novelId,
        "scene",
        "scene-1",
      );
    });
  });

  describe("scene editor routes", () => {
    it("GET returns the editor scene @Tee55e856", async () => {
      const scene = { id: sceneId, title: "S", content: "" } as any;
      vi.spyOn(writingService, "getSceneForEditor").mockResolvedValueOnce(scene);

      const req = new NextRequest(`http://localhost:3000/api/scenes/${sceneId}`);
      const res = await getScene(req, { params: Promise.resolve({ id: sceneId }) });
      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.scene).toEqual(scene);
    });

    it("PATCH saves content and recomputes word count server-side @T665a6b07", async () => {
      const scene = { id: sceneId, content: "hello world", wordCount: 2 } as any;
      vi.spyOn(writingService, "updateScene").mockResolvedValueOnce(scene);

      const req = new NextRequest(`http://localhost:3000/api/scenes/${sceneId}`, {
        method: "PATCH",
        body: JSON.stringify({ content: "hello world" }),
      });
      const res = await patchScene(req, { params: Promise.resolve({ id: sceneId }) });
      expect(res.status).toBe(200);
      expect(writingService.updateScene).toHaveBeenCalledWith(userId, sceneId, {
        content: "hello world",
      });
    });

    it("PATCH accepts contentDoc @Td58b6e42", async () => {
      const scene = { id: sceneId, content: "hello", contentFormat: "TIPTAP_JSON" } as any;
      vi.spyOn(writingService, "updateScene").mockResolvedValueOnce(scene);
      const doc = {
        type: "doc",
        content: [{ type: "paragraph", content: [{ type: "text", text: "hello" }] }],
      };
      const req = new NextRequest(`http://localhost:3000/api/scenes/${sceneId}`, {
        method: "PATCH",
        body: JSON.stringify({ contentDoc: doc }),
      });
      const res = await patchScene(req, { params: Promise.resolve({ id: sceneId }) });
      expect(res.status).toBe(200);
      expect(writingService.updateScene).toHaveBeenCalledWith(userId, sceneId, { contentDoc: doc });
    });

    it("GET revisions lists history @T4a9c7eb4", async () => {
      vi.spyOn(writingService, "listSceneRevisions").mockResolvedValueOnce([
        { id: "rev-1", sceneId, title: "T", contentPreview: "hi" } as any,
      ]);
      const req = new NextRequest(`http://localhost:3000/api/scenes/${sceneId}/revisions?limit=5`);
      const res = await getRevisions(req, { params: Promise.resolve({ id: sceneId }) });
      expect(res.status).toBe(200);
      const json = await res.json<any>();
      expect(json.revisions).toHaveLength(1);
      expect(writingService.listSceneRevisions).toHaveBeenCalledWith(userId, sceneId, 5);
    });

    it("POST revisions takes a MANUAL checkpoint @T3f89b14f", async () => {
      vi.spyOn(writingService, "checkpointScene").mockResolvedValueOnce({
        id: "rev-9",
        sceneId,
        reason: "MANUAL",
      } as any);
      const req = new NextRequest(`http://localhost:3000/api/scenes/${sceneId}/revisions`, {
        method: "POST",
      });
      const res = await checkpointRevision(req, { params: Promise.resolve({ id: sceneId }) });
      expect(res.status).toBe(201);
      const json = await res.json<any>();
      expect(json.revision).toMatchObject({ id: "rev-9", reason: "MANUAL" });
      expect(writingService.checkpointScene).toHaveBeenCalledWith(userId, sceneId);
    });

    it("POST revisions maps access errors and requires a session @T4f0c88f1", async () => {
      vi.spyOn(writingService, "checkpointScene").mockRejectedValueOnce(
        new CodexError("You do not have access", "FORBIDDEN", 403),
      );
      const url = `http://localhost:3000/api/scenes/${sceneId}/revisions`;
      const denied = await checkpointRevision(new NextRequest(url, { method: "POST" }), {
        params: Promise.resolve({ id: sceneId }),
      });
      expect(denied.status).toBe(403);

      mockGetUser.mockResolvedValueOnce({ data: { user: null } });
      const anon = await checkpointRevision(new NextRequest(url, { method: "POST" }), {
        params: Promise.resolve({ id: sceneId }),
      });
      expect(anon.status).toBe(401);
    });

    it("POST restore applies a revision @T4893e15f", async () => {
      const scene = { id: sceneId, content: "restored" } as any;
      vi.spyOn(writingService, "restoreSceneRevision").mockResolvedValueOnce(scene);
      const req = new NextRequest(
        `http://localhost:3000/api/scenes/${sceneId}/revisions/rev-1/restore`,
        { method: "POST" },
      );
      const res = await restoreRevision(req, {
        params: Promise.resolve({ id: sceneId, revisionId: "rev-1" }),
      });
      expect(res.status).toBe(200);
      expect(writingService.restoreSceneRevision).toHaveBeenCalledWith(userId, sceneId, "rev-1");
    });

    it("PATCH with an empty body returns 400 @T3167a248", async () => {
      const req = new NextRequest(`http://localhost:3000/api/scenes/${sceneId}`, {
        method: "PATCH",
        body: JSON.stringify({}),
      });
      const res = await patchScene(req, { params: Promise.resolve({ id: sceneId }) });
      expect(res.status).toBe(400);
    });
  });
});
