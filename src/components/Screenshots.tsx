"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  /** Set for a dark screenshot (a terminal, an editor), so its frame is dark too. */
  dark?: boolean;
};

const INTERVAL_MS = 5000;

/**
 * A small slideshow of product screenshots. It advances on its own, pauses
 * while the pointer or keyboard focus is on it, can be swiped on touch
 * screens, and stays still for visitors who ask for reduced motion.
 *
 * Every slide sits in the same fixed-shape frame, so screenshots of
 * different sizes never make the card jump. Clicking a screenshot opens the
 * full-size image in a new tab, because terminal output is too small to read
 * at this size.
 */
export function Screenshots({ items, label }: { items: Screenshot[]; label: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const go = (step: number) =>
    setIndex((i) => (i + step + items.length) % items.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="flex h-full flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const moved = e.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
      }}
    >
      {/* Each slide brings its own backdrop: white for light pages, near-black for terminals. */}
      <div className="relative aspect-[16/10] w-full grow bg-white">
        {items.map((shot, i) => (
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            aria-hidden={i !== index}
            className={`object-contain p-4 transition-opacity duration-500 motion-reduce:transition-none sm:p-5 ${
              shot.dark ? "bg-[#181a1c]" : "bg-white"
            } ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <a
          href={items[index].src}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open screenshot ${index + 1} of ${items.length} at full size`}
          title="Open at full size"
          className="absolute inset-0 cursor-zoom-in"
        />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line bg-surface px-5 py-3">
        {/* One line only, so a long caption never changes the card's height. */}
        <p
          className="min-w-0 truncate text-sm text-muted"
          aria-live={paused ? "polite" : "off"}
        >
          <span className="font-semibold text-ink">
            {index + 1} of {items.length}
          </span>
          <span className="hidden sm:inline">. {items[index].caption}</span>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            className="cursor-pointer rounded-full border border-line px-3.5 py-1 text-sm font-semibold hover:border-ink"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="cursor-pointer rounded-full border border-line px-3.5 py-1 text-sm font-semibold hover:border-ink"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}