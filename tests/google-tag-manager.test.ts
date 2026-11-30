import vm from "node:vm";
import { describe, expect, it } from "vite-plus/test";
import { PRODUCTION_ANALYTICS_HOSTNAMES } from "../src/lib/analytics/betterstack";
import {
  buildGoogleTagManagerInitScript,
  buildGoogleTagManagerNoScriptUrl,
  resolveGoogleTagManagerContainerId,
} from "../src/lib/analytics/google-tag-manager";

describe("Google Tag Manager analytics helpers", () => {
  it("returns null outside production builds", () => {
    for (const nodeEnv of ["development", "test", undefined]) {
      expect(
        resolveGoogleTagManagerContainerId({ containerId: "GTM-5GXSJ933", nodeEnv }),
      ).toBeNull();
      expect(buildGoogleTagManagerInitScript({ containerId: "GTM-5GXSJ933", nodeEnv })).toBeNull();
      expect(buildGoogleTagManagerNoScriptUrl({ containerId: "GTM-5GXSJ933", nodeEnv })).toBeNull();
    }
  });

  it("returns null in E2E mode even when NODE_ENV is production", () => {
    const config = { containerId: "GTM-5GXSJ933", nodeEnv: "production", isE2e: true };
    expect(resolveGoogleTagManagerContainerId(config)).toBeNull();
    expect(buildGoogleTagManagerInitScript(config)).toBeNull();
    expect(buildGoogleTagManagerNoScriptUrl(config)).toBeNull();
  });

  it("returns null when containerId is missing, blank, or invalid", () => {
    const invalidIds = [
      undefined,
      "",
      "   ",
      "G-5GXSJ933",
      "gtm-5gxsj933",
      "GTM-",
      "GTM-5GXSJ933'</script><script>alert(1)</script>",
      "GTM-5GXS J933",
    ];

    for (const containerId of invalidIds) {
      expect(buildGoogleTagManagerInitScript({ containerId, nodeEnv: "production" })).toBeNull();
      expect(buildGoogleTagManagerNoScriptUrl({ containerId, nodeEnv: "production" })).toBeNull();
    }
  });

  it("builds a valid async GTM bootstrap script and noscript URL for production", () => {
    const script = buildGoogleTagManagerInitScript({
      containerId: "  GTM-5GXSJ933  ",
      nodeEnv: "production",
    });
    const noScriptUrl = buildGoogleTagManagerNoScriptUrl({
      containerId: "  GTM-5GXSJ933  ",
      nodeEnv: "production",
    });

    expect(script).not.toBeNull();
    expect(script).toContain("https://www.googletagmanager.com/gtm.js?id=");
    expect(script).toContain('"GTM-5GXSJ933"');
    for (const host of PRODUCTION_ANALYTICS_HOSTNAMES) {
      expect(script).toContain(JSON.stringify(host));
    }
    expect(noScriptUrl).toBe("https://www.googletagmanager.com/ns.html?id=GTM-5GXSJ933");

    const runOnHost = (hostname: string) => {
      const inserted: Array<{ src: string; async: boolean }> = [];
      const win: Record<string, unknown> = {};
      const existingScript = {
        parentNode: {
          insertBefore: (node: { src: string; async: boolean }) => {
            inserted.push(node);
          },
        },
      };
      const doc = {
        getElementsByTagName: (tag: string) => (tag === "script" ? [existingScript] : []),
        createElement: () => ({ src: "", async: false }),
      };

      vm.runInNewContext(script!, { window: win, document: doc, location: { hostname } });
      const dataLayer = win.dataLayer as Array<Record<string, unknown>> | undefined;

      return { dataLayer, inserted };
    };

    // Production hostnames push gtm.start + event: "gtm.js" and inject gtm.js async
    for (const host of PRODUCTION_ANALYTICS_HOSTNAMES) {
      const { dataLayer, inserted } = runOnHost(host);
      expect(dataLayer).toHaveLength(1);
      expect(dataLayer?.[0]?.event).toBe("gtm.js");
      expect(typeof dataLayer?.[0]?.["gtm.start"]).toBe("number");
      expect(inserted).toHaveLength(1);
      expect(inserted[0]?.async).toBe(true);
      expect(inserted[0]?.src).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-5GXSJ933");
    }

    // Preview and local hostnames are no-ops
    for (const host of [
      "preview.pre.syncodex.xyz",
      "inkstory.jgeof.workers.dev",
      "localhost",
      "127.0.0.1",
    ]) {
      const { dataLayer, inserted } = runOnHost(host);
      expect(dataLayer).toBeUndefined();
      expect(inserted).toHaveLength(0);
    }
  });
});
