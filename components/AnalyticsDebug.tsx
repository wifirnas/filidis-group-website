"use client";

import { CONSENT_STORAGE_KEY, isAnalyticsDebug } from "@/lib/analytics";
import { useEffect, useState } from "react";

type LayerEntry = Record<string, unknown>;

function summarize(entry: Record<string, unknown> | unknown[]): string {
  if (Array.isArray(entry)) {
    return entry.map((v) => (typeof v === "string" ? v : JSON.stringify(v))).join(" · ");
  }
  const event = entry.event;
  if (typeof event === "string") {
    const extra = Object.entries(entry)
      .filter(([k]) => k !== "event")
      .map(([k, v]) => `${k}=${typeof v === "string" ? v : JSON.stringify(v)}`)
      .slice(0, 4)
      .join(" · ");
    return extra ? `${event} · ${extra}` : event;
  }
  return JSON.stringify(entry).slice(0, 120);
}

export function AnalyticsDebug() {
  const [entries, setEntries] = useState<string[]>([]);
  const [consent, setConsent] = useState<string | null>(null);

  useEffect(() => {
    if (!isAnalyticsDebug()) return;

    const refresh = () => {
      setConsent(localStorage.getItem(CONSENT_STORAGE_KEY));
      const layer = window.dataLayer ?? [];
      const lines = layer
        .filter(
          (item): item is LayerEntry | unknown[] =>
            Boolean(item) && (Array.isArray(item) || typeof item === "object"),
        )
        .map(summarize)
        .slice(-12);
      setEntries(lines);
    };

    refresh();
    const id = window.setInterval(refresh, 800);
    return () => window.clearInterval(id);
  }, []);

  if (!isAnalyticsDebug()) return null;

  return (
    <div
      className="fixed bottom-4 left-4 z-[110] max-h-64 w-[min(100vw-2rem,22rem)] overflow-auto rounded-sm border border-neutral-300 bg-white/95 p-3 text-xs shadow-lg backdrop-blur-sm"
      aria-live="polite"
    >
      <p className="font-semibold text-brand-navy">Analytics debug</p>
      <p className="mt-1 text-neutral-500">
        Consent: <span className="text-neutral-800">{consent ?? "none"}</span>
      </p>
      <p className="mt-2 font-medium text-neutral-700">Recent dataLayer</p>
      {entries.length === 0 ? (
        <p className="mt-1 text-neutral-500">Empty — accept cookies, then click phone / submit form.</p>
      ) : (
        <ul className="mt-1 space-y-1 text-neutral-700">
          {entries.map((line, i) => (
            <li key={`${i}-${line}`} className="break-words border-t border-neutral-100 pt-1">
              {line}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
