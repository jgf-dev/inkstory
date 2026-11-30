import { buildBetterStackInitScript } from "@/lib/analytics/betterstack";
import {
  buildGoogleTagManagerInitScript,
  buildGoogleTagManagerNoScriptUrl,
} from "@/lib/analytics/google-tag-manager";
import { SITE_URL } from "@/lib/seo/site";
import { PREFERENCES_BOOTSTRAP_SCRIPT } from "@/lib/ui/preferences";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "InkStory",
  description: "A novel-writing and world-building platform with an AI-aware Codex.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const isE2e = process.env.NEXT_PUBLIC_E2E === "true";

  const betterStackScript = buildBetterStackInitScript({
    token: process.env.NEXT_PUBLIC_BETTERSTACK_TOKEN,
    environment: process.env.NEXT_PUBLIC_BETTERSTACK_ENV,
    nodeEnv: process.env.NODE_ENV,
    isE2e,
  });

  const gtmConfig = {
    containerId: process.env.NEXT_PUBLIC_GTM_ID,
    nodeEnv: process.env.NODE_ENV,
    isE2e,
  };
  const gtmScript = buildGoogleTagManagerInitScript(gtmConfig);
  const gtmNoScriptUrl = buildGoogleTagManagerNoScriptUrl(gtmConfig);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies stored theme/prose-font before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_BOOTSTRAP_SCRIPT }} />
        {/* Better Stack analytics; loads its SDK async in deployed builds only. */}
        {betterStackScript ? (
          <script id="betterstack-init" dangerouslySetInnerHTML={{ __html: betterStackScript }} />
        ) : null}
        {/* Google Tag Manager; loads async on production hostnames only. */}
        {gtmScript ? (
          <script id="gtm-init" dangerouslySetInnerHTML={{ __html: gtmScript }} />
        ) : null}
      </head>
      <body className="min-h-screen antialiased">
        {gtmNoScriptUrl ? (
          <noscript>
            <iframe
              src={gtmNoScriptUrl}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        {children}
      </body>
    </html>
  );
}
