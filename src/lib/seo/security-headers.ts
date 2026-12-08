/**
 * Shared HTTP security header configuration applied by `vinext` across all routes.
 *
 * Kept free of `@/` path aliases so `vite.config.ts` can import it directly at
 * config-load time as well as application code and tests.
 */

export const HSTS_HEADER_NAME = "Strict-Transport-Security";
export const HSTS_HEADER_VALUE = "max-age=31536000; includeSubDomains";

export interface SecurityHeaderEntry {
  key: string;
  value: string;
}

export interface SecurityHeaderRule {
  source: string;
  headers: SecurityHeaderEntry[];
}

export const SECURITY_HEADER_RULES: SecurityHeaderRule[] = [
  {
    source: "/:path*",
    headers: [
      {
        key: HSTS_HEADER_NAME,
        value: HSTS_HEADER_VALUE,
      },
    ],
  },
];
