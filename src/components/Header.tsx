"use client";

import { useEffect, useState } from "react";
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
  const active = useActiveSection();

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
                    aria-current={active === item.href.slice(1) ? "location" : undefined}
                    className="text-muted underline-offset-8 hover:text-ink hover:underline aria-[current]:text-ink aria-[current]:underline aria-[current]:decoration-cobalt aria-[current]:decoration-2"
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
            className="cursor-pointer rounded-full border border-line px-4 py-1.5 text-[0.95rem] font-semibold"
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
                  aria-current={active === item.href.slice(1) ? "location" : undefined}
                  className="block py-2.5 font-display text-lg font-semibold aria-[current]:text-cobalt"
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

/**
 * Returns the id of the section the visitor is currently reading, so the
 * header can highlight its link. A section counts as current while it crosses
 * a line a little above the middle of the screen. Every section on the page is
 * watched, including the ones with no link (the hero, Hackathons), so the
 * highlight clears there instead of sticking to the previous section.
 */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  // The footer is short and sits at the very end, so it never reaches the
  // reading line. It counts as current once most of it is on screen.
  const [footer, setFooter] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));

    const footerObserver = new IntersectionObserver(
      ([entry]) => setFooter(entry.isIntersecting ? entry.target.id : null),
      { threshold: 0.6 },
    );
    const footerEl = document.querySelector("footer[id]");
    if (footerEl) footerObserver.observe(footerEl);

    return () => {
      observer.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  const current = footer ?? active;

  // Underline the heading of the section being read, in the same blue as the
  // header link. The styles are set here directly, so no CSS file is involved.
  //
  // First, give every section heading an invisible underline, so that turning
  // it blue later can fade in and out.
  useEffect(() => {
    document
      .querySelectorAll<HTMLElement>("main section[id] h2, footer[id] h2")
      .forEach((heading) => {
        heading.style.textDecorationLine = "underline";
        heading.style.textDecorationColor = "transparent";
        heading.style.textDecorationThickness = "0.07em";
        heading.style.textUnderlineOffset = "0.14em";
        heading.style.transition = "text-decoration-color 20ms ease";
      });
  }, []);

  // Then colour the current one.
  useEffect(() => {
    const heading = current
      ? document.getElementById(current)?.querySelector<HTMLElement>("h2")
      : null;
    if (!heading) return;
    heading.style.textDecorationColor = "var(--cobalt)";
    return () => {
      heading.style.textDecorationColor = "transparent";
    };
  }, [current]);

  return current;
}