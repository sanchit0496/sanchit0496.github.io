"use client";

import { useEffect, useState } from "react";

const MIN_STARS = 10;

/**
 * Shows a repository's star count. Renders the fallback from profile.ts first,
 * then replaces it with the live number from the public GitHub API.
 */
export function RepoStars({
  user,
  repo,
  fallback,
}: {
  user: string;
  repo: string;
  fallback: number | null;
}) {
  const [stars, setStars] = useState<number | null>(fallback);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${user}/${repo}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {
        // Offline or rate limited: keep the fallback.
      });
    return () => controller.abort();
  }, [user, repo]);

  // Small counts say nothing useful, so only established repositories show one.
  if (stars === null || stars < MIN_STARS) return null;

  return (
    <span className="whitespace-nowrap text-[0.95rem] font-semibold text-muted">
      <span aria-hidden className="text-amber">★</span>{" "}
      {stars.toLocaleString("en-IN")}
      <span className="sr-only"> stars</span>
    </span>
  );
}
