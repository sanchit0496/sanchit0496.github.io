import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Page not found – ${profile.name}`,
  robots: { index: false },
};

/** Shown for any address that doesn't exist. GitHub Pages serves it as 404.html. */
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 py-16 md:px-8">
      <p className="font-display text-2xl font-semibold text-cobalt">
        {profile.name}
      </p>
      <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.6rem,7.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-6 max-w-[36rem] text-[1.1875rem] leading-[1.6] text-muted">
        The link may be old or mistyped. Everything on this site lives on one
        page, so the home page is the place to go.
      </p>
      <p className="mt-8">
        <Link
          href="/"
          className="inline-block rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-cobalt"
        >
          Go to the home page
        </Link>
      </p>
    </main>
  );
}