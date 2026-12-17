import { describe, expect, it } from "vite-plus/test";
import { buildCodexEntryFieldUpdates, CodexError } from "../src/lib/codex/service";

describe("buildCodexEntryFieldUpdates (STO-1219) @Sac9f3919", () => {
  it("returns an empty object when nothing is provided @T0a4df4d6", () => {
    expect(buildCodexEntryFieldUpdates({})).toEqual({});
  });

  it("trims the name @Tec09bb86", () => {
    expect(buildCodexEntryFieldUpdates({ name: "  Aria  " })).toEqual({ name: "Aria" });
  });

  it("rejects a blank name @T22b145d7", () => {
    expect(() => buildCodexEntryFieldUpdates({ name: "   " })).toThrow(CodexError);
    expect(() => buildCodexEntryFieldUpdates({ name: "   " })).toThrow(
      "Entry name cannot be empty",
    );
  });

  it("copies every provided passthrough field, including falsy values @T36c0701d", () => {
    const updates = buildCodexEntryFieldUpdates({
      type: "LOCATION",
      description: "",
      notes: null,
      trackingMode: "NEVER",
      customFields: { eyes: "green" },
      color: "#ff0000",
      thumbnailUrl: null,
      position: 0,
    });

    expect(updates).toEqual({
      type: "LOCATION",
      description: "",
      notes: null,
      trackingMode: "NEVER",
      customFields: { eyes: "green" },
      color: "#ff0000",
      thumbnailUrl: null,
      position: 0,
    });
  });

  it("ignores scoping fields, which are resolved separately @Tdd4f46c2", () => {
    expect(
      buildCodexEntryFieldUpdates({ seriesScoped: true, novelId: "n1", seriesId: "s1" }),
    ).toEqual({});
  });
});
