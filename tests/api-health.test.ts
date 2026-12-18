import { describe, expect, it } from "vite-plus/test";
import { GET, dynamic } from "../src/app/api/health/route";

describe("GET /api/health @Sa5fb6eaf", () => {
  it("exports dynamic configuration as force-dynamic @T2a2f90a1", () => {
    expect(dynamic).toBe("force-dynamic");
  });

  it("returns a 200 Response with expected JSON payload @T0e6e93f1", async () => {
    const response = GET();

    expect(response).toBeInstanceOf(Response);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");

    const data = await response.json<any>();
    expect(data.status).toBe("ok");
    expect(data.service).toBe("inkstory");
    expect(typeof data.version).toBe("string");
    expect(typeof data.time).toBe("string");

    const parsedDate = new Date(data.time);
    expect(Number.isNaN(parsedDate.getTime())).toBe(false);
  });

  it("falls back to 0.1.0 if npm_package_version is unset @Tc3248490", async () => {
    const originalVersion = process.env.npm_package_version;
    delete process.env.npm_package_version;

    try {
      const response = GET();
      const data = await response.json<any>();
      expect(data.version).toBe("0.1.0");
    } finally {
      if (originalVersion !== undefined) {
        process.env.npm_package_version = originalVersion;
      }
    }
  });
});
