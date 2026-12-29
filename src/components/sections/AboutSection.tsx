import { Compass } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-border/80 bg-surface-muted/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading eyebrow="About Me" title="Hello, world!" />
            <div className="space-y-4 text-base leading-relaxed text-muted">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Current Focus
                  </p>
                  <h3 className="text-xl font-bold text-foreground">Lately</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {profile.lately}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
