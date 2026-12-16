"use client";

import { Link } from "@/i18n/navigation";
import { createEventId, hasAnalyticsConsent, pushToDataLayer } from "@/lib/analytics";
import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";

const INTEREST_KEYS = ["prosfora", "spitiou", "mpaniou", "kouzinas"] as const;
const INVESTOR_KEYS = [
  { key: "goldenVisa", step: "1" },
  { key: "buyRent", step: "2" },
  { key: "flip", step: "3" },
] as const;

const inputClass =
  "w-full rounded-sm border border-neutral-300 bg-white px-4 py-3 text-sm text-[#333] outline-none transition placeholder:text-neutral-400 focus:border-brand-navy focus:ring-1 focus:ring-brand-navy/20";

const radioCardClass =
  "group flex cursor-pointer items-start gap-4 rounded-lg border-2 border-neutral-200/90 bg-white px-4 py-4 shadow-sm transition hover:border-brand-navy/35 hover:shadow-md has-checked:border-brand-navy has-checked:bg-brand-navy/5 has-checked:shadow-md sm:px-5 sm:py-5";

const investorCardClass =
  "group flex cursor-pointer items-start gap-4 rounded-lg border-2 border-neutral-200/70 bg-neutral-50/80 px-4 py-4 shadow-sm transition hover:border-brand-navy/30 hover:bg-white hover:shadow-md has-checked:border-brand-navy has-checked:bg-brand-navy/5 has-checked:shadow-md sm:px-5 sm:py-5";

export type EpikoinoniaFormProps = {
  initialInterestKey?: string;
  initialInvestorProgramKey?: string;
};

