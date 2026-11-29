"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1400;

/**
 * Counts a figure such as "1,300+", "1M+" or "4.9/5" up from zero the first
 * time it scrolls into view. Only the leading number moves; whatever follows
 * it ("+", "/5") stays put.
 *
 * A figure written with K or M ("1M+") counts through the real range, shown
 * compactly so it never outgrows its column: 0, 250K, 780K, 999K, then 1M+.
 *
 * Visitors who ask for reduced motion, and anyone without JavaScript, simply
 * see the final figure.
 */

const UNITS: Record<string, number> = { K: 1_000, M: 1_000_000 };

/** 640 -> "640", 250_000 -> "250K", 1_200_000 -> "1.2M" */
function compact(n: number) {
  if (n >= 1_000_000) return `${Math.floor(n / 100_000) / 10}M`;
  if (n >= 1_000) return `${Math.floor(n / 1_000)}K`;
  return String(Math.floor(n));
}

export function CountUp({ figure }: { figure: string }) {
  const match = figure.match(/^([\d.,]+)([KM]?)(.*)$/);
  const unit = match ? match[2] : "";
  const target = match
    ? Number(match[1].replace(/,/g, "")) * (UNITS[unit] ?? 1)
    : NaN;
  const suffix = match ? match[3] : "";
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;

  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION_MS, 1);
          const eased = 1 - Math.pow(1 - t, 4); // fast start, gentle landing
          setValue(target * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setValue(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  if (Number.isNaN(target)) return <span>{figure}</span>;

  const done = value === null || value >= target;
  let shown: string;
  if (done) {
    shown = figure; // land on exactly what was written
  } else if (unit) {
    shown = compact(value) + suffix;
  } else {
    shown =
      value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }) + suffix;
  }

  return (
    <span ref={ref} className="tabular-nums">
      {/* Sighted visitors see the count; screen readers get the final figure once. */}
      <span aria-hidden>{shown}</span>
      <span className="sr-only">{figure}</span>
    </span>
  );
}