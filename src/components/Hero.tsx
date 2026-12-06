import type { CSSProperties } from "react";
import { CountUp } from "@/components/CountUp";
import { facts, links, profile } from "@/data/profile";

/** Position in the load-in sequence. Each step starts a little after the last. */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  const words = profile.headline.split(" ");
  // The headline's words take steps 2 onwards; everything after waits for them.
  const after = 2 + Math.ceil(words.length / 3);

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pb-14 pt-14 md:px-8 md:pb-20 md:pt-20"
    >
      <p
        className="rise font-display text-4xl font-semibold text-cobalt"
        style={step(0)}
      >
        Hi, I&rsquo;m {profile.name}
      </p>
      {/* <p className="rise mt-1 text-muted" style={step(1)}>
        {profile.positioning}
      </p> */}

      <h1
        aria-label={profile.headline}
        className="mt-6 max-w-[11.3em] font-display text-[clamp(2.6rem,7.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em]"
      >
        {words.map((word, i) => (
          <span key={i} aria-hidden>
            <span className="rise-word" style={step(2 + i / 3)}>
              {word}
            </span>{" "}
          </span>
        ))}
      </h1>

      <p
        className="rise mt-7 max-w-[44rem] text-[1.1875rem] leading-[1.6] text-muted"
        style={step(after + 1)}
      >
        {profile.intro}
      </p>

      <div
        className="rise mt-8 flex flex-wrap items-center gap-3"
        style={step(after + 2)}
      >
        <a
          href="#projects"
          className="rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-cobalt"
        >
          Browse my work
        </a>
        <a
          href="#writing"
          className="rounded-full border border-ink px-6 py-3 font-semibold hover:border-cobalt hover:text-cobalt"
        >
          Read my writing
        </a>
        <a
          href={links.topmate}
          className="rounded-full border border-ink px-6 py-3 font-semibold hover:border-cobalt hover:text-cobalt"
        >
          Book a session
        </a>
      </div>

      <dl
        className="rise mt-14 grid grid-cols-3 gap-x-4 gap-y-8 border-t border-line pt-8 sm:gap-x-6 lg:grid-cols-5"
        style={step(after + 3)}
      >
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-sm leading-snug text-muted sm:text-base">
              <a
                href={fact.href}
                className="hover:underline hover:underline-offset-4"
              >
                {fact.label}
              </a>
            </dt>
            <dd className="font-display text-[clamp(1.25rem,6.2vw,3.25rem)] font-bold leading-none tracking-tight lg:text-[clamp(2.25rem,4.2vw,3.25rem)]">
              <CountUp figure={fact.figure} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}