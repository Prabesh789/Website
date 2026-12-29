import { Award, Briefcase, GraduationCap, HeartHandshake } from "lucide-react";
import {
  credentials,
  educationEntries,
  experienceEntries,
  type TimelineEntry,
} from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

function TimelineColumn({
  heading,
  icon,
  entries,
}: {
  heading: string;
  icon: React.ReactNode;
  entries: TimelineEntry[];
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
          {icon}
        </div>
        <h3 className="text-xl font-bold tracking-tight text-foreground">
          {heading}
        </h3>
      </div>

      <ol className="relative space-y-6 border-l border-border pl-6">
        {entries.map((entry) => (
          <li key={entry.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent"
            />
            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-accent">
                  {entry.period}
                </span>
                <span className="text-xs text-muted">{entry.location}</span>
              </div>

              <h4 className="mt-2 text-base font-bold text-foreground">
                {entry.title}
              </h4>
              <p className="text-sm font-medium text-muted">
                {entry.organization}
              </p>

              {entry.highlight ? (
                <div className="mt-3">
                  <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-accent">
                    {entry.highlight}
                  </span>
                </div>
              ) : null}

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {entry.description}
              </p>

              {entry.bullets.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-border/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Background"
          title="Experience, Education & Credentials"
          description="Academic grounding in business analytics and computer science paired with production engineering and community leadership."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <TimelineColumn
            heading="Education"
            icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
            entries={educationEntries}
          />
          <TimelineColumn
            heading="Experience"
            icon={<Briefcase className="h-5 w-5" aria-hidden="true" />}
            entries={experienceEntries}
          />
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-bold tracking-tight text-foreground">
            Certifications, Hackathons &amp; Volunteering
          </h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {credentials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                    {item.kind === "Volunteering" ? (
                      <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {item.kind}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {item.date}
                  </span>
                </div>
                <h4 className="mt-3 text-sm font-bold text-foreground">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-accent">
                  {item.issuer}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
