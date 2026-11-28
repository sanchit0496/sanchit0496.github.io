import { facts, profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pb-14 pt-14 md:px-8 md:pb-20 md:pt-20"
    >
      <p className="font-display text-4xl font-semibold text-cobalt">
        Hi, I&rsquo;m {profile.name}
      </p>
      <p className="mt-1 text-muted">{profile.positioning}</p>
      <h1 className="mt-6 max-w-[17ch] font-display text-[clamp(2.6rem,7.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">
        {profile.headline}
      </h1>
      <p className="mt-7 max-w-[44rem] text-[1.1875rem] leading-[1.6] text-muted">
        {profile.intro}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-cobalt"
          target="_blank"
        >
          Browse my work
        </a>
        <a
          href="#writing"
          className="rounded-full border border-ink px-6 py-3 font-semibold hover:border-cobalt hover:text-cobalt"
          target="_blank"
        >
          Read my writing
        </a>
        <a
          href="#contact"
          className="rounded-full border border-ink px-6 py-3 font-semibold hover:border-cobalt hover:text-cobalt"
          target="_blank"
        >
          Let&rsquo;s connect
        </a>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-8 md:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse">
            <dt className="mt-2 text-muted">
              <a
                href={fact.href}
                className="hover:underline hover:underline-offset-4"
                target="_blank"
              >
                {fact.label}
              </a>
            </dt>
            <dd className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-none tracking-tight">
              {fact.figure}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
