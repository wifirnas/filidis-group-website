"use client";

import { Link } from "@/i18n/navigation";
import {
  getStoredConsent,
  isAnalyticsEnabled,
  persistConsent,
  updateConsentMode,
} from "@/lib/analytics";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export function CookieConsent() {
  const t = useTranslations("cookie");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isAnalyticsEnabled()) return;
    const stored = getStoredConsent();
    if (stored === null) {
      setVisible(true);
      return;
    }
    if (stored === "granted") updateConsentMode("granted");
  }, []);

  function handleChoice(choice: "granted" | "denied") {
    persistConsent(choice);
    updateConsentMode(choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-neutral-200 bg-white p-4 shadow-lg sm:p-5"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-3xl">
          <p
            id="cookie-consent-title"
            className="text-sm font-semibold text-brand-navy"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            {t("title")}
          </p>
          <p id="cookie-consent-desc" className="mt-1 text-sm leading-relaxed text-neutral-600">
            {t("body")}{" "}
            <Link href="/politiki-aporritou" className="text-brand-navy underline">
              {t("privacyLink")}
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleChoice("denied")}
            className="rounded-sm border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
          >
            {t("reject")}
          </button>
          <button
            type="button"
            onClick={() => handleChoice("granted")}
            className="rounded-sm bg-brand-navy px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-navy/90"
          >
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
