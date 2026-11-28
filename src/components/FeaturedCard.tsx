"use client";

import { useId, useState } from "react";
import { BrandLink, Tags } from "@/components/Section";

export type FeaturedProject = {
  repo: string;
  name: string;
  kind: string;
  summary: string;
  problem: string;
  built: string;
  flow: string[];
  steps: { name: string; note: string }[];
  decisions: string[];
  stack: string[];
  fullStack: string[];
};

/**
 * Three compact project cards and one shared details panel.
 *
 * Clicking Details on a card opens the panel for that project; only one is
 * open at a time. On desktop the panel spans the full width under the row.
 * On tablet and mobile, where the cards stack, it opens directly under the
 * card that was clicked, so the visitor never has to scroll to find it.
 */
export function FeaturedGrid({
  projects,
  githubUrl,
}: {
  projects: FeaturedProject[];
  githubUrl: string;
}) {
  const [openRepo, setOpenRepo] = useState<string | null>(null);
  const panelId = useId();

  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-3">
      {projects.map((project) => {
        const open = openRepo === project.repo;
        const href = `${githubUrl}/${project.repo}`;
        return (
          // `contents` keeps card and panel as direct grid items while they stay adjacent in the DOM.
          <div key={project.repo} className="contents">
            <article
              className={`flex flex-col rounded-2xl border bg-surface p-6 transition-colors sm:p-7 ${
                open ? "border-cobalt" : "border-line"
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-cobalt">
                {project.kind}
              </p>
              <h4 className="mt-2 font-display text-[1.45rem] font-bold leading-[1.15] tracking-tight">
                {project.name}
              </h4>
              <p className="mt-3 text-[1rem] text-muted">{project.summary}</p>

              <div className="mt-auto pt-5">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                  {project.flow.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      {i > 0 && (
                        <span aria-hidden className="text-muted">
                          →
                        </span>
                      )}
                      <span className="rounded-md border border-line bg-paper px-2.5 py-1 text-[0.8125rem] font-semibold">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-4 border-t border-line pt-4">
                  <Tags items={project.stack} />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={open ? panelId : undefined}
                  onClick={() => setOpenRepo(open ? null : project.repo)}
                  className={`rounded-full border px-4 py-1.5 text-[0.95rem] font-semibold ${
                    open
                      ? "border-cobalt bg-cobalt text-paper"
                      : "border-ink hover:border-cobalt hover:text-cobalt"
                  }`}
                >
                  Details
                  <span aria-hidden className="ml-1.5">
                    {open ? "−" : "+"}
                  </span>
                </button>
                <BrandLink
                  brand="github"
                  href={href}
                  label={`View ${project.name} on GitHub`}
                />
              </div>
            </article>

            {open && (
              <section
                id={panelId}
                aria-label={`${project.name} details`}
                className="rounded-2xl border border-cobalt bg-surface p-6 sm:p-8 lg:order-last lg:col-span-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-display text-2xl font-bold tracking-tight">
                    {project.name}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setOpenRepo(null)}
                    aria-label="Close details"
                    className="-mr-2 -mt-1 rounded-full px-3 py-1 text-2xl leading-none text-muted hover:text-ink"
                  >
                    ×
                  </button>
                </div>

                <div className="mt-6 grid gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.15fr_1.35fr] lg:gap-x-0 lg:divide-x lg:divide-line">
                  <div className="lg:pr-7">
                    <p className="font-semibold">The problem</p>
                    <p className="mt-2 text-[0.975rem] text-muted">
                      {project.problem}
                    </p>
                  </div>
                  <div className="lg:px-7">
                    <p className="font-semibold">What I built</p>
                    <p className="mt-2 text-[0.975rem] text-muted">
                      {project.built}
                    </p>
                  </div>
                  <div className="lg:px-7">
                    <p className="font-semibold">How it works</p>
                    <ol className="mt-2">
                      {project.steps.map((step, i) => (
                        <li key={step.name}>
                          {i > 0 && (
                            <p
                              aria-hidden
                              className="py-0.5 text-center text-sm leading-none text-muted"
                            >
                              ↓
                            </p>
                          )}
                          <p className="rounded-md border border-line bg-paper px-3 py-1.5 text-center text-[0.875rem]">
                            <span className="font-semibold">{step.name}</span>{" "}
                            <span className="text-muted">({step.note})</span>
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="lg:pl-7">
                    <p className="font-semibold">Technical decisions</p>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-[0.975rem] text-muted marker:text-cobalt">
                      {project.decisions.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line pt-5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <p className="font-semibold">Tech stack</p>
                    <Tags items={project.fullStack} />
                  </div>
                  <BrandLink
                    brand="github"
                    href={href}
                    label={`View ${project.name} on GitHub`}
                  />
                </div>
              </section>
            )}
          </div>
        );
      })}
    </div>
  );
}
