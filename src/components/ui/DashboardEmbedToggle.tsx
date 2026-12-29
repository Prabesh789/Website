"use client";

import { useState } from "react";
import { ExternalLink, Play, X } from "lucide-react";

interface DashboardEmbedToggleProps {
  title: string;
  embedUrl: string;
}

export function DashboardEmbedToggle({
  title,
  embedUrl,
}: DashboardEmbedToggleProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Interactive BI Preview
          </p>
          <p className="mt-1 text-sm text-muted">
            Load the live Power BI report directly on this page or open it full screen.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-95"
          >
            {open ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hide Live Embed</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Launch Interactive Report</span>
              </>
            )}
          </button>

          <a
            href={embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            <span>Open Full Screen</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {open ? (
        <div className="mt-5 overflow-hidden rounded-xl border border-border bg-white">
          <iframe
            title={`${title} interactive Power BI dashboard`}
            src={embedUrl}
            className="h-[460px] w-full sm:h-[580px]"
            allowFullScreen
            loading="lazy"
          />
        </div>
      ) : null}
    </div>
  );
}
