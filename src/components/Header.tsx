"use client";

import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
  { href: "#mentorship", label: "Mentorship" },
  { href: "#book", label: "Book" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

// Put the PDF in public/ with this name.
const CV_PATH = "/Sanchit_CV.pdf";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-ink focus:px-3 focus:py-1 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 md:px-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {profile.name}
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          <nav aria-label="Sections">
            <ul className="flex gap-6 text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted hover:text-ink hover:underline hover:underline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <a
            href={CV_PATH}
            download
            className="rounded-full bg-ink px-4 py-1.5 text-[0.95rem] font-semibold text-paper hover:bg-cobalt"
          >
            Download CV
          </a>
        </div>

        <div className="-mr-2 flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-full border border-line px-4 py-1.5 text-[0.95rem] font-semibold"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="border-t border-line lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-2 md:px-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-2.5 font-display text-lg font-semibold"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href={CV_PATH}
                download
                className="inline-block rounded-full bg-ink px-5 py-2 font-semibold text-paper"
                onClick={() => setOpen(false)}
              >
                Download CV
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}