import type { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";

const mockGetUser = vi.fn();
const mockCreateServerClient = vi.fn();

vi.mock("@supabase/ssr", () => ({
  createServerClient: (...args: any[]) => mockCreateServerClient(...args),
}));

describe("Supabase Middleware & Proxy", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "test-anon-key";
  });

  describe("updateSession", () => {
    it("creates server client, touches session with getUser, and handles cookies @Tcdaa3fcb", async () => {
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
      mockCreateServerClient.mockImplementation((url, key, options) => ({
        auth: { getUser: mockGetUser },
        options,
      }));

      const requestCookieStore = new Map<string, string>([["auth-cookie", "initial-val"]]);

      const mockSet = vi.fn().mockImplementation((name, value) => {
        requestCookieStore.set(name, value);
      });
      const mockGetAll = vi
        .fn()
        .mockImplementation(() =>
          Array.from(requestCookieStore.entries()).map(([name, value]) => ({ name, value })),
        );

      const mockRequest = {
        cookies: {
          getAll: mockGetAll,
          set: mockSet,
        },
        headers: new Headers(),
        nextUrl: new URL("http://localhost:3000/dashboard"),
      } as unknown as NextRequest;

      const { updateSession } = await import("../src/lib/supabase/middleware");
      const response = await updateSession(mockRequest);

      expect(mockCreateServerClient).toHaveBeenCalledWith(
        "https://example.supabase.co",
        "test-anon-key",
        expect.any(Object),
      );
      expect(mockGetUser).toHaveBeenCalled();
      expect(response).toBeDefined();

      // Test cookie adapter callbacks
      const options = mockCreateServerClient.mock.calls[0][2];
      const cookiesRetrieved = options.cookies.getAll();
      expect(cookiesRetrieved).toEqual([{ name: "auth-cookie", value: "initial-val" }]);

      options.cookies.setAll([
        { name: "refreshed-token", value: "new-token", options: { path: "/" } },
      ]);
      expect(mockSet).toHaveBeenCalledWith("refreshed-token", "new-token");
    });

    it("redirects bare domain /?code=... to /auth/callback?code=...&next=/dashboard @T5b205a84", async () => {
      const mockRequest = {
        cookies: {
          getAll: vi.fn().mockReturnValue([]),
          set: vi.fn(),
        },
        headers: new Headers(),
        nextUrl: new URL("https://syncodex.xyz/?code=d3036e10-f48e-4c55-937b-dfbef4c049bd"),
      } as unknown as NextRequest;

      const { updateSession } = await import("../src/lib/supabase/middleware");
      const response = await updateSession(mockRequest);

      expect(response.status).toBe(307);
      expect(response.headers.get("location")).toBe(
        "https://syncodex.xyz/auth/callback?code=d3036e10-f48e-4c55-937b-dfbef4c049bd&next=%2Fdashboard",
      );
      expect(mockGetUser).not.toHaveBeenCalled();
    });

    it("redirects /dashboard?token_hash=...&type=signup to /auth/callback preserving params @T27f82ab8", async () => {
      const mockRequest = {
        cookies: {
          getAll: vi.fn().mockReturnValue([]),
          set: vi.fn(),
        },
        headers: new Headers(),
        nextUrl: new URL(
          "https://syncodex.xyz/dashboard?token_hash=pkce_hash&type=signup&next=%2Fdashboard%2Fcodex",
        ),
      } as unknown as NextRequest;

      const { updateSession } = await import("../src/lib/supabase/middleware");
      const response = await updateSession(mockRequest);

      expect(response.status).toBe(307);
      expect(response.headers.get("location")).toBe(
        "https://syncodex.xyz/auth/callback?token_hash=pkce_hash&type=signup&next=%2Fdashboard%2Fcodex",
      );
      expect(mockGetUser).not.toHaveBeenCalled();
    });

    it("does not redirect /auth/callback requests to avoid redirect loops @T9c210f5c", async () => {
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
      mockCreateServerClient.mockImplementation(() => ({
        auth: { getUser: mockGetUser },
      }));

      const mockRequest = {
        cookies: {
          getAll: vi.fn().mockReturnValue([]),
          set: vi.fn(),
        },
        headers: new Headers(),
        nextUrl: new URL("https://syncodex.xyz/auth/callback?code=abc"),
      } as unknown as NextRequest;

      const { updateSession } = await import("../src/lib/supabase/middleware");
      const response = await updateSession(mockRequest);

      expect(response.status).toBe(200);
      expect(mockGetUser).toHaveBeenCalled();
    });
    it.each([
      "/waitlist",
      "/waitlist?source=x",
      "/api/waitlist",
      "/tools/character-name-generator",
      "/tools/character-name-generator?seed=abc&genre=sci-fi",
      "/tools/story-trope-generator",
      "/tools/adult-writing-prompt-generator?seed=abc&heat=sweet",
    ])(
      "lets anonymous visitors through to the public %s route without redirecting",
      async (path) => {
        mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
        mockCreateServerClient.mockImplementation(() => ({
          auth: { getUser: mockGetUser },
        }));

        const mockRequest = {
          cookies: {
            getAll: vi.fn().mockReturnValue([]),
            set: vi.fn(),
          },
          headers: new Headers(),
          nextUrl: new URL(`https://syncodex.xyz${path}`),
        } as unknown as NextRequest;

        const { updateSession } = await import("../src/lib/supabase/middleware");
        const response = await updateSession(mockRequest);

        expect(response.status).toBe(200);
        expect(response.headers.get("location")).toBeNull();
      },
    );
  });

  describe("proxy", () => {
    it("delegates request to updateSession and exports static file exclusion matcher @T086ebe90", async () => {
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
      mockCreateServerClient.mockImplementation((url, key, options) => ({
        auth: { getUser: mockGetUser },
        options,
      }));

      const mockRequest = {
        cookies: {
          getAll: vi.fn().mockReturnValue([]),
          set: vi.fn(),
        },
        headers: new Headers(),
        nextUrl: new URL("http://localhost:3000/"),
      } as unknown as NextRequest;

      const { proxy, config } = await import("../src/proxy");
      const response = await proxy(mockRequest);

      expect(response).toBeDefined();
      expect(mockGetUser).toHaveBeenCalled();

      // Verify matcher regex correctly filters static assets
      expect(config.matcher).toBeDefined();
      const pattern = new RegExp(`^${config.matcher[0]}$`);
      expect(pattern.test("/dashboard")).toBe(true);
      expect(pattern.test("/login")).toBe(true);
      expect(pattern.test("/api/health")).toBe(true);
      expect(pattern.test("/_next/static/chunk.js")).toBe(false);
      expect(pattern.test("/favicon.ico")).toBe(false);
      expect(pattern.test("/robots.txt")).toBe(false);
      expect(pattern.test("/sitemap.xml")).toBe(false);
      expect(pattern.test("/hero.png")).toBe(false);
      expect(pattern.test("/logo.svg")).toBe(false);
    });
  });

  describe("updateSession E2E auth bypass", () => {
    const originalNodeEnv = process.env.NODE_ENV;

    afterEach(() => {
      delete process.env.NEXT_PUBLIC_E2E;
      (process.env as any).NODE_ENV = originalNodeEnv;
      vi.resetModules();
    });

    it("does not skip session refresh in production even if NEXT_PUBLIC_E2E is true and e2e-user cookie exists @T4e9f4848", async () => {
      process.env.NEXT_PUBLIC_E2E = "true";
      (process.env as any).NODE_ENV = "production";
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
      mockCreateServerClient.mockImplementation(() => ({
        auth: { getUser: mockGetUser },
      }));

      const mockRequest = {
        cookies: {
          get: vi.fn().mockReturnValue({ name: "e2e-user", value: "seed" }),
          getAll: vi.fn().mockReturnValue([]),
          set: vi.fn(),
        },
        headers: new Headers(),
        nextUrl: new URL("http://localhost:3000/dashboard"),
      } as unknown as NextRequest;

      vi.resetModules();
      const { updateSession } = await import("../src/lib/supabase/middleware");
      await updateSession(mockRequest);

      expect(mockCreateServerClient).toHaveBeenCalled();
      expect(mockGetUser).toHaveBeenCalled();
    });

    it("skips Supabase session refresh when NEXT_PUBLIC_E2E is true and e2e-user cookie exists @T32a98c28", async () => {
      process.env.NEXT_PUBLIC_E2E = "true";

      const mockRequest = {
        cookies: {
          get: vi.fn().mockReturnValue({ name: "e2e-user", value: "seed" }),
          getAll: vi.fn().mockReturnValue([]),
          set: vi.fn(),
        },
        headers: new Headers(),
        nextUrl: new URL("http://localhost:3000/dashboard"),
      } as unknown as NextRequest;

      vi.resetModules();
      const { updateSession } = await import("../src/lib/supabase/middleware");
      const response = await updateSession(mockRequest);

      expect(response).toBeDefined();
      expect(mockCreateServerClient).not.toHaveBeenCalled();
      expect(mockGetUser).not.toHaveBeenCalled();
    });

    it("still refreshes session when NEXT_PUBLIC_E2E is true but e2e-user cookie is absent @Te454e8c9", async () => {
      process.env.NEXT_PUBLIC_E2E = "true";
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
      mockCreateServerClient.mockImplementation(() => ({
        auth: { getUser: mockGetUser },
      }));

      const mockRequest = {
        cookies: {
          get: vi.fn().mockReturnValue(undefined),
          getAll: vi.fn().mockReturnValue([]),
          set: vi.fn(),
        },
        headers: new Headers(),
        nextUrl: new URL("http://localhost:3000/dashboard"),
      } as unknown as NextRequest;

      vi.resetModules();
      const { updateSession } = await import("../src/lib/supabase/middleware");
      await updateSession(mockRequest);
      expect(mockCreateServerClient).toHaveBeenCalled();
      expect(mockGetUser).toHaveBeenCalled();
    });
  });
});
