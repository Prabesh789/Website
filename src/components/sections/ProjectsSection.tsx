"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart2,
  BookOpen,
  Smartphone,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { projects, type ProjectCategory } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Data & BI",
  "ML & EDA",
  "Mobile & Research",
];

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<"All" | ProjectCategory>(
    "All",
  );

  const visibleProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-border/80 bg-surface-muted/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects & Publications"
            description="Interactive BI dashboards, Python exploratory analyses, published mobile apps, and academic research."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    active
                      ? "bg-accent text-accent-foreground shadow-xs"
                      : "border border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-black/30"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-video w-full overflow-hidden border-b border-border/80 bg-white"
              >
                {project.imagePresentation === "cover" ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : project.imagePresentation === "contain" ? (
                  <div className="relative h-full w-full bg-white p-2">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-50 via-white to-teal-50 p-6">
                    <div className="relative h-28 w-28 overflow-hidden rounded-3xl shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="112px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                )}

                <span className="absolute left-3 top-3 rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-xs">
                  {project.impact}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-bold tracking-tight text-foreground">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tools.slice(0, 4).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-medium text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/80 pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {project.links.dashboard ? (
                    <a
                      href={project.links.dashboard}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <BarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dashboard</span>
                    </a>
                  ) : null}

                  {project.links.github ? (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  ) : null}

                  {project.links.thesisPaper ? (
                    <a
                      href={project.links.thesisPaper}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Thesis</span>
                    </a>
                  ) : null}

                  {project.links.googlePlay ? (
                    <a
                      href={project.links.googlePlay}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Google Play</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
