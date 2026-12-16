"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { type AppLocale } from "@/i18n/routing";
import { LANG_PROMPT_SEEN_KEY, LOCALE_LABELS } from "@/lib/i18n-prefs";
import { SITE } from "@/lib/site";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";

export function LanguageModal() {
  const t = useTranslations("language");
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const titleId = useId();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(LANG_PROMPT_SEEN_KEY)) return;
    } catch {
      return;
    }
    setVisible(true);
  }, []);

  function markSeen() {
    try {
      localStorage.setItem(LANG_PROMPT_SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  function dismiss() {
    markSeen();
    setVisible(false);
  }

  function choose(next: AppLocale) {
    markSeen();
    setVisible(false);
    if (next === locale) return;
    router.replace(pathname || "/", { locale: next });
  }

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  const options: AppLocale[] = ["el", "en", "ru"];

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-[#030815]/55 backdrop-blur-[2px]"
        aria-label={t("dismiss")}
        onClick={dismiss}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_32px_80px_-24px_rgba(4,18,77,0.55)]"
      >
        <div className="bg-brand-navy px-6 py-8 text-center text-white sm:px-8">
          <p id={titleId} className="font-heading text-2xl tracking-wide">
            {SITE.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">{t("subtitle")}</p>
        </div>

        <div className="grid gap-3 p-5 sm:p-6">
          {options.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => choose(code)}
              className={`rounded-xl border px-4 py-3.5 text-left text-base font-medium transition hover:-translate-y-0.5 hover:shadow-md ${
                code === locale
                  ? "border-brand-navy bg-brand-navy/5 text-brand-navy"
                  : "border-neutral-200 text-[#222] hover:border-brand-navy/40"
              }`}
            >
              <span className="block">{LOCALE_LABELS[code]}</span>
              <span className="mt-0.5 block text-xs font-normal tracking-wide text-neutral-500 uppercase">
                {code}
              </span>
            </button>
          ))}
        </div>

        <div className="border-t border-neutral-100 px-5 py-4 text-center sm:px-6">
          <button
            type="button"
            onClick={dismiss}
            className="text-sm text-neutral-500 transition hover:text-brand-navy"
          >
            {t("dismiss")}
          </button>
        </div>
      </div>
    </div>
  );
}
