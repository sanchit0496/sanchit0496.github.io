import Image from "next/image";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { FeaturedGrid } from "@/components/FeaturedCard";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RepoStars } from "@/components/RepoStars";
import { Screenshots } from "@/components/Screenshots";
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
  metricboard,
  profile,
  repos,
  skills,
  work,
  writing,
} from "@/data/profile";

// Put the cover in public/ with this exact name.
import bookCover from "../../public/book-image.webp";

const repoUrl = (repo: string) => `${links.github}/${repo}`;

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />

        <Section id="projects" title="Open Source & Projects" lead={leads.projects}>
          <SubHeading>Featured Work</SubHeading>
          <FeaturedGrid projects={featured} githubUrl={links.github} />

          <div className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <SubHeading>More Repositories</SubHeading>
            <a
              href={links.github}
              className="link inline-flex items-center gap-2 text-[0.95rem] font-semibold"
              target="_blank"
            >
              <GithubIcon aria-hidden className="h-[1.1em] w-[1.1em]" />
              View all repositories on GitHub
            </a>
          </div>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((r) => (
              <li
                key={r.repo}
                className="flex flex-col rounded-2xl border border-line bg-surface px-6 py-5 last:md:max-lg:col-span-2"
              >
                <div className="flex items-start justify-between gap-x-4">
                  <h4 className="font-display text-xl font-semibold leading-snug tracking-tight">
                    {r.name}
                  </h4>
                  <RepoStars
                    user={profile.githubUser}
                    repo={r.repo}
                    fallback={r.stars}
                  />
                </div>
                <p className="mt-2 grow text-[1rem] text-muted">{r.built}</p>
                <div className="mt-4 flex items-center justify-between gap-x-6 gap-y-3">
                  <Tags items={r.tags} />
                  <BrandLink
                    brand="github"
                    href={repoUrl(r.repo)}
                    label={`View ${r.name} on GitHub`}
                  />
                </div>
              </li>
            ))}
          </ul>

          {/* MetricBoard: a wider card with a slideshow of the reports it generates. */}
          <article className="mt-5 grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col px-6 py-6 sm:px-7">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h4 className="font-display text-xl font-semibold leading-snug tracking-tight">
                  {metricboard.name}
                </h4>
                <span className="whitespace-nowrap rounded-full bg-amber/15 px-2.5 py-0.5 text-sm font-semibold">
                  {metricboard.pill}
                </span>
              </div>
              <p className="mt-2 text-[1rem] text-muted">{metricboard.built}</p>
              <ul className="mt-4 grow list-disc space-y-1.5 pl-5 text-[1rem] text-muted marker:text-amber">
                {metricboard.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="mt-5">
                <Tags items={metricboard.tags} />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <a
                  href={metricboard.article}
                  className="link text-[0.95rem] font-semibold"
                  target="_blank"
                >
                  Read how it works
                </a>
                <div className="flex gap-2">
                  <BrandLink
                    brand="github"
                    href={repoUrl(metricboard.repo)}
                    label="View MetricBoard on GitHub"
                  />
                  <BrandLink
                    brand="npm"
                    href={metricboard.npm}
                    label="View MetricBoard on npm"
                  />
                </div>
              </div>
            </div>
            <div className="min-w-0 border-t border-line lg:border-l lg:border-t-0">
              <Screenshots
                items={metricboard.screenshots}
                label="MetricBoard screenshots"
              />
            </div>
          </article>
        </Section>

        <Section id="writing" title="Writing" lead={leads.writing}>
          <ul className="grid gap-6 md:grid-cols-2">
            {writing.featured.map((post) => (
              <li key={post.href}>
                <a
                  href={post.href}
                  className="group flex h-full flex-col justify-between rounded-2xl bg-panel p-6 text-panel-fg sm:p-8"
                  target="_blank"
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
                        target="_blank"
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
            <a href={links.medium} className="link font-semibold" target="_blank">
              View all articles on Medium
            </a>
          </p>
        </Section>

        <Section id="mentorship" title="Mentorship" lead={leads.mentorship}>
          <dl className="grid max-w-md grid-cols-3 gap-x-4 sm:flex sm:max-w-none sm:gap-x-12">
            {mentorship.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm leading-snug text-muted sm:text-base">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl font-bold leading-none tracking-tight sm:text-4xl">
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
              target="_blank"
            >
              Book a session
            </a>
          </p>
        </Section>

        <section
          id="book"
          aria-labelledby="book-title"
          className="border-t border-line bg-surface py-14 md:py-28"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16 md:px-8">
            {/* The real cover as a 3D book. The spine and back cover are drawn in CSS (.book in globals.css). */}
            <div className="book-scene mx-auto w-40 md:w-[20rem]">
              <div className="book">
                <Image
                  src={bookCover}
                  alt={`Cover of ${ebook.title}`}
                  sizes="(min-width: 768px) 320px, 160px"
                  className="h-auto w-full"
                />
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

              <p className="mt-7 font-semibold">Problems covered</p>
              <div className="mt-3">
                <Tags items={ebook.topics} />
              </div>

              <p className="mt-8">
                <a
                  href={links.ebook}
                  className="inline-block rounded-full bg-cobalt px-6 py-3 font-semibold text-paper hover:bg-ink"
                  target="_blank"
                >
                  View the book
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
                className="grid gap-x-8 gap-y-1 py-6 md:grid-cols-[1fr_1fr_9rem] md:items-baseline"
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
                  {job.awards.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                      {job.awards.map((award, index) => (
                        <li key={index} className="flex items-center gap-1.5">
                          <span aria-hidden className="text-amber">
                            ★
                          </span>
                          <span>
                            {award.name}
                            {award.when && (
                              <span className="text-muted"> ({award.when})</span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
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
      </main>

      <Contact />
    </>
  );
}