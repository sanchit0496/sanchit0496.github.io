"use client";

import { useEffect, useRef, useState } from "react";

export type Testimonial = { quote: string; who: string; context?: string };

const INTERVAL_MS = 6000;

/**
 * Testimonial slideshow. Advances on its own every few seconds, pauses while
 * the pointer or keyboard focus is on it, can be swiped on touch screens, and
 * stays still for visitors who ask for reduced motion. With a single
 * testimonial it renders as a plain quote.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const many = items.length > 1;
  // Where a touch began, so a sideways swipe can change the slide.
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (!many || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [many, paused, items.length]);

  const go = (step: number) =>
    setIndex((i) => (i + step + items.length) % items.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What people say after a session"
      className="mx-auto mt-12 max-w-[52rem] rounded-2xl bg-surface p-6 text-center sm:px-14 sm:py-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (!many || touchStart.current === null) return;
        const moved = e.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        // Left swipe shows the next one, right swipe the previous one.
        if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
      }}
    >
      <p className="text-sm font-semibold text-cobalt">
        What people say after a session
      </p>

      {/* All slides share one grid cell, so the box is as tall as the longest quote and never jumps. */}
      <div className="mt-4 grid" aria-live={paused ? "polite" : "off"}>
        {items.map((t, i) => (
          <figure
            key={t.who + i}
            aria-hidden={i !== index}
            className={`col-start-1 row-start-1 flex h-full flex-col justify-between transition-opacity duration-500 motion-reduce:transition-none ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <blockquote className="font-display text-lg font-medium leading-snug tracking-tight sm:text-[1.375rem]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mx-auto mt-5 w-full max-w-[20rem] border-t border-line pt-4">
              <span className="font-semibold">{t.who}</span>
              {t.context && <span className="text-muted">, {t.context}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      {many && (
        <div className="mt-6 flex flex-col items-center gap-4">
          <p className="order-last text-sm font-semibold text-muted sm:hidden">
            {index + 1} of {items.length}
          </p>
          <div className="order-last hidden sm:flex">
            {items.map((t, i) => (
              // The button is a 24px tap target; the dot inside it is the visible part.
              <button
                key={t.who + i}
                type="button"
                aria-label={`Show testimonial ${i + 1} of ${items.length}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="group flex cursor-pointer h-6 min-w-6 items-center justify-center px-1"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${
                    i === index
                      ? "w-7 bg-ink"
                      : "w-2.5 bg-line group-hover:bg-muted"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="cursor-pointer rounded-full border border-line px-4 py-1.5 text-sm font-semibold hover:border-ink"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="cursor-pointer rounded-full border border-line px-4 py-1.5 text-sm font-semibold hover:border-ink"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}