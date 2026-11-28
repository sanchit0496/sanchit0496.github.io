import { FeaturedGrid } from "@/components/FeaturedCard";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RepoStars } from "@/components/RepoStars";
import {
  BrandLink,
  GithubIcon,
  Lead,
  Section,
  SubHeading,
  Tags,
} from "@/components/Section";
import { Testimonials } from "@/components/Testimonials";
import {
  challenges,
  ebook,
  featured,
  leads,
  links,
  mentorship,
  profile,
  repos,
  skills,
  work,
  writing,
} from "@/data/profile";

const repoUrl = (repo: string) => `${links.github}/${repo}`;

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />

        <Section id="projects" title="Open Source & Projects" lead={leads.projects}>
          <SubHeading>Featured Work</SubHeading>
          <FeaturedGrid projects={featured} githubUrl={links.github} />

          <div className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <SubHeading>More Repositories</SubHeading>
            <a
              href={links.github}
              className="link inline-flex items-center gap-2 text-[0.95rem] font-semibold"
            >
              <GithubIcon aria-hidden className="h-[1.1em] w-[1.1em]" />
              View all repositories on GitHub
            </a>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {repos.map((r) => (
              <li
                key={r.repo}
                className="flex flex-col rounded-2xl border border-line bg-surface px-6 py-5 sm:px-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h4 className="font-display text-xl font-semibold leading-snug tracking-tight">
                    {r.name}
                  </h4>
                  {r.extra ? (
                    <span className="whitespace-nowrap rounded-full bg-amber/15 px-2.5 py-0.5 text-sm font-semibold">
                      {r.extra.pill}
                    </span>
                  ) : (
                    <RepoStars
                      user={profile.githubUser}
                      repo={r.repo}
                      fallback={r.stars}
                    />
                  )}
                </div>
                <p className="mt-2 grow text-[1rem] text-muted">{r.built}</p>
                <div className="mt-4 flex items-center justify-between gap-x-6 gap-y-3">
                  <Tags items={r.tags} />
                  <div className="flex gap-2">
                    <BrandLink
                      brand="github"
                      href={repoUrl(r.repo)}
                      label={`View ${r.name} on GitHub`}
                    />
                    {r.extra && (
                      <BrandLink
                        brand="npm"
                        href={r.extra.href}
                        label={`View ${r.name} on npm`}
                      />
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="writing" title="Writing" lead={leads.writing}>
          <ul className="grid gap-6 md:grid-cols-2">
            {writing.featured.map((post) => (
              <li key={post.href}>
                <a
                  href={post.href}
                  className="group flex h-full flex-col justify-between rounded-2xl bg-ink p-6 text-paper sm:p-8"
                >
                  <p className="text-sm font-semibold text-amber">
                    Featured, {post.topic}
                  </p>
                  <p className="mt-10 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-[1.1] tracking-tight decoration-amber decoration-2 underline-offset-[6px] group-hover:underline">
                    {post.title}
                  </p>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {writing.topics.map((group) => (
              <div key={group.topic}>
                <SubHeading>{group.topic}</SubHeading>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {group.posts.map((post) => (
                    <li key={post.href} className="py-3.5">
                      <a
                        href={post.href}
                        className="font-semibold hover:underline hover:underline-offset-4"
                      >
                        {post.title}
                      </a>
                      <p className="mt-0.5 text-sm text-muted">{post.date}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-10">
            <a href={links.medium} className="link font-semibold">
              View all articles on Medium
            </a>
          </p>
        </Section>

        <Section id="mentorship" title="Mentorship" lead={leads.mentorship}>
          <dl className="flex flex-wrap gap-x-12 gap-y-6">
            {mentorship.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-muted">{stat.label}</dt>
                <dd className="font-display text-4xl font-bold leading-none tracking-tight">
                  {stat.figure}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {mentorship.offers.map((offer) => (
              <li key={offer.name} className="border-t-2 border-ink pt-3">
                <h3 className="font-display text-xl font-semibold">
                  {offer.name}
                </h3>
                <p className="mt-1 text-muted">{offer.detail}</p>
              </li>
            ))}
          </ul>

          <Testimonials items={mentorship.testimonials} />

          <p className="mt-8 text-center">
            <a
              href={links.topmate}
              className="inline-block rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-cobalt"
            >
              Book a session on Topmate
            </a>
          </p>
        </Section>

        <section
          id="book"
          aria-labelledby="book-title"
          className="border-t border-line bg-surface py-16 md:py-28"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16 md:px-8">
            {/* A typographic cover, drawn in CSS. Swap for the real cover image if you like. */}
            <div
              aria-hidden
              className="mx-auto flex aspect-[3/4] w-full max-w-[22rem] -rotate-2 flex-col justify-between rounded-r-xl rounded-l-sm border-l-[12px] border-[#16297f] bg-[#2444d6] p-8 text-white shadow-[0_32px_60px_-24px_rgba(19,28,51,0.6)]"
            >
              <p className="font-display text-[clamp(3rem,9vw,4rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
                Bravo
                <br />
                React JS
              </p>
              <div>
                <p className="font-display text-2xl font-semibold leading-tight">
                  Machine Coding
                </p>
                <p className="mt-2 text-sm opacity-80">Sanchit</p>
              </div>
            </div>

            <div>
              <p className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                <span className="text-cobalt">Author</span>
                <span className="rounded-full bg-amber px-3 py-0.5 text-[#131c33]">
                  {ebook.badge}
                </span>
              </p>
              <h2
                id="book-title"
                className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1] tracking-[-0.03em]"
              >
                {ebook.title}
              </h2>
              <Lead>{ebook.description}</Lead>

              <div className="mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-2">
                <div>
                  <p className="font-semibold">What&rsquo;s inside</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted marker:text-amber">
                    {ebook.inside.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold">Who it&rsquo;s for</p>
                  <p className="mt-2 text-muted">{ebook.audience}</p>
                </div>
              </div>

              <p className="mt-8 font-semibold">Problems covered</p>
              <div className="mt-3">
                <Tags items={ebook.topics} />
              </div>

              <p className="mt-9">
                <a
                  href={links.ebook}
                  className="inline-block rounded-full bg-cobalt px-6 py-3 font-semibold text-paper hover:bg-ink"
                >
                  View the book on Topmate
                </a>
              </p>
            </div>
          </div>
        </section>

        <Section id="skills" title="Skills" lead={leads.skills}>
          <dl className="divide-y divide-line border-y border-line">
            {skills.map((row) => (
              <div
                key={row.group}
                className="grid gap-3 py-5 md:grid-cols-[14rem_1fr] md:gap-6"
              >
                <dt className="font-semibold">{row.group}</dt>
                <dd>
                  <Tags items={row.items} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="work" title="Experience" lead={leads.work}>
          <ol className="divide-y divide-line border-y border-line">
            {work.map((job) => (
              <li
                key={job.company}
                className="grid gap-x-8 gap-y-1 py-6 md:grid-cols-[1fr_1fr_auto] md:items-baseline"
              >
                <h3 className="flex flex-wrap items-center gap-3 font-display text-2xl font-semibold tracking-tight">
                  {job.company}
                  {job.current && (
                    <span className="rounded-full bg-amber px-2.5 py-0.5 font-sans text-xs font-semibold tracking-normal text-[#131c33]">
                      Current
                    </span>
                  )}
                </h3>
                <div>
                  <p className="font-semibold">{job.title}</p>
                  {job.team && <p className="text-muted">{job.team}</p>}
                </div>
                <p className="text-muted md:text-right">{job.period}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="challenges"
          title="Hackathons & Challenges"
          lead={leads.challenges}
        >
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {challenges.map((c) => (
              <li key={c.name} className="border-t-2 border-ink pt-4">
                <p className="font-display text-[1.75rem] font-bold leading-tight tracking-tight">
                  {c.result}
                </p>
                <h3 className="mt-1 font-semibold">
                  {c.name}, {c.year}
                </h3>
                <p className="mt-1 text-muted">{c.detail}</p>
              </li>
            ))}
          </ul>
        </Section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="border-t border-line bg-ink py-20 text-paper md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2
              id="contact-title"
              className="font-display text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em]"
            >
              Say hello.
            </h2>
            <p className="mt-6 max-w-[44rem] text-[1.1875rem] leading-[1.6] opacity-80">
              {leads.contact}
            </p>
            <ul className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-3">
              {[
                ["LinkedIn", "Follow and message me", links.linkedin],
                ["Topmate", "Book a session", links.topmate],
                ["Email", profile.email, `mailto:${profile.email}`],
              ].map(([label, text, href]) => (
                <li key={label}>
                  <p className="opacity-70">{label}</p>
                  <a
                    href={href}
                    rel="me noopener"
                    className="mt-1 inline-block font-display text-xl font-semibold [overflow-wrap:anywhere] underline decoration-amber decoration-2 underline-offset-8 hover:decoration-4 sm:text-2xl"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-lg">
              {[
                ["GitHub", links.github],
                ["Medium", links.medium],
                ["npm", links.npm],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    rel="me noopener"
                    className="underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-10 text-paper">
        <div className="mx-auto max-w-6xl border-t border-paper/20 px-5 pt-6 text-sm opacity-70 md:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </footer>
    </>
  );
}
