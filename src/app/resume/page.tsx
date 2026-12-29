import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import {
  credentials,
  educationEntries,
  experienceEntries,
} from "@/data/experience";
import { projects } from "@/data/projects";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name} — ${profile.role} based in ${profile.location}.`,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>
          <PrintResumeButton />
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <header className="border-b border-border pb-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
              {profile.name}
            </h1>
            <p className="mt-1 text-base font-semibold text-accent">
              {profile.role} · {profile.secondaryRole}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                {profile.email}
              </a>
              <a
                href={profile.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                github.com/Prabesh789
              </a>
              <a
                href={profile.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                linkedin.com/in/prabeshrai
              </a>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {profile.heroSummary}
            </p>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-2 text-sm">
              {skillCategories.map((category) => (
                <p key={category.id} className="text-muted">
                  <strong className="font-semibold text-foreground">
                    {category.title}:{" "}
                  </strong>
                  {category.skills.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Education
            </h2>
            <div className="mt-3 space-y-4">
              {educationEntries.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-foreground">
                      {edu.title} — {edu.organization}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-muted">
                    {edu.location}
                    {edu.highlight ? ` · ${edu.highlight}` : ""}
                  </p>
                  {edu.bullets.map((bullet) => (
                    <p key={bullet} className="mt-1 text-sm text-muted">
                      {bullet}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Experience
            </h2>
            <div className="mt-3 space-y-4">
              {experienceEntries.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-foreground">
                      {exp.title} — {exp.organization}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-muted">{exp.location}</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-muted">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Key Projects
            </h2>
            <div className="mt-3 space-y-3">
              {projects.slice(0, 5).map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-foreground">
                      {project.title}{" "}
                      <span className="font-mono text-xs font-normal text-muted">
                        ({project.tools.join(", ")})
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-accent">
                      {project.impact}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">{project.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
              Certifications, Hackathons &amp; Volunteering
            </h2>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-muted">
              {credentials.map((cred) => (
                <li key={cred.id}>
                  <strong className="font-semibold text-foreground">
                    {cred.title}
                  </strong>{" "}
                  — {cred.issuer} ({cred.date})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
