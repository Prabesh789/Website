import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart2,
  BookOpen,
  CheckCircle2,
  Smartphone,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { getProjectBySlug, projects } from "@/data/projects";
import { DashboardEmbedToggle } from "@/components/ui/DashboardEmbedToggle";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>

        <header className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
              {project.category}
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-muted">
              {project.impact}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {project.title}
          </h1>

          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {project.links.dashboard ? (
              <a
                href={project.links.dashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-95"
              >
                <BarChart2 className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Dashboard</span>
              </a>
            ) : null}

            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Source Code</span>
              </a>
            ) : null}

            {project.links.thesisPaper ? (
              <a
                href={project.links.thesisPaper}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Read Thesis Paper</span>
              </a>
            ) : null}

            {project.links.googlePlay ? (
              <a
                href={project.links.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-95"
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>View on Google Play</span>
              </a>
            ) : null}
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
          {project.imagePresentation === "cover" ? (
            <div className="relative aspect-video w-full">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          ) : project.imagePresentation === "contain" ? (
            <div className="relative aspect-video w-full p-2 sm:p-4">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain p-2"
              />
            </div>
          ) : (
            <div className="flex aspect-[16/9] w-full items-center justify-center bg-gradient-to-br from-amber-50 via-white to-teal-50 p-10">
              <div className="relative h-40 w-40 overflow-hidden rounded-3xl shadow-lg">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  priority
                  sizes="160px"
                  className="object-contain"
                />
              </div>
            </div>
          )}
        </div>

        {project.embedUrl ? (
          <div className="mt-6">
            <DashboardEmbedToggle
              title={project.title}
              embedUrl={project.embedUrl}
            />
          </div>
        ) : null}

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="space-y-6 md:col-span-2">
            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">The Problem</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {project.caseStudy.problem}
              </p>
            </section>

            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">
                Methodology &amp; Execution
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {project.caseStudy.approach.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-lg font-bold text-foreground">Key Outcomes</h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {project.caseStudy.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Tools &amp; Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-xl font-bold text-foreground">More Projects</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent/50"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  {item.category}
                </p>
                <h3 className="mt-1.5 flex items-center justify-between gap-2 text-sm font-bold text-foreground group-hover:text-accent">
                  <span>{item.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-muted">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
