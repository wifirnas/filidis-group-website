"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { LANG_PROMPT_SEEN_KEY, LOCALE_LABELS } from "@/lib/i18n-prefs";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("language");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        className="inline-flex items-center gap-1 rounded-sm border border-white/25 px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-white/95 transition hover:bg-white/10"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-label={t("switcherAria")}
        onClick={() => setOpen((v) => !v)}
      >
        {locale.toUpperCase()}
        <svg className="h-3 w-3 opacity-80" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z" />
        </svg>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute right-0 z-50 mt-2 min-w-[10rem] overflow-hidden rounded-md border border-white/10 bg-[#1a1a1a]/95 py-1 shadow-xl backdrop-blur-md"
        >
          {routing.locales.map((code) => (
            <li key={code} role="option" aria-selected={code === locale}>
              <Link
                href={pathname || "/"}
                locale={code}
                className={`block px-3 py-2 text-left text-sm transition hover:bg-white/10 ${
                  code === locale ? "text-brand-gold" : "text-white/90"
                }`}
                onClick={() => {
                  try {
                    localStorage.setItem(LANG_PROMPT_SEEN_KEY, "1");
                  } catch {
                    /* ignore */
                  }
                  setOpen(false);
                }}
              >
                {LOCALE_LABELS[code]}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
