import { describe, expect, it, vi } from "vite-plus/test";
import { isTestRuntime, loadAppDatabaseEnv } from "../src/lib/database-env";

describe("isTestRuntime @S3ef7ab17", () => {
  it("is true when Vitest or the test:db flag is set @Tb9776e56", () => {
    expect(isTestRuntime({ VITEST: "true" })).toBe(true);
    expect(isTestRuntime({ VITEST: "1" })).toBe(true);
    expect(isTestRuntime({ INKSTORY_TEST_ENV: "1" })).toBe(true);
  });

  it("is false for dev and production environments @T92999010", () => {
    expect(isTestRuntime({})).toBe(false);
    expect(isTestRuntime({ NODE_ENV: "development" })).toBe(false);
    expect(isTestRuntime({ NODE_ENV: "production" })).toBe(false);
    expect(isTestRuntime({ VITEST: "false" })).toBe(false);
  });
});

describe("loadAppDatabaseEnv @S18a4341a", () => {
  it("does not load .env.local or .env in the test runtime @T4c482fb9", () => {
    const loadDotenv = vi.fn();
    loadAppDatabaseEnv({ VITEST: "true" }, loadDotenv);
    loadAppDatabaseEnv({ INKSTORY_TEST_ENV: "1" }, loadDotenv);
    expect(loadDotenv).not.toHaveBeenCalled();
  });

  it("loads .env.local then .env without overriding existing process env in dev @T7af878aa", () => {
    const loadDotenv = vi.fn();
    loadAppDatabaseEnv({ NODE_ENV: "development" }, loadDotenv);
    expect(loadDotenv).toHaveBeenCalledTimes(2);
    expect(loadDotenv).toHaveBeenNthCalledWith(1, { path: ".env.local", override: false });
    expect(loadDotenv).toHaveBeenNthCalledWith(2, { path: ".env", override: false });
  });
});
