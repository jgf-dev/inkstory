/**
 * Google Tag Manager (GTM) browser tag builder.
 *
 * Keeps the public container ID configurable via environment bindings,
 * suppresses telemetry in development/test/E2E runs, and restricts client-side
 * loading to production hostnames so Cloudflare preview deployments do not
 * pollute production analytics.
 */

import { PRODUCTION_ANALYTICS_HOSTNAMES } from "@/lib/analytics/betterstack";

const GTM_CONTAINER_ID_PATTERN = /^GTM-[A-Z0-9]+$/;

export interface GoogleTagManagerConfig {
  containerId?: string;
  nodeEnv?: string;
  isE2e?: boolean;
}

/**
 * Validates and normalizes the GTM container ID, returning `null` when
 * analytics should not be injected (non-production, E2E, or missing/invalid ID).
 */
export function resolveGoogleTagManagerContainerId(config: GoogleTagManagerConfig): string | null {
  if (config.nodeEnv !== "production" || config.isE2e) {
    return null;
  }

  const containerId = config.containerId?.trim();
  if (!containerId || !GTM_CONTAINER_ID_PATTERN.test(containerId)) {
    return null;
  }

  return containerId;
}

/**
 * Builds the inline Google Tag Manager bootstrap script, or returns `null`
 * when GTM should not be injected.
 *
 * The generated script only initializes `dataLayer` and loads `gtm.js` on
 * production hostnames (`PRODUCTION_ANALYTICS_HOSTNAMES`).
 */
export function buildGoogleTagManagerInitScript(config: GoogleTagManagerConfig): string | null {
  const containerId = resolveGoogleTagManagerContainerId(config);
  if (!containerId) {
    return null;
  }

  const nonProdCheck = PRODUCTION_ANALYTICS_HOSTNAMES.map(
    (host) => `location.hostname!==${JSON.stringify(host)}`,
  ).join("&&");

  return [
    "(function(w,d,s,l,i){",
    `if(${nonProdCheck})return;`,
    "w[l]=w[l]||[];",
    "w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});",
    "var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';",
    "j.async=true;",
    "j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;",
    "if(f&&f.parentNode){f.parentNode.insertBefore(j,f);}else{(d.head||d.getElementsByTagName('head')[0]).appendChild(j);}",
    `})(window,document,'script','dataLayer',${JSON.stringify(containerId)});`,
  ].join("");
}

/**
 * Builds the GTM `<noscript>` iframe URL for `<body>`, or returns `null` when
 * GTM should not be injected.
 */
export function buildGoogleTagManagerNoScriptUrl(config: GoogleTagManagerConfig): string | null {
  const containerId = resolveGoogleTagManagerContainerId(config);
  if (!containerId) {
    return null;
  }

  return `https://www.googletagmanager.com/ns.html?id=${containerId}`;
}
