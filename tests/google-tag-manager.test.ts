import vm from "node:vm";
import { describe, expect, it } from "vite-plus/test";
import { buildGoogleTagManagerInitScript } from "../src/lib/analytics/google-tag-manager";
import { PRODUCTION_ANALYTICS_HOSTNAMES } from "../src/lib/analytics/shared";

const GTM_ID = "GTM-5GXSJ933";
const GTM_SCRIPT_URL = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

interface ScriptNode {
  src: string;
  async: boolean;
}

function createProdGtmScript(containerId: string = GTM_ID): string {
  const script = buildGoogleTagManagerInitScript({ containerId, nodeEnv: "production" });
  expect(script).not.toBeNull();
  if (!script) {
    throw new Error("Expected GTM bootstrap script");
  }
  return script;
}

function runGtmScript(
  script: string,
  options: {
    hostname: string;
    mountTarget?: "existing-script" | "document-head" | "head-tag";
    initialDataLayer?: Array<Record<string, unknown>>;
  },
) {
  const mountTarget = options.mountTarget ?? "existing-script";
  const injected: ScriptNode[] = [];
  const recordInjected = (node: ScriptNode) => {
    injected.push(node);
  };

  const doc: Record<string, unknown> = {
    createElement: (): ScriptNode => ({ src: "", async: false }),
    getElementsByTagName: (tag: string) => {
      if (tag === "script" && mountTarget === "existing-script") {
        return [{ parentNode: { insertBefore: recordInjected } }];
      }
      if (tag === "head" && mountTarget === "head-tag") {
        return [{ appendChild: recordInjected }];
      }
      return [];
    },
  };
  if (mountTarget === "document-head") {
    doc.head = { appendChild: recordInjected };
  }

  const win: Record<string, unknown> = {};
  if (options.initialDataLayer) {
    win.dataLayer = [...options.initialDataLayer];
  }

  vm.runInNewContext(script, {
    window: win,
    document: doc,
    location: { hostname: options.hostname },
  });

  return {
    dataLayer: win.dataLayer as Array<Record<string, unknown>> | undefined,
    injected,
  };
}

describe("Google Tag Manager analytics helpers", () => {
  it("returns null outside production builds", () => {
    for (const nodeEnv of ["development", "test", undefined]) {
      expect(buildGoogleTagManagerInitScript({ containerId: GTM_ID, nodeEnv })).toBeNull();
    }
  });

  it("returns null in E2E mode even when NODE_ENV is production", () => {
    expect(
      buildGoogleTagManagerInitScript({
        containerId: GTM_ID,
        nodeEnv: "production",
        isE2e: true,
      }),
    ).toBeNull();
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
    }
  });

  it("builds a valid async GTM bootstrap script for production", () => {
    const script = createProdGtmScript(`  ${GTM_ID}  `);
    expect(script).toContain("https://www.googletagmanager.com/gtm.js?id=");
    expect(script).toContain(JSON.stringify(GTM_ID));
    expect(
      PRODUCTION_ANALYTICS_HOSTNAMES.every((host) => script.includes(JSON.stringify(host))),
    ).toBe(true);

    // Production hostnames push gtm.start + event: "gtm.js" and inject gtm.js async
    for (const hostname of PRODUCTION_ANALYTICS_HOSTNAMES) {
      const { dataLayer, injected } = runGtmScript(script, { hostname });
      expect(dataLayer).toHaveLength(1);
      expect(dataLayer?.[0]?.event).toBe("gtm.js");
      expect(typeof dataLayer?.[0]?.["gtm.start"]).toBe("number");
      expect(injected).toEqual([{ async: true, src: GTM_SCRIPT_URL }]);
    }

    // Preview and local hostnames are no-ops
    for (const hostname of [
      "preview.pre.syncodex.xyz",
      "inkstory.jgeof.workers.dev",
      "localhost",
      "127.0.0.1",
    ]) {
      const { dataLayer, injected } = runGtmScript(script, { hostname });
      expect(dataLayer).toBeUndefined();
      expect(injected).toHaveLength(0);
    }
  });

  it("falls back to document.head or head tag when no existing script element is present", () => {
    const script = createProdGtmScript();
    for (const mountTarget of ["document-head", "head-tag"] as const) {
      const { injected } = runGtmScript(script, { hostname: "syncodex.xyz", mountTarget });
      expect(injected).toEqual([{ async: true, src: GTM_SCRIPT_URL }]);
    }
  });

  it("preserves pre-existing window.dataLayer entries on production hostnames", () => {
    const { dataLayer, injected } = runGtmScript(createProdGtmScript(), {
      hostname: "syncodex.xyz",
      initialDataLayer: [{ event: "preexisting" }],
    });

    expect(dataLayer).toHaveLength(2);
    expect(dataLayer?.[0]).toEqual({ event: "preexisting" });
    expect(dataLayer?.[1]?.event).toBe("gtm.js");
    expect(typeof dataLayer?.[1]?.["gtm.start"]).toBe("number");
    expect(injected).toHaveLength(1);
  });
});
