import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AUTH_PAGE_ROBOTS, publicPageSeo } from "@/lib/seo/site";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NAME_GENERATOR_PATH } from "@/lib/tools/name-generator/params";
import { TROPE_GENERATOR_PATH } from "@/lib/tools/story-tropes/params";
import { getTurnstileSiteKey } from "@/lib/turnstile";
import { SignupForm } from "./SignupForm";

export const metadata: Metadata = {
  title: "Create Your Writing Workspace Account | InkStory",
  description:
    "Create an InkStory account to start planning your novel and organizing characters, locations, and lore in your story Codex.",
  robots: AUTH_PAGE_ROBOTS,
  ...publicPageSeo("/signup"),
};

export default async function SignupPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <h1 className="mb-2 text-3xl font-semibold">Create your account</h1>
      <p className="text-ink-500 mb-8">Start writing with an AI-aware Codex.</p>

      <SignupForm siteKey={getTurnstileSiteKey()} />

      <p className="text-ink-500 mt-6 text-center text-sm">
        Already have one?{" "}
        <Link href="/login" className="text-ink-700 font-medium underline">
          Log in
        </Link>
      </p>

      <section
        aria-label="Included in your free InkStory account"
        className="mt-8 border-t border-ink-200 pt-6 text-xs leading-relaxed text-ink-500"
      >
        <p>
          Start free with 1 novel, up to 30 Story Codex entries, automatic mention detection,
          relation graph expansion, and a distraction-free scene editor with token-budgeted AI
          context assembly. Your manuscripts remain private and are never used to train models.
        </p>
        <nav aria-label="Explore public pages" className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/" className="text-ink-700 underline hover:text-ink-900">
            Back to home
          </Link>
          <Link href={NAME_GENERATOR_PATH} className="text-ink-700 underline hover:text-ink-900">
            Character Name Generator
          </Link>
          <Link href={TROPE_GENERATOR_PATH} className="text-ink-700 underline hover:text-ink-900">
            Story Trope Generator
          </Link>
        </nav>
      </section>
    </main>
  );
}
