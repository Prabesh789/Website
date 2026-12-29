import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { GreetingPill } from "@/components/ui/GreetingPill";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border/80 bg-grid-pattern"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-accent/10 via-transparent to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <GreetingPill />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {profile.availability}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>
              <p className="text-lg font-semibold text-accent sm:text-xl">
                {profile.role} <span className="text-muted/60">·</span>{" "}
                <span className="text-foreground/90">{profile.secondaryRole}</span>
              </p>
              <p className="font-mono text-xs text-muted sm:text-sm">
                {profile.educationTagline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted transition-colors hover:text-foreground"
              >
                <span>Contact Me</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-muted">
              <a
                href={profile.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-xs sm:max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-accent/20 via-accent/5 to-transparent blur-xl"
              />
              <div className="relative overflow-hidden rounded-3xl border border-border bg-white p-2.5 shadow-xl shadow-slate-900/5 dark:shadow-black/40">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-50">
                  <Image
                    src={profile.avatar}
                    alt="Portrait of Prabesh Rai"
                    fill
                    priority
                    sizes="(max-width: 640px) 320px, 384px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between px-2 pb-1 pt-3 text-slate-800">
                  <div>
                    <p className="text-sm font-bold leading-tight">{profile.name}</p>
                    <p className="text-xs text-slate-500">Ottawa, ON · Canada</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                    BI · SQL · Python
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {profile.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-border bg-surface/95 p-5 shadow-xs backdrop-blur-xs"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-accent">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-muted">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
