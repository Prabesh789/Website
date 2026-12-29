import { BarChart3, Code2, Database } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORY_ICONS = {
  "bi-visualization": BarChart3,
  "data-analytics": Database,
  "engineering-cloud": Code2,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-border/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills & Technical Stack"
          description="Combining business intelligence, analytical modeling, and software engineering to build reliable data products end to end."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ??
              BarChart3;

            return (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {category.subtitle}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
