"use client";

import { FiMoon, FiSun } from "react-icons/fi";

/**
 * Switches between the light and dark themes and remembers the choice.
 *
 * The current theme lives on <html data-theme="…">. A small script in
 * layout.tsx sets it before the page paints (saved choice first, otherwise
 * the device setting), so there is no flash of the wrong theme. Which icon
 * shows is decided by CSS from that attribute, so this button needs no state.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
    console.log('called')
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing can block storage; the switch still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:border-ink ${className}`}
    >
      {/* In light mode offer the moon; in dark mode offer the sun. */}
      <FiMoon aria-hidden className="h-[1.05rem] w-[1.05rem] dark:hidden" />
      <FiSun aria-hidden className="hidden h-[1.05rem] w-[1.05rem] dark:block" />
    </button>
  );
}