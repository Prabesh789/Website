"use client";

import { useSyncExternalStore } from "react";
import { Sparkles } from "lucide-react";

const noopSubscribe = () => () => {};

function getGreetingSnapshot(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

function getServerSnapshot(): string {
  return "Welcome";
}

export function GreetingPill() {
  const greeting = useSyncExternalStore(
    noopSubscribe,
    getGreetingSnapshot,
    getServerSnapshot,
  );

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent">
      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{greeting} — hope you&apos;re doing well!</span>
    </div>
  );
}
