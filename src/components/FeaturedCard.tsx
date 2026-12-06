"use client";

import { useId, useState } from "react";
import { Screenshots, type Screenshot } from "@/components/Screenshots";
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
  /** Optional. Shown as a slideshow in the details panel. */
  screenshots?: Screenshot[];
};

/**
 * Three compact project cards and one shared details panel.
 *
 * Clicking Know more on a card opens the panel for that project; only one is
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
        const shots = project.screenshots ?? [];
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
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[0.95rem] font-semibold ${
                    open
                      ? "border-cobalt bg-cobalt text-paper"
                      : "border-ink hover:border-cobalt hover:text-cobalt"
                  }`}
                >
                  {open ? "Show less" : "Know more"}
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
                    className="-mr-2 -mt-1 cursor-pointer rounded-full px-3 py-1 text-2xl leading-none text-muted hover:text-ink"
                  >
                    ×
                  </button>
                </div>

                {/* Screenshots beside the story. Without screenshots the story takes the full width. */}
                <div
                  className={`mt-6 grid gap-x-10 gap-y-7 ${
                    shots.length > 0
                      ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
                      : ""
                  }`}
                >
                  {shots.length > 0 && (
                    <div className="self-start overflow-hidden rounded-xl border border-line">
                      <Screenshots
                        items={shots}
                        label={`${project.name} screenshots`}
                      />
                    </div>
                  )}

                  <div
                    className={
                      shots.length > 0
                        ? "space-y-6"
                        : "grid gap-x-10 gap-y-6 md:grid-cols-3"
                    }
                  >
                    <div>
                      <p className="font-semibold">The problem</p>
                      <p className="mt-2 text-[0.975rem] text-muted">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold">What I built</p>
                      <p className="mt-2 text-[0.975rem] text-muted">
                        {project.built}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold">Technical decisions</p>
                      <ul className="mt-2 list-disc space-y-2 pl-5 text-[0.975rem] text-muted marker:text-cobalt">
                        {project.decisions.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* One row of steps on wider screens, a column with down arrows on phones. */}
                <div className="mt-7 border-t border-line pt-6">
                  <p className="font-semibold">How it works</p>
                  <ol className="mt-3 sm:flex sm:items-stretch">
                    {project.steps.map((step, i) => (
                      <li key={step.name} className="sm:flex sm:flex-1 sm:items-stretch">
                        {i > 0 && (
                          <p
                            aria-hidden
                            className="py-0.5 text-center text-sm leading-none text-muted sm:flex sm:items-center sm:px-2 sm:py-0"
                          >
                            <span className="sm:hidden">↓</span>
                            <span className="hidden sm:inline">→</span>
                          </p>
                        )}
                        <p className="rounded-md border border-line bg-paper px-3 py-1.5 text-center text-[0.875rem] sm:flex sm:flex-1 sm:flex-col sm:justify-center sm:py-2.5">
                          <span className="font-semibold">{step.name}</span>{" "}
                          <span className="text-muted sm:text-[0.8125rem]">
                            <span className="sm:hidden">(</span>
                            {step.note}
                            <span className="sm:hidden">)</span>
                          </span>
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line pt-5">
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