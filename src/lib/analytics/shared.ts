/**
 * Shared configuration, environment gating, and inline-script escaping helpers
 * for browser analytics providers.
 */

export const PRODUCTION_ANALYTICS_HOSTNAMES = ["syncodex.xyz", "www.syncodex.xyz"] as const;

export interface AnalyticsEnvironmentConfig {
  nodeEnv?: string;
  isE2e?: boolean;
}

/**
 * Returns true only for non-E2E production builds where browser analytics tags
 * are allowed to render.
 */
export function isBrowserAnalyticsEnabled(config: AnalyticsEnvironmentConfig): boolean {
  return config.nodeEnv === "production" && !config.isE2e;
}

/**
 * JSON-encodes a string for safe embedding inside an inline HTML `<script>`
 * block, preventing `</script>` / `<!--` breakouts and JS line-separator errors.
 */
export function serializeForInlineScript(value: string): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