export function EpikoinoniaForm({
  initialInterestKey = "",
  initialInvestorProgramKey = "",
}: EpikoinoniaFormProps) {
  const t = useTranslations("contactForm");
  const tInterest = useTranslations("contactInterests");
  const tPrograms = useTranslations("investorPrograms");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [interestKey, setInterestKey] = useState(initialInterestKey);
  const [investorKey, setInvestorKey] = useState(initialInvestorProgramKey);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);

    if (!interestKey) {
      setError(t("errSelectInterest"));
      return;
    }
    if (interestKey === "ependytika" && !investorKey) {
      setError(t("errSelectProgram"));
      return;
    }

    const interestLabel =
      interestKey === "ependytika"
        ? tInterest("ependytika")
        : tInterest(interestKey as (typeof INTEREST_KEYS)[number]);
    const investorLabel =
      interestKey === "ependytika" && investorKey
        ? tPrograms(`${investorKey}.title`)
        : "";

    const eventId = createEventId();
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
      interest: interestLabel,
      investorProgram: investorLabel,
      website: String(fd.get("website") ?? ""),
      metaEventId: hasAnalyticsConsent() ? eventId : undefined,
      pageUrl: window.location.href,
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setError(data.error ?? t("errSubmit"));
        return;
      }

      setSent(true);
      pushToDataLayer("generate_lead", {
        form_name: "epikoinonia",
        interest: payload.interest,
        investor_program: payload.investorProgram || undefined,
        event_id: eventId,
      });
      form.reset();
      setInterestKey("");
      setInvestorKey("");
    } catch {
      setError(t("errNetwork"));
    } finally {
      setSubmitting(false);
    }
  }

  const showInvestorPrograms = interestKey === "ependytika";

  function selectInterest(key: string) {
    setInterestKey(key);
    if (key !== "ependytika") setInvestorKey("");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="contact-fade-up contact-fade-up-delay-2 mx-auto max-w-3xl space-y-5"
      noValidate
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute h-0 w-0 overflow-hidden opacity-0"
        aria-hidden
      />

      <div>
        <label htmlFor="epik-name" className="mb-2.5 block text-md font-large text-[#141414]">
          {t("name")}
        </label>
        <input id="epik-name" name="name" type="text" required className={inputClass} autoComplete="name" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="epik-email" className="mb-2.5 block text-lg font-large text-[#141414]">
            {t("email")}
          </label>
          <input
            id="epik-email"
            name="email"
            type="email"
            required
            className={inputClass}
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="epik-phone" className="mb-2.5 block text-md font-large text-[#141414]">
            {t("phone")}
          </label>
          <input
            id="epik-phone"
            name="phone"
            type="tel"
            className={inputClass}
            autoComplete="tel"
            pattern="[0-9()\s#&+*\-=.]+"
            title={t("phoneTitle")}
          />
        </div>
      </div>

      <section
        aria-labelledby="epik-interest-heading"
        className="rounded-lg border-2 border-brand-navy/20 bg-linear-to-br from-[#f4f6fb] via-white to-[#fafbfc] p-6 shadow-md ring-1 ring-black/5 sm:p-8"
      >
        <div className="border-b border-brand-navy/12 pb-5 sm:pb-6">
          <h3
            id="epik-interest-heading"
            className="font-heading text-xl font-semibold tracking-tight text-brand-navy sm:text-2xl"
          >
            {t("interestHeading")}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
            {t("interestHint")}
          </p>
        </div>
        <fieldset className="mt-6 border-0 p-0">
          <legend className="sr-only">{t("interestLegend")}</legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {INTEREST_KEYS.map((key, i) => {
              const id = `epik-interest-${i}`;
              const isQuote = key === "prosfora";
              return (
                <label key={key} htmlFor={id} className={radioCardClass}>
                  <input
                    id={id}
                    type="radio"
                    name="interest-radio"
                    value={key}
                    checked={interestKey === key}
                    onChange={() => selectInterest(key)}
                    className="mt-1 h-5 w-5 shrink-0 border-2 border-neutral-300 text-brand-navy focus:ring-2 focus:ring-brand-navy/30 focus:ring-offset-2"
                  />
                  <span className="pt-0.5">
                    <span className="block text-[15px] font-medium leading-snug text-[#222] sm:text-base">
                      {tInterest(key)}
                    </span>
                    {isQuote && (
                      <span className="mt-1.5 block text-sm leading-snug text-neutral-500">
                        {t("quoteHint")}
                      </span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>

          <div className="mt-4">
            <label htmlFor="epik-interest-investor" className={investorCardClass}>
              <input
                id="epik-interest-investor"
                type="radio"
                name="interest-radio"
                value="ependytika"
                checked={interestKey === "ependytika"}
                onChange={() => selectInterest("ependytika")}
                className="mt-1 h-5 w-5 shrink-0 border-2 border-neutral-300 text-brand-navy focus:ring-2 focus:ring-brand-navy/30 focus:ring-offset-2"
              />
              <span className="pt-0.5 text-[15px] font-medium leading-snug text-[#222] sm:text-base">
                {tInterest("ependytika")}
              </span>
            </label>
          </div>
        </fieldset>

        {showInvestorPrograms && (
          <div
            className="mt-6 rounded-lg border border-brand-navy/15 bg-brand-navy/[0.04] p-5 sm:p-6"
            role="group"
            aria-labelledby="epik-investor-program-heading"
          >
            <h4
              id="epik-investor-program-heading"
              className="font-heading text-base font-semibold text-brand-navy sm:text-lg"
            >
              {t("investorHeading")}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
              {t("investorHint")}
            </p>
            <div className="mt-4 space-y-3">
              {INVESTOR_KEYS.map((program) => {
                const pid = `epik-investor-${program.step}`;
                return (
                  <label
                    key={program.key}
                    htmlFor={pid}
                    className="flex cursor-pointer items-start gap-3 rounded-md border border-neutral-200/90 bg-white px-3 py-3 transition hover:border-brand-navy/30 has-checked:border-brand-navy has-checked:bg-brand-navy/5 sm:px-4"
                  >
                    <input
                      id={pid}
                      type="radio"
                      name="investor-program-radio"
                      value={program.key}
                      checked={investorKey === program.key}
                      onChange={() => setInvestorKey(program.key)}
                      className="mt-0.5 h-4 w-4 shrink-0 border-neutral-300 text-brand-navy focus:ring-2 focus:ring-brand-navy/30"
                    />
                    <span className="text-sm font-medium leading-snug text-[#222] sm:text-[15px]">
                      <span className="mr-2 font-semibold text-brand-gold">{program.step}.</span>
                      {tPrograms(`${program.key}.title`)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <div>
        <label htmlFor="epik-message" className="mb-2.5 block text-md font-large text-[#141414]">
          {t("message")}
        </label>
        <textarea
          id="epik-message"
          name="message"
          rows={4}
          required
          placeholder={t("messagePlaceholder")}
          className={`${inputClass} min-h-[120px] resize-y`}
        />
      </div>

      <section
        aria-labelledby="epik-terms-heading"
        className="rounded-lg border-2 border-amber-300/70 bg-linear-to-b from-amber-50/90 to-[#fffdf8] p-6 shadow-md ring-1 ring-amber-200/40 sm:p-8"
      >
        <div className="border-b border-amber-200/80 pb-5 sm:pb-6">
          <h3
            id="epik-terms-heading"
            className="font-heading text-xl font-semibold tracking-tight text-[#7c5c12] sm:text-2xl"
          >
            {t("acceptHeading")}
          </h3>
          <p
            className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-[15px] [&_strong]:font-semibold [&_strong]:text-[#5c430e]"
            dangerouslySetInnerHTML={{ __html: t.raw("acceptBody") }}
          />
        </div>
        <div className="mt-6 rounded-md border border-amber-200/90 bg-white/90 p-4 sm:p-5">
          <label htmlFor="epik-terms" className="flex cursor-pointer items-start gap-4">
            <input
              id="epik-terms"
              type="checkbox"
              name="terms"
              required
              className="mt-1 h-5 w-5 shrink-0 rounded border-2 border-amber-400/80 text-amber-600 focus:ring-2 focus:ring-amber-500/40 focus:ring-offset-2"
            />
            <span className="text-[15px] leading-relaxed text-neutral-800 sm:text-base">
              {t("acceptCheckboxBefore")}{" "}
              <Link
                href="/oroi-xrisis"
                className="font-semibold text-brand-navy underline decoration-2 underline-offset-[3px] transition hover:text-brand-navy-dark hover:decoration-brand-navy-dark"
              >
                {t("termsLink")}
              </Link>
              <span className="font-semibold text-red-600"> *</span>
            </span>
          </label>
        </div>
      </section>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-brand-navy px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-brand-navy-dark hover:shadow enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 md:w-auto md:min-w-[200px]"
        >
          <span>{submitting ? t("submitting") : t("submit")}</span>
          <svg className="h-4 w-4" viewBox="0 0 128 128" aria-hidden>
            <path
              fill="currentColor"
              d="M44 108a3.988 3.988 0 0 1-2.828-1.172 3.997 3.997 0 0 1 0-5.656L78.344 64 41.172 26.828c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l40 40a3.997 3.997 0 0 1 0 5.656l-40 40A3.988 3.988 0 0 1 44 108z"
            />
          </svg>
        </button>
      </div>

      {error && (
        <p className="text-center text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      {sent && (
        <p className="text-center text-sm text-green-700" role="status">
          {t("success")}
        </p>
      )}
    </form>
  );
}
