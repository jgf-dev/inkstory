import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AUTH_PAGE_ROBOTS, publicPageSeo } from "@/lib/seo/site";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NAME_GENERATOR_PATH } from "@/lib/tools/name-generator/params";
import { TROPE_GENERATOR_PATH } from "@/lib/tools/story-tropes/params";
import { getTurnstileSiteKey } from "@/lib/turnstile";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Log In to Your Writing Workspace | InkStory",
  description:
    "Log in to InkStory to return to your story projects, Codex entries, and scene drafts.",
  robots: AUTH_PAGE_ROBOTS,
  ...publicPageSeo("/login"),
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
} = {}) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  const resolvedParams = searchParams ? await searchParams : undefined;
  const initialError =
    resolvedParams?.error === "confirmation_failed"
      ? "We could not complete email verification automatically. Please log in if your email is confirmed, or sign up again."
      : null;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6">
      <h1 className="mb-2 text-3xl font-semibold">Welcome back</h1>
      <p className="text-ink-500 mb-8">Log in to continue writing.</p>

      <LoginForm siteKey={getTurnstileSiteKey()} initialError={initialError} />

      <p className="text-ink-500 mt-6 text-center text-sm">
        New here?{" "}
        <Link href="/signup" className="text-ink-700 font-medium underline">
          Create an account
        </Link>
      </p>

      <section
        aria-label="About your InkStory workspace"
        className="mt-8 border-t border-ink-200 pt-6 text-xs leading-relaxed text-ink-500"
      >
        <p>
          Pick up where you left off across your novel outlines, autosaving scene drafts, revision
          history, and AI-aware Story Codex. Your characters, locations, relation graphs, and
          scene-ordered progressions stay synced and private to your account.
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
