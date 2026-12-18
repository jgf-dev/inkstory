import { Temporal } from "temporal-polyfill";
import { afterAll, beforeAll, describe, expect, it } from "vite-plus/test";
import {
  assembleCodexContextForScene,
  CodexError,
  createCodexAlias,
  createCodexEntry,
  createCodexProgression,
  createCodexRelation,
  createCodexTag,
  createInitialAliases,
  createInitialTags,
  deleteCodexAlias,
  deleteCodexEntry,
  deleteCodexProgression,
  deleteCodexRelation,
  deleteCodexTag,
  getCodexEntry,
  listCodexEntriesForNovel,
  listCodexEntriesForSeries,
  loadNovelSceneReadingOrder,
  resolveCodexEntryAtScene,
  scanMentionsInNovel,
  scanMentionsInScene,
  updateCodexEntry,
  updateCodexProgression,
  updateCodexRelation,
} from "../src/lib/codex/service";
import { db } from "../src/lib/prisma";

describe("Codex Service & Scoping Engine", { timeout: 20_000 }, () => {
  // Unique IDs per suite run. Analysis uses a shared CI Postgres; fixed IDs let
  // overlapping runs' afterAll delete each other's users/series mid-suite
  // (FK / "Novel not found" flakes on aliases/relations/progressions/mentions).
  const runId = crypto.randomUUID();
  const userId = crypto.randomUUID();
  const otherUserId = crypto.randomUUID();

  const seriesId = `test-codex-series-${runId}`;
  const novelAId = `test-codex-novel-a-${runId}`;
  const novelBId = `test-codex-novel-b-${runId}`; // In same series as novel A
  const novelStandaloneId = `test-codex-novel-standalone-${runId}`; // No series

  const actAId = `test-codex-act-a-${runId}`;
  const chapterAId = `test-codex-chapter-a-${runId}`;
  const sceneA1Id = `test-codex-scene-a1-${runId}`;
  const sceneA2Id = `test-codex-scene-a2-${runId}`;

  const actBId = `test-codex-act-b-${runId}`;
  const chapterBId = `test-codex-chapter-b-${runId}`;
  const sceneB1Id = `test-codex-scene-b1-${runId}`;

  beforeAll(async () => {
    const now = Temporal.Now.plainDateTimeISO();

    // 1. Create primary test user
    await db.orm.public.User.upsert({
      create: {
        id: userId,
        email: `codex-test-${runId}@inkstory.local`,
        name: "Codex Test User",
        updatedAt: now,
      },
      update: { updatedAt: now },
    });

    // 2. Create other user for permission testing
    await db.orm.public.User.upsert({
      create: {
        id: otherUserId,
        email: `codex-other-${runId}@inkstory.local`,
        name: "Other User",
        updatedAt: now,
      },
      update: { updatedAt: now },
    });

    // 3. Create Series
    await db.orm.public.Series.upsert({
      create: {
        id: seriesId,
        ownerId: userId,
        title: "Test Chronicles Series",
        position: 0,
        updatedAt: now,
      },
      update: { updatedAt: now },
    });

    // 4. Create Novel A in Series
    await db.orm.public.Novel.upsert({
      create: {
        id: novelAId,
        ownerId: userId,
        seriesId,
        title: "Novel Book One",
        position: 0,
        updatedAt: now,
      },
      update: { updatedAt: now },
    });

    // 5. Create Novel B in same Series
    await db.orm.public.Novel.upsert({
      create: {
        id: novelBId,
        ownerId: userId,
        seriesId,
        title: "Novel Book Two",
        position: 1,
        updatedAt: now,
      },
      update: { updatedAt: now },
    });

    // 6. Create Standalone Novel
    await db.orm.public.Novel.upsert({
      create: {
        id: novelStandaloneId,
        ownerId: userId,
        seriesId: null,
        title: "Standalone Novel",
        position: 0,
        updatedAt: now,
      },
      update: { updatedAt: now },
    });

    // 7. Hierarchy for Novel A -> Scene A1
    await db.orm.public.Act.upsert({
      create: { id: actAId, novelId: novelAId, title: "Act 1", position: 0, updatedAt: now },
      update: { updatedAt: now },
    });
    await db.orm.public.Chapter.upsert({
      create: { id: chapterAId, actId: actAId, title: "Chapter 1", position: 0, updatedAt: now },
      update: { updatedAt: now },
    });
    await db.orm.public.Scene.upsert({
      create: {
        id: sceneA1Id,
        chapterId: chapterAId,
        title: "Scene 1",
        position: 0,
        updatedAt: now,
      },
      update: { updatedAt: now },
    });
    await db.orm.public.Scene.upsert({
      create: {
        id: sceneA2Id,
        chapterId: chapterAId,
        title: "Scene 2",
        position: 1,
        updatedAt: now,
      },
      update: { updatedAt: now },
    });

    // 8. Hierarchy for Novel B -> Scene B1
    await db.orm.public.Act.upsert({
      create: { id: actBId, novelId: novelBId, title: "Act 1", position: 0, updatedAt: now },
      update: { updatedAt: now },
    });
    await db.orm.public.Chapter.upsert({
      create: { id: chapterBId, actId: actBId, title: "Chapter 1", position: 0, updatedAt: now },
      update: { updatedAt: now },
    });
    await db.orm.public.Scene.upsert({
      create: {
        id: sceneB1Id,
        chapterId: chapterBId,
        title: "Scene 1",
        position: 0,
        updatedAt: now,
      },
      update: { updatedAt: now },
    });
  });

  afterAll(async () => {
    // Best-effort cleanup of THIS run's fixtures only (unique IDs above).
    // Deleting the owner cascades series/novels/codex rows for this run.
    try {
      await db.orm.public.User.where({ id: userId }).delete();
    } catch {
      // ignore
    }
    try {
      await db.orm.public.User.where({ id: otherUserId }).delete();
    } catch {
      // ignore
    }
  });

  describe("Entry Creation & Scoping Rules", () => {
    it("fails when name is blank @Tf1fd9a05", async () => {
      await expect(createCodexEntry(userId, { name: "   ", novelId: novelAId })).rejects.toThrow(
        CodexError,
      );
    });

    it("fails when book-scoped entry has no novelId @T0c15458f", async () => {
      await expect(createCodexEntry(userId, { name: "Hero", seriesScoped: false })).rejects.toThrow(
        /Book-scoped codex entries require a novelId/,
      );
    });

    it("fails when series-scoped entry has no seriesId @T4734147e", async () => {
      await expect(
        createCodexEntry(userId, { name: "World Lore", seriesScoped: true }),
      ).rejects.toThrow(/Series-scoped codex entries require a seriesId/);
    });

    it("fails when creating entry for another user's novel or series @T496b620a", async () => {
      await expect(
        createCodexEntry(otherUserId, { name: "Intruder", novelId: novelAId }),
      ).rejects.toThrow(/permission/);

      await expect(
        createCodexEntry(otherUserId, { name: "Intruder", seriesScoped: true, seriesId }),
      ).rejects.toThrow(/permission/);
    });

    it("creates a book-scoped entry successfully with aliases and tags @T7f049031", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Eldrin the Mage",
        type: "CHARACTER",
        description: "A scholar from the high tower.",
        trackingMode: "ALWAYS",
        seriesScoped: false,
        novelId: novelAId,
        aliases: ["The Gray Sage", "Eldrin"],
        tags: [{ name: "Protagonist", color: "#3b82f6" }],
        customFields: { magicRank: 5 },
      });

      expect(entry.id).toBeDefined();
      expect(entry.name).toBe("Eldrin the Mage");
      expect(entry.seriesScoped).toBe(false);
      expect(entry.novelId).toBe(novelAId);
      expect(entry.seriesId).toBe(seriesId); // inherited from Novel A
      expect(entry.aliases).toHaveLength(2);
      expect(entry.tags).toHaveLength(1);
      expect(entry.tags[0].name).toBe("Protagonist");
    });

    it("creates a series-scoped entry successfully @T2fd64fb7", async () => {
      const entry = await createCodexEntry(userId, {
        name: "The First Sundering",
        type: "LORE",
        description: "Ancient disaster impacting the entire world.",
        seriesScoped: true,
        seriesId,
      });

      expect(entry.id).toBeDefined();
      expect(entry.name).toBe("The First Sundering");
      expect(entry.seriesScoped).toBe(true);
      expect(entry.seriesId).toBe(seriesId);
      expect(entry.novelId).toBeNull(); // Series-scoped has null novelId
    });
  });

  describe("Querying & Scoping Enforcement", () => {
    it("lists both book-scoped and series-scoped entries for Novel A @T0774ac38", async () => {
      const entries = await listCodexEntriesForNovel(userId, novelAId);
      const names = entries.map((e) => e.name);

      expect(names).toContain("Eldrin the Mage"); // book-scoped to Novel A
      expect(names).toContain("The First Sundering"); // series-scoped to series
    });

    it("does NOT leak Novel A book-scoped entries into Novel B, but Novel B sees the series-scoped entry @Taff50bf4", async () => {
      // Create a book-scoped entry strictly for Novel B
      await createCodexEntry(userId, {
        name: "Boran the Guard",
        type: "CHARACTER",
        seriesScoped: false,
        novelId: novelBId,
      });

      const entriesB = await listCodexEntriesForNovel(userId, novelBId);
      const namesB = entriesB.map((e) => e.name);

      expect(namesB).toContain("Boran the Guard");
      expect(namesB).toContain("The First Sundering"); // Series-scoped is shared
      expect(namesB).not.toContain("Eldrin the Mage"); // Novel A entry must NOT appear in Novel B!
    });

    it("filters entries by type, trackingMode, and search string @Tc3d0e8d4", async () => {
      const charEntries = await listCodexEntriesForNovel(userId, novelAId, {
        type: "CHARACTER",
      });
      expect(charEntries.every((e) => e.type === "CHARACTER")).toBe(true);

      const searchResult = await listCodexEntriesForNovel(userId, novelAId, {
        search: "Sundering",
      });
      expect(searchResult.some((e) => e.name === "The First Sundering")).toBe(true);
      expect(searchResult.some((e) => e.name === "Eldrin the Mage")).toBe(false);
    });

    it("lists series entries with seriesOnly flag @Td1d996dc", async () => {
      const seriesOnly = await listCodexEntriesForSeries(userId, seriesId, {
        seriesOnly: true,
      });
      expect(seriesOnly.every((e) => e.seriesScoped === true)).toBe(true);
      expect(seriesOnly.some((e) => e.name === "The First Sundering")).toBe(true);
      expect(seriesOnly.some((e) => e.name === "Eldrin the Mage")).toBe(false);
    });

    it("populates aliases and tags on series listings identically to novel listings @T1e4e3b4d", async () => {
      const entries = await listCodexEntriesForSeries(userId, seriesId);
      expect(entries.length).toBeGreaterThan(0);
      for (const e of entries) {
        expect(Array.isArray(e.aliases)).toBe(true);
        expect(Array.isArray(e.tags)).toBe(true);
      }
    });

    it("strictly ignores provided seriesId when book-scoped novel has no series @Tdede79bc", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Standalone Scope Check",
        novelId: novelStandaloneId,
        seriesScoped: false,
        seriesId: "arbitrary-foreign-series-id",
      });
      expect(entry.novelId).toBe(novelStandaloneId);
      expect(entry.seriesId).toBeNull();
    });

    it("enforces tenant isolation on series codex listings @Te72fc914", async () => {
      await expect(listCodexEntriesForSeries(otherUserId, seriesId)).rejects.toThrow(
        /Unauthorized/,
      );
    });
  });

  describe("Update & Deletion", () => {
    it("updates entry details and prevents unauthorized updates @T454b6b9e", async () => {
      const created = await createCodexEntry(userId, {
        name: "Temporary Artifact",
        type: "ITEM",
        novelId: novelAId,
      });

      await expect(updateCodexEntry(otherUserId, created.id, { name: "Hacked" })).rejects.toThrow(
        /Unauthorized/,
      );

      const updated = await updateCodexEntry(userId, created.id, {
        name: "Ancient Staff of Power",
        color: "#10b981",
      });

      expect(updated.name).toBe("Ancient Staff of Power");
      expect(updated.color).toBe("#10b981");
    });

    it("soft deletes an entry and verifies it is excluded from novel listings @Tc963d85b", async () => {
      const created = await createCodexEntry(userId, {
        name: "Vanishing Ghost",
        type: "CHARACTER",
        novelId: novelAId,
      });

      const delResult = await deleteCodexEntry(userId, created.id);
      expect(delResult.success).toBe(true);
      expect(delResult.deleted).toBe("soft");

      // Verify it cannot be retrieved via getCodexEntry
      await expect(getCodexEntry(userId, created.id)).rejects.toThrow(CodexError);

      // Verify it is excluded from listCodexEntriesForNovel
      const novelEntries = await listCodexEntriesForNovel(userId, novelAId);
      expect(novelEntries.some((e) => e.id === created.id)).toBe(false);
    });

    it("hard deletes an entry cleanly @Td0025411", async () => {
      const created = await createCodexEntry(userId, {
        name: "Hard Delete Candidate",
        type: "ITEM",
        novelId: novelAId,
      });

      const hardDel = await deleteCodexEntry(userId, created.id, true);
      expect(hardDel.success).toBe(true);
      expect(hardDel.deleted).toBe("hard");

      const inDb = await db.orm.public.CodexEntry.where({ id: created.id }).first();
      expect(inDb).toBeNull();
    });

    it("updates scoping from book-scoped to series-scoped @T282a1ad9", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Promoted to Series",
        novelId: novelAId,
        seriesScoped: false,
      });

      const updated = await updateCodexEntry(userId, entry.id, {
        seriesScoped: true,
        seriesId,
      });

      expect(updated.seriesScoped).toBe(true);
      expect(updated.seriesId).toBe(seriesId);
      expect(updated.novelId).toBeNull();
    });
  });

  describe("Aliases & Tags CRUD", () => {
    it("manages aliases lifecycle @T5b8f593e", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Alias Test Subject",
        novelId: novelAId,
      });

      const alias = await createCodexAlias(userId, {
        entryId: entry.id,
        name: "The Shadow",
      });
      expect(alias.name).toBe("The Shadow");

      const refreshed = await getCodexEntry(userId, entry.id);
      expect(refreshed.aliases.some((a) => a.id === alias.id)).toBe(true);

      const del = await deleteCodexAlias(userId, alias.id);
      expect(del.success).toBe(true);

      const finalCheck = await getCodexEntry(userId, entry.id);
      expect(finalCheck.aliases.some((a) => a.id === alias.id)).toBe(false);
    });

    it("manages tags lifecycle @T09c0add5", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Tag Test Subject",
        novelId: novelAId,
      });

      const tag = await createCodexTag(userId, {
        entryId: entry.id,
        name: "Royalty",
        color: "#f59e0b",
      });
      expect(tag.name).toBe("Royalty");

      const refreshed = await getCodexEntry(userId, entry.id);
      expect(refreshed.tags.some((t) => t.id === tag.id)).toBe(true);

      const del = await deleteCodexTag(userId, tag.id);
      expect(del.success).toBe(true);
    });
  });

  describe("Bulk initial aliases & tags", () => {
    const now = () => Temporal.Now.plainDateTimeISO("UTC");

    it("bulk-inserts trimmed aliases and tags, skipping blanks @T40f83ed0", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Bulk Entry",
        novelId: novelAId,
        aliases: ["  Alpha ", "", "   ", "Beta", "Gamma"],
        tags: [{ name: " Hero " }, { name: "  " }, { name: "Villain", color: "#ff0000" }],
      });

      expect(entry.aliases.map((a) => a.name).sort()).toEqual(["Alpha", "Beta", "Gamma"]);
      expect(entry.tags.map((t) => t.name).sort()).toEqual(["Hero", "Villain"]);
      const hero = entry.tags.find((t) => t.name === "Hero");
      const villain = entry.tags.find((t) => t.name === "Villain");
      expect(hero?.color).toBeNull();
      expect(villain?.color).toBe("#ff0000");
      expect(new Set(entry.aliases.map((a) => a.id)).size).toBe(3);
    });

    it("returns inserted counts and skips the insert for empty input @T3d3c9b4c", async () => {
      const entry = await createCodexEntry(userId, { name: "Count Entry", novelId: novelAId });

      expect(await createInitialAliases(entry.id, undefined, now())).toBe(0);
      expect(await createInitialAliases(entry.id, ["", "  "], now())).toBe(0);
      expect(await createInitialTags(entry.id, undefined, now())).toBe(0);
      expect(await createInitialTags(entry.id, [{ name: " " }], now())).toBe(0);

      expect(await createInitialAliases(entry.id, ["One", " Two "], now())).toBe(2);
      expect(
        await createInitialTags(entry.id, [{ name: "T1" }, { name: "T2", color: null }], now()),
      ).toBe(2);

      const refreshed = await getCodexEntry(userId, entry.id);
      expect(refreshed.aliases.map((a) => a.name).sort()).toEqual(["One", "Two"]);
      expect(refreshed.tags.map((t) => t.name).sort()).toEqual(["T1", "T2"]);
    });
  });

  describe("Relations Engine CRUD & Scoping", () => {
    it("rejects relation when source and target are the same @T7a3610a0", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Lonely Soul",
        novelId: novelAId,
      });

      await expect(
        createCodexRelation(userId, {
          sourceEntryId: entry.id,
          targetEntryId: entry.id,
          relationType: "SELF",
        }),
      ).rejects.toThrow(/relation to itself/);
    });

    it("creates, updates, and deletes valid relations @T5c06e7a3", async () => {
      const master = await createCodexEntry(userId, {
        name: "Master Luke",
        novelId: novelAId,
      });
      const apprentice = await createCodexEntry(userId, {
        name: "Apprentice Ben",
        novelId: novelAId,
      });

      const relation = await createCodexRelation(userId, {
        sourceEntryId: master.id,
        targetEntryId: apprentice.id,
        relationType: "MENTOR_TO",
        reverseType: "APPRENTICE_OF",
        description: "Training in the ways of the Force.",
      });

      expect(relation.relationType).toBe("MENTOR_TO");

      const updated = await updateCodexRelation(userId, relation.id, {
        description: "Training completed.",
      });
      expect(updated?.description).toBe("Training completed.");

      const del = await deleteCodexRelation(userId, relation.id);
      expect(del.success).toBe(true);
    });

    it("resolves related entry details and cascades soft-delete to active relations @T252b0dae", async () => {
      const hero = await createCodexEntry(userId, {
        name: "Test Cascade Hero",
        novelId: novelAId,
      });
      const villain = await createCodexEntry(userId, {
        name: "Test Cascade Villain",
        novelId: novelAId,
      });

      await createCodexRelation(userId, {
        sourceEntryId: hero.id,
        targetEntryId: villain.id,
        relationType: "NEMESIS",
      });

      const heroWithRelation = await getCodexEntry(userId, hero.id);
      expect(heroWithRelation.sourceRelations.length).toBe(1);
      expect(heroWithRelation.sourceRelations[0].targetEntry).toBeDefined();
      expect(heroWithRelation.sourceRelations[0].targetEntry.name).toBe("Test Cascade Villain");

      // Soft delete villain
      await deleteCodexEntry(userId, villain.id);

      // Hero should no longer display the relation to soft-deleted villain
      const heroAfterVillainDelete = await getCodexEntry(userId, hero.id);
      expect(heroAfterVillainDelete.sourceRelations.length).toBe(0);
    });

    it("rejects relation between entries of different novels with no shared series @T6cac7979", async () => {
      const bookAEntry = await createCodexEntry(userId, {
        name: "Character in Book A",
        novelId: novelAId,
      });
      const standaloneEntry = await createCodexEntry(userId, {
        name: "Character in Standalone",
        novelId: novelStandaloneId,
      });

      await expect(
        createCodexRelation(userId, {
          sourceEntryId: bookAEntry.id,
          targetEntryId: standaloneEntry.id,
          relationType: "RIVAL",
        }),
      ).rejects.toThrow(/Cannot relate entries from different novels outside a shared series/);
    });
  });

  describe("Temporal Progressions CRUD & Scoping", () => {
    it("creates progression when entry is accessible to the scene's novel @T6696818a", async () => {
      const hero = await createCodexEntry(userId, {
        name: "Hero with Progression",
        novelId: novelAId,
      });

      const prog = await createCodexProgression(userId, {
        entryId: hero.id,
        sceneId: sceneA1Id,
        mode: "ADDITION",
        description: "Discovered magical abilities in Scene 1.",
        position: 0,
      });

      expect(prog.id).toBeDefined();
      expect(prog.description).toBe("Discovered magical abilities in Scene 1.");

      const updated = await updateCodexProgression(userId, prog.id, {
        description: "Discovered greater powers.",
      });
      expect(updated?.description).toBe("Discovered greater powers.");

      const del = await deleteCodexProgression(userId, prog.id);
      expect(del.success).toBe(true);
    });

    it("allows series-scoped entry progression in any scene belonging to that series @T63ae438a", async () => {
      const loreEntry = await createCodexEntry(userId, {
        name: "World Religion",
        type: "LORE",
        seriesScoped: true,
        seriesId,
      });

      const prog = await createCodexProgression(userId, {
        entryId: loreEntry.id,
        sceneId: sceneA1Id,
        mode: "ADDITION",
        description: "Temple discovered in Scene A1.",
      });

      expect(prog.id).toBeDefined();

      // Clean up
      await deleteCodexProgression(userId, prog.id);
    });

    it("rejects progression when scene context is invalid or not found @Tef2248a6", async () => {
      const entry = await createCodexEntry(userId, {
        name: "Lost Wanderer",
        novelId: novelAId,
      });

      await expect(
        createCodexProgression(userId, {
          entryId: entry.id,
          sceneId: "non-existent-scene",
          description: "Cannot link",
        }),
      ).rejects.toThrow(/Scene not found/);
    });

    it("rejects progression when book-scoped entry belongs to a different novel than the scene @Tb4bf23f2", async () => {
      const standaloneHero = await createCodexEntry(userId, {
        name: "Standalone Character",
        novelId: novelStandaloneId, // Standalone novel
      });

      // Attempt to link to Scene A1 (which is in Novel A)
      await expect(
        createCodexProgression(userId, {
          entryId: standaloneHero.id,
          sceneId: sceneA1Id,
          description: "Cannot cross books!",
        }),
      ).rejects.toThrow(/Book-scoped entry cannot be linked to a scene in a different novel/);
    });
  });

  describe("Progression resolution at scene (STO-1153)", () => {
    it("loads novel scene reading order for non-deleted scenes @Tfeaf80fe", async () => {
      const order = await loadNovelSceneReadingOrder(novelAId);
      expect(order.get(sceneA1Id)).toMatchObject({
        sceneId: sceneA1Id,
        actPosition: 0,
        chapterPosition: 0,
        scenePosition: 0,
      });
      expect(order.get(sceneA2Id)).toMatchObject({
        sceneId: sceneA2Id,
        scenePosition: 1,
      });
      expect(order.has(sceneB1Id)).toBe(false);
    });

    it("applies ADDITION then REPLACEMENT progressions in reading order @T73f60dd8", async () => {
      const hero = await createCodexEntry(userId, {
        name: "Resolve Hero",
        description: "Base hero.",
        novelId: novelAId,
      });

      const early = await createCodexProgression(userId, {
        entryId: hero.id,
        sceneId: sceneA1Id,
        mode: "ADDITION",
        description: "Learned a spell.",
        position: 0,
      });
      const late = await createCodexProgression(userId, {
        entryId: hero.id,
        sceneId: sceneA2Id,
        mode: "REPLACEMENT",
        description: "Became the Archmage.",
        position: 0,
      });

      const atScene1 = await resolveCodexEntryAtScene(userId, hero.id, sceneA1Id);
      expect(atScene1.baseDescription).toBe("Base hero.");
      expect(atScene1.description).toBe("Base hero.\nLearned a spell.");
      expect(atScene1.appliedProgressionIds).toEqual([early.id]);

      const atScene2 = await resolveCodexEntryAtScene(userId, hero.id, sceneA2Id);
      expect(atScene2.description).toBe("Became the Archmage.");
      expect(atScene2.appliedProgressionIds).toEqual([early.id, late.id]);
    });

    it("resolves series-scoped entries against scenes in the same series @T544b56b1", async () => {
      const lore = await createCodexEntry(userId, {
        name: "Resolve Lore",
        type: "LORE",
        description: "Old myth.",
        seriesScoped: true,
        seriesId,
      });
      const prog = await createCodexProgression(userId, {
        entryId: lore.id,
        sceneId: sceneA1Id,
        mode: "ADDITION",
        description: "Myth expands.",
      });

      const resolved = await resolveCodexEntryAtScene(userId, lore.id, sceneA1Id);
      expect(resolved.description).toBe("Old myth.\nMyth expands.");
      expect(resolved.appliedProgressionIds).toEqual([prog.id]);
    });

    it("rejects unauthorized or missing entry/scene contexts @Tffc08fdc", async () => {
      const hero = await createCodexEntry(userId, {
        name: "Auth Resolve Hero",
        novelId: novelAId,
      });

      await expect(resolveCodexEntryAtScene(otherUserId, hero.id, sceneA1Id)).rejects.toThrow(
        /Unauthorized/,
      );
      await expect(resolveCodexEntryAtScene(userId, "missing-entry", sceneA1Id)).rejects.toThrow(
        /Codex entry not found/,
      );
      await expect(resolveCodexEntryAtScene(userId, hero.id, "missing-scene")).rejects.toThrow(
        CodexError,
      );
    });

    it("rejects book-scoped resolution against a different novel scene @T2db550fc", async () => {
      const standalone = await createCodexEntry(userId, {
        name: "Standalone Resolve",
        novelId: novelStandaloneId,
      });
      await expect(resolveCodexEntryAtScene(userId, standalone.id, sceneA1Id)).rejects.toThrow(
        /Book-scoped entry cannot be resolved against a scene in a different novel/,
      );
    });

    it("rejects series-scoped resolution when scene series does not match @T86516c4e", async () => {
      const lore = await createCodexEntry(userId, {
        name: "Wrong Series Lore",
        type: "LORE",
        seriesScoped: true,
        seriesId,
      });
      // standalone novel has no series — resolveSceneContext seriesId is null
      const actS = `test-codex-act-standalone-${runId}`;
      const chapterS = `test-codex-chapter-standalone-${runId}`;
      const sceneS = `test-codex-scene-standalone-${runId}`;
      const now = Temporal.Now.plainDateTimeISO();
      await db.orm.public.Act.upsert({
        create: { id: actS, novelId: novelStandaloneId, title: "Act", position: 0, updatedAt: now },
        update: { updatedAt: now },
      });
      await db.orm.public.Chapter.upsert({
        create: { id: chapterS, actId: actS, title: "Ch", position: 0, updatedAt: now },
        update: { updatedAt: now },
      });
      await db.orm.public.Scene.upsert({
        create: { id: sceneS, chapterId: chapterS, title: "Sc", position: 0, updatedAt: now },
        update: { updatedAt: now },
      });

      await expect(resolveCodexEntryAtScene(userId, lore.id, sceneS)).rejects.toThrow(
        /Series-scoped entry does not belong to the scene's series/,
      );
    });
  });

  describe("Mention Scanning Service Integration", () => {
    it("scans mentions in novel context identifying both book and series entries @T053350d8", async () => {
      // Eldrin the Mage (alias: The Gray Sage) and The First Sundering exist in Novel A context
      const text = "The Gray Sage studied the aftermath of The First Sundering.";
      const result = await scanMentionsInNovel(userId, novelAId, text);

      expect(result.matches.length).toBeGreaterThanOrEqual(2);
      const matchedTexts = result.matches.map((m) => m.matchedText);
      expect(matchedTexts).toContain("The Gray Sage");
      expect(matchedTexts).toContain("The First Sundering");
    });

    it("scans mentions in scene context including scene content and additional text @Tcfca89ee", async () => {
      const result = await scanMentionsInScene(userId, sceneA1Id, "Eldrin was here.");
      expect(result.matchedEntryIds.length).toBeGreaterThan(0);
    });

    it("scans mentions in scene context with accurate character offsets when explicit text is provided @Ta2dd8ab9", async () => {
      const explicitText = "Eldrin the Mage appeared at the threshold.";
      const result = await scanMentionsInScene(userId, sceneA1Id, explicitText);

      expect(result.matches.length).toBeGreaterThan(0);
      const firstMatch = result.matches[0];
      expect(firstMatch.matchedText).toBe("Eldrin the Mage");
      expect(firstMatch.startIndex).toBe(0);
      expect(firstMatch.endIndex).toBe(15);
      expect(explicitText.substring(firstMatch.startIndex, firstMatch.endIndex)).toBe(
        firstMatch.matchedText,
      );
    });
  });
  describe("Scene context assembly (STO-1171)", () => {
    it("loads entries, aliases, relations, and progressions into the assembled context @Td802383e", async () => {
      const captain = await createCodexEntry(userId, {
        name: "Zephyrine Vauclair",
        description: "Ship captain.",
        aliases: ["The Gull"],
        novelId: novelAId,
      });
      const ship = await createCodexEntry(userId, {
        name: "Quillon Wake",
        type: "ITEM",
        description: "A sloop.",
        novelId: novelAId,
      });
      const harbor = await createCodexEntry(userId, {
        name: "Ostrava Reach",
        type: "LOCATION",
        description: "A harbor.",
        novelId: novelAId,
      });
      const sealed = await createCodexEntry(userId, {
        name: "Brannoch Sealed",
        description: "Never auto-included.",
        trackingMode: "NEVER",
        novelId: novelAId,
      });
      const banner = await createCodexEntry(userId, {
        name: "Tidewatch Banner",
        type: "LORE",
        description: "Series-wide sigil.",
        trackingMode: "ALWAYS",
        seriesScoped: true,
        seriesId,
      });

      await createCodexRelation(userId, {
        sourceEntryId: captain.id,
        targetEntryId: ship.id,
        relationType: "captains",
      });
      await createCodexRelation(userId, {
        sourceEntryId: ship.id,
        targetEntryId: harbor.id,
        relationType: "moored at",
      });
      const early = await createCodexProgression(userId, {
        entryId: captain.id,
        sceneId: sceneA1Id,
        mode: "ADDITION",
        description: "Lost an eye.",
      });
      await createCodexProgression(userId, {
        entryId: captain.id,
        sceneId: sceneA2Id,
        mode: "ADDITION",
        description: "Took the admiralty.",
      });

      const context = await assembleCodexContextForScene(userId, {
        sceneId: sceneA1Id,
        novelId: novelAId,
        beatText: "The Gull scans the horizon.",
        manualAttachmentIds: [sealed.id],
        options: { maxEntries: 500 },
      });

      const byId = new Map(context.entries.map((entry) => [entry.id, entry]));
      expect(context.meta.sceneId).toBe(sceneA1Id);
      expect(byId.get(sealed.id)?.source).toBe("manual");
      expect(byId.get(banner.id)?.source).toBe("always");
      expect(byId.get(captain.id)).toMatchObject({
        source: "mention",
        aliases: ["The Gull"],
        description: "Ship captain.\nLost an eye.",
        appliedProgressionIds: [early.id],
      });
      expect(byId.get(ship.id)).toMatchObject({ source: "relation", relationDepth: 1 });
      expect(byId.get(harbor.id)).toMatchObject({ source: "relation", relationDepth: 2 });

      const withoutSeries = await assembleCodexContextForScene(userId, {
        sceneId: sceneA1Id,
        options: { includeSeriesCodex: false, maxEntries: 500 },
      });
      expect(withoutSeries.entries.some((entry) => entry.id === banner.id)).toBe(false);
    });

    it("returns an empty context for a scene whose novel has no Codex entries @T5f9dadf9", async () => {
      const now = Temporal.Now.plainDateTimeISO();
      const novelId = `test-codex-novel-empty-${runId}`;
      const actId = `test-codex-act-empty-${runId}`;
      const chapterId = `test-codex-chapter-empty-${runId}`;
      const sceneId = `test-codex-scene-empty-${runId}`;
      await db.orm.public.Novel.upsert({
        create: { id: novelId, ownerId: userId, title: "Empty", position: 9, updatedAt: now },
        update: { updatedAt: now },
      });
      await db.orm.public.Act.upsert({
        create: { id: actId, novelId, title: "Act", position: 0, updatedAt: now },
        update: { updatedAt: now },
      });
      await db.orm.public.Chapter.upsert({
        create: { id: chapterId, actId, title: "Ch", position: 0, updatedAt: now },
        update: { updatedAt: now },
      });
      await db.orm.public.Scene.upsert({
        create: { id: sceneId, chapterId, title: "Sc", position: 0, updatedAt: now },
        update: { updatedAt: now },
      });

      const context = await assembleCodexContextForScene(userId, {
        sceneId,
        beatText: "Nobody here.",
      });
      expect(context).toEqual({
        entries: [],
        meta: { totalCandidates: 0, finalCount: 0, truncated: false, sceneId },
      });
    });

    it("rejects other users, mismatched novels, and missing scenes @T2678072b", async () => {
      await expect(
        assembleCodexContextForScene(otherUserId, { sceneId: sceneA1Id }),
      ).rejects.toMatchObject({ code: "FORBIDDEN", status: 403 });
      await expect(
        assembleCodexContextForScene(userId, { sceneId: sceneA1Id, novelId: novelBId }),
      ).rejects.toMatchObject({ code: "SCOPING_ERROR", status: 422 });
      await expect(
        assembleCodexContextForScene(userId, { sceneId: "missing-scene" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND", status: 404 });
    });
  });
});
