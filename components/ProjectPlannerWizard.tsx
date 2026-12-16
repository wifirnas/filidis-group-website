"use client";

import { Link } from "@/i18n/navigation";
import { createEventId, hasAnalyticsConsent, pushToDataLayer } from "@/lib/analytics";
import {
  WIZARD_AREA_KEYS,
  WIZARD_BUDGET_KEYS,
  WIZARD_PANEL_IMAGE,
  WIZARD_PHOTOS_KEYS,
  WIZARD_SERVICE_IMAGES,
  WIZARD_SERVICE_KEYS,
  WIZARD_SIZE_KEYS,
  WIZARD_STEP_COUNT,
  WIZARD_TIMELINE_KEYS,
  type WizardAreaKey,
  type WizardBudgetKey,
  type WizardPhotosKey,
  type WizardServiceKey,
  type WizardSizeKey,
  type WizardTimelineKey,
} from "@/lib/project-wizard";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-sm text-[#333] outline-none transition placeholder:text-neutral-400 focus:border-brand-navy focus:ring-1 focus:ring-brand-navy/20";

const btnPrimary =
  "inline-flex min-w-[160px] items-center justify-center gap-2 rounded-md bg-brand-gold px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-gold-dark hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60";

const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-6 py-3.5 text-sm font-medium text-neutral-600 transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-40";

export type ProjectPlannerWizardProps = {
  initialServiceKey?: WizardServiceKey | "";
  initialAreaKey?: WizardAreaKey | "";
};

export function ProjectPlannerWizard({
  initialServiceKey = "",
  initialAreaKey = "",
}: ProjectPlannerWizardProps) {
  const t = useTranslations("projectWizard");

  const [step, setStep] = useState(1);
  const [service, setService] = useState<WizardServiceKey | "">(initialServiceKey);
  const [size, setSize] = useState<WizardSizeKey | "">("");
  const [timeline, setTimeline] = useState<WizardTimelineKey | "">("");
  const [photos, setPhotos] = useState<WizardPhotosKey | "">("");
  const [budget, setBudget] = useState<WizardBudgetKey | "">("");
  const [area, setArea] = useState<WizardAreaKey | "">(initialAreaKey);
  const [areaOther, setAreaOther] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  function labelService(key: WizardServiceKey) {
    return t(`services.${key}`);
  }
  function labelSize(key: WizardSizeKey) {
    return t(`sizes.${key}`);
  }
  function labelTimeline(key: WizardTimelineKey) {
    return t(`timelines.${key}`);
  }
  function labelPhotos(key: WizardPhotosKey) {
    return t(`photos.${key}`);
  }
  function labelBudget(key: WizardBudgetKey) {
    return t(`budgets.${key}`);
  }
  function labelArea(key: WizardAreaKey) {
    return t(`areas.${key}`);
  }

  function canAdvance(): boolean {
    switch (step) {
      case 1:
        return Boolean(service);
      case 2:
        return Boolean(size);
      case 3:
        return Boolean(timeline);
      case 4:
        return Boolean(photos);
      case 5:
        return Boolean(budget);
      case 6:
        return Boolean(area) && (area !== "other" || areaOther.trim().length > 0);
      default:
        return true;
    }
  }

  function goNext() {
    setError(null);
    if (!canAdvance()) {
      setError(t("errSelectOption"));
      return;
    }
    setStep((s) => Math.min(WIZARD_STEP_COUNT, s + 1));
  }

  function goBack() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const fd = new FormData(form);

    if (!service || !size || !timeline || !photos || !budget || !area) {
      setError(t("errIncomplete"));
      return;
    }
    if (area === "other" && !areaOther.trim()) {
      setError(t("errAreaOther"));
      return;
    }

    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const note = String(fd.get("note") ?? "").trim();
    const website = String(fd.get("website") ?? "");

    if (!name || !email || !phone) {
      setError(t("errContactRequired"));
      return;
    }

    const areaLabel = labelArea(area);
    const eventId = createEventId();

    const payload = {
      source: "wizard" as const,
      name,
      email,
      phone,
      website,
      interest: labelService(service),
      service: labelService(service),
      spaceType: "",
      sizeBand: labelSize(size),
      timeline: labelTimeline(timeline),
      photos: labelPhotos(photos),
      budgetBand: labelBudget(budget),
      area: areaLabel,
      areaOther: area === "other" ? areaOther.trim() : "",
      note,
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
        form_name: "project_wizard",
        interest: payload.interest,
        size_band: size,
        timeline,
        budget_band: budget,
        area,
        event_id: eventId,
      });
    } catch {
      setError(t("errNetwork"));
    } finally {
      setSubmitting(false);
    }
  }

  const summaryParts: string[] = [];
  if (service) summaryParts.push(labelService(service));
  if (size) summaryParts.push(labelSize(size));
  if (timeline) summaryParts.push(`${t("summary.timelinePrefix")}: ${labelTimeline(timeline)}`);
  if (budget) summaryParts.push(labelBudget(budget));
  if (area) {
    summaryParts.push(area === "other" && areaOther.trim() ? areaOther.trim() : labelArea(area));
  }

  const privacyNote = (
    <p className="mt-6 flex items-center justify-center gap-2 text-center text-[11px] leading-relaxed text-neutral-400 sm:justify-start sm:text-left">
      <svg className="h-3.5 w-3.5 shrink-0 text-neutral-400" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span>{t("privacyNote")}</span>
    </p>
  );

  const navButtons = (
    <div className="mt-auto flex flex-col-reverse gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
      <button type="button" onClick={goBack} disabled={step === 1} className={btnSecondary}>
        <svg className="h-4 w-4" viewBox="0 0 128 128" aria-hidden>
          <path
            fill="currentColor"
            d="M84 108a3.988 3.988 0 0 1-2.828-1.172l-40-40a3.997 3.997 0 0 1 0-5.656l40-40c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656L49.656 64l37.172 37.172a3.997 3.997 0 0 1 0 5.656A3.988 3.988 0 0 1 84 108z"
          />
        </svg>
        {t("back")}
      </button>
      {step < WIZARD_STEP_COUNT ? (
        <button type="button" onClick={goNext} className={btnPrimary}>
          {t("next")}
          <svg className="h-4 w-4" viewBox="0 0 128 128" aria-hidden>
            <path
              fill="currentColor"
              d="M44 108a3.988 3.988 0 0 1-2.828-1.172 3.997 3.997 0 0 1 0-5.656L78.344 64 41.172 26.828c-1.563-1.563-1.563-4.094 0-5.656s4.094-1.563 5.656 0l40 40a3.997 3.997 0 0 1 0 5.656l-40 40A3.988 3.988 0 0 1 44 108z"
            />
          </svg>
        </button>
      ) : null}
    </div>
  );

  const successContent = (
    <div className="mx-auto max-w-lg space-y-8 px-5 py-10 text-center sm:px-8 sm:py-12" role="status">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <h2
          className="font-heading text-2xl font-semibold text-brand-navy sm:text-3xl"
          style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
        >
          {t("successTitle")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">{t("successBody")}</p>
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white px-6 py-7 text-left shadow-sm">
        <h3 className="font-heading text-lg font-semibold text-brand-navy">{t("nextStepsTitle")}</h3>
        <ol className="mt-4 space-y-3">
          {([1, 2, 3, 4] as const).map((n) => (
            <li key={n} className="flex gap-3 text-sm text-neutral-700 sm:text-[15px]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-semibold text-white">
                {n}
              </span>
              <span className="pt-0.5">{t(`nextSteps.${n}`)}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="text-sm text-neutral-600">
        {t("successContactPrompt")}{" "}
        <Link href="/epikoinonia" className="font-medium text-brand-navy underline underline-offset-2">
          {t("successContactLink")}
        </Link>
      </p>
    </div>
  );

  const wizardBody = sent ? (
    successContent
  ) : (
    <div className="flex h-full flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-9 lg:py-9">
      <WizardProgress
        step={step}
        total={WIZARD_STEP_COUNT}
        label={t("stepOf", { current: step, total: WIZARD_STEP_COUNT })}
        ariaLabel={t("progressAria")}
      />

      {summaryParts.length > 0 && step > 1 && (
        <ProjectSummary
          title={t("summary.title")}
          parts={summaryParts}
          open={summaryOpen}
          onToggle={() => setSummaryOpen((o) => !o)}
          showLabel={t("summary.show")}
          hideLabel={t("summary.hide")}
        />
      )}

      {step < WIZARD_STEP_COUNT ? (
        <div key={step} className="mt-7 flex flex-1 flex-col space-y-5">
          <div>
            <h2
              className="text-[1.35rem] font-semibold tracking-tight text-[#0f1a3a] sm:text-[1.65rem]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t(`steps.${step}.title`)}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">{t(`steps.${step}.hint`)}</p>
          </div>

          {step === 1 && (
            <ServiceOptionGrid
              value={service}
              onChange={setService}
              labelFn={(k) => labelService(k)}
              descFn={(k) => t(`serviceDescriptions.${k}`)}
            />
          )}
          {step === 2 && (
            <ChoiceOptionGrid
              name="size"
              keys={WIZARD_SIZE_KEYS}
              value={size}
              onChange={(v) => setSize(v as WizardSizeKey)}
              labelFn={(k) => labelSize(k as WizardSizeKey)}
            />
          )}
          {step === 3 && (
            <ChoiceOptionGrid
              name="timeline"
              keys={WIZARD_TIMELINE_KEYS}
              value={timeline}
              onChange={(v) => setTimeline(v as WizardTimelineKey)}
              labelFn={(k) => labelTimeline(k as WizardTimelineKey)}
            />
          )}
          {step === 4 && (
            <ChoiceOptionGrid
              name="photos"
              keys={WIZARD_PHOTOS_KEYS}
              value={photos}
              onChange={(v) => setPhotos(v as WizardPhotosKey)}
              labelFn={(k) => labelPhotos(k as WizardPhotosKey)}
            />
          )}
          {step === 5 && (
            <ChoiceOptionGrid
              name="budget"
              keys={WIZARD_BUDGET_KEYS}
              value={budget}
              onChange={(v) => setBudget(v as WizardBudgetKey)}
              labelFn={(k) => labelBudget(k as WizardBudgetKey)}
            />
          )}
          {step === 6 && (
            <div className="space-y-4">
              <ChoiceOptionGrid
                name="area"
                keys={WIZARD_AREA_KEYS}
                value={area}
                onChange={(v) => setArea(v as WizardAreaKey)}
                labelFn={(k) => labelArea(k as WizardAreaKey)}
              />
              {area === "other" && (
                <div>
                  <label htmlFor="wizard-area-other" className="mb-2 block text-sm font-medium text-[#141414]">
                    {t("areaOtherLabel")}
                  </label>
                  <input
                    id="wizard-area-other"
                    type="text"
                    value={areaOther}
                    onChange={(e) => setAreaOther(e.target.value)}
                    className={inputClass}
                    autoComplete="address-level2"
                  />
                </div>
              )}
            </div>
          )}

          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          {navButtons}
          {privacyNote}
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
          <div>
            <h2
              className="font-heading text-xl font-semibold tracking-tight text-brand-navy sm:text-2xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("steps.7.title")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t("steps.7.hint")}</p>
          </div>

          <div className="rounded-xl border border-brand-navy/12 bg-[#f4f6fb]/80 px-5 py-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-navy/70">{t("submitInfoTitle")}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t("submitInfoBody")}</p>
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="absolute h-0 w-0 overflow-hidden opacity-0"
            aria-hidden
          />

          <div>
            <label htmlFor="wizard-name" className="mb-2 block text-sm font-medium text-[#141414]">
              {t("name")} <span className="text-red-600">*</span>
            </label>
            <input id="wizard-name" name="name" type="text" required className={inputClass} autoComplete="name" />
          </div>

          <div>
            <label htmlFor="wizard-phone" className="mb-2 block text-sm font-medium text-[#141414]">
              {t("phone")} <span className="text-red-600">*</span>
            </label>
            <input
              id="wizard-phone"
              name="phone"
              type="tel"
              required
              className={inputClass}
              autoComplete="tel"
              pattern="[0-9()\s#&+*\-=.]+"
              title={t("phoneTitle")}
            />
          </div>

          <div>
            <label htmlFor="wizard-email" className="mb-2 block text-sm font-medium text-[#141414]">
              {t("email")} <span className="text-red-600">*</span>
            </label>
            <input
              id="wizard-email"
              name="email"
              type="email"
              required
              className={inputClass}
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="wizard-note" className="mb-2 block text-sm font-medium text-[#141414]">
              {t("note")}
            </label>
            <textarea
              id="wizard-note"
              name="note"
              rows={3}
              placeholder={t("notePlaceholder")}
              className={`${inputClass} min-h-[90px] resize-y`}
            />
          </div>

          <div className="rounded-md border border-amber-200/90 bg-amber-50/50 p-4">
            <label htmlFor="wizard-terms" className="flex cursor-pointer items-start gap-3">
              <input
                id="wizard-terms"
                type="checkbox"
                name="terms"
                required
                className="mt-1 h-5 w-5 shrink-0 rounded border-2 border-amber-400/80 text-amber-600 focus:ring-2 focus:ring-amber-500/40"
              />
              <span className="text-sm leading-relaxed text-neutral-800">
                {t("acceptCheckboxBefore")}{" "}
                <Link
                  href="/oroi-xrisis"
                  className="font-semibold text-brand-navy underline decoration-2 underline-offset-[3px]"
                >
                  {t("termsLink")}
                </Link>
                <span className="font-semibold text-red-600"> *</span>
              </span>
            </label>
          </div>

          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
            <button type="button" onClick={goBack} className={btnSecondary}>
              <svg className="h-4 w-4" viewBox="0 0 128 128" aria-hidden>
                <path
                  fill="currentColor"
                  d="M84 108a3.988 3.988 0 0 1-2.828-1.172l-40-40a3.997 3.997 0 0 1 0-5.656l40-40c1.563-1.563 4.094-1.563 5.656 0s1.563 4.094 0 5.656L49.656 64l37.172 37.172a3.997 3.997 0 0 1 0 5.656A3.988 3.988 0 0 1 84 108z"
                />
              </svg>
              {t("back")}
            </button>
            <button type="submit" disabled={submitting} className={btnPrimary}>
              {submitting ? t("submitting") : t("submit")}
            </button>
          </div>
          {privacyNote}
        </form>
      )}
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-[1400px] overflow-hidden rounded-2xl bg-white shadow-[0_25px_60px_-18px_rgba(4,18,77,0.4)] ring-1 ring-black/5">
      {/* Mobile banner */}
      {!sent && (
        <div className="relative h-[148px] overflow-hidden sm:h-40 lg:hidden">
          <Image
            src={WIZARD_PANEL_IMAGE}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/40 to-black/20" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
            <p
              className="text-base font-medium leading-snug sm:text-lg"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {t("leftPanel.tagline")}
            </p>
            <p className="mt-1.5 text-[10px] font-semibold tracking-[0.18em] text-white/80">
              {t("leftPanel.pillars")}
            </p>
          </div>
        </div>
      )}

      <div className={sent ? "" : "lg:grid lg:grid-cols-[0.92fr_1.28fr] xl:grid-cols-[0.88fr_1.32fr]"}>
        {/* Desktop left panel */}
        {!sent && (
          <div className="relative hidden min-h-full lg:block">
            <div className="absolute inset-0">
              <Image
                src={WIZARD_PANEL_IMAGE}
                alt=""
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width:1023px) 0px, 40vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/35 to-black/15" />
            </div>
            <div className="relative flex h-full min-h-[680px] flex-col justify-end p-8 text-white xl:p-10">
              <p
                className="max-w-[14ch] text-[1.65rem] font-medium leading-[1.25] xl:text-[1.9rem]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {t("leftPanel.tagline")}
              </p>
              <p className="mt-5 text-[11px] font-semibold tracking-[0.22em] text-white/85">
                {t("leftPanel.pillars")}
              </p>
              <p className="mt-8 max-w-[26ch] text-[13px] italic leading-relaxed text-white/70">
                «{t("leftPanel.quote")}»
              </p>
            </div>
          </div>
        )}

        <div className="min-w-0 bg-white">{wizardBody}</div>
      </div>
    </div>
  );
}

function WizardProgress({
  step,
  total,
  label,
  ariaLabel,
}: {
  step: number;
  total: number;
  label: string;
  ariaLabel: string;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
      <span className="shrink-0 text-sm font-medium text-neutral-500">{label}</span>
      <div
        className="flex flex-1 items-center gap-1.5"
        role="progressbar"
        aria-valuenow={step}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={ariaLabel}
      >
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          return (
            <span
              key={n}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                current ? "bg-brand-gold" : done ? "bg-brand-gold/70" : "bg-neutral-200"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

function ProjectSummary({
  title,
  parts,
  open,
  onToggle,
  showLabel,
  hideLabel,
}: {
  title: string;
  parts: string[];
  open: boolean;
  onToggle: () => void;
  showLabel: string;
  hideLabel: string;
}) {
  return (
    <div className="mt-4 rounded-lg border border-brand-navy/10 bg-[#f7f8fb] px-3.5 py-2.5">
      <div className="hidden items-baseline gap-2 lg:flex">
        <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-brand-navy/70">{title}</span>
        <span className="truncate text-sm text-neutral-600">{parts.join(" · ")}</span>
      </div>
      <div className="lg:hidden">
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-2 text-left text-xs font-semibold uppercase tracking-wider text-brand-navy/70"
          aria-expanded={open}
        >
          <span>{title}</span>
          <span className="normal-case tracking-normal text-neutral-500">{open ? hideLabel : showLabel}</span>
        </button>
        {open && <p className="mt-2 text-sm leading-relaxed text-neutral-600">{parts.join(" · ")}</p>}
      </div>
    </div>
  );
}

function CheckBadge() {
  return (
    <span className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-brand-navy text-white shadow-sm">
      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ServiceIcon({ service }: { service: WizardServiceKey }) {
  const cls = "h-5 w-5 shrink-0 text-brand-gold";
  switch (service) {
    case "anakainisi":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 20V9.5L12 4l8 5.5V20" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9 20v-6h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case "kouzina":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="4" y="7" width="16" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M4 11h16M8 7V5M12 7V4M16 7V5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "mpaniou":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 10V8a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M4 12h16v2a5 5 0 01-5 5H9a5 5 0 01-5-5v-2z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7 19v1.5M17 19v1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "epaggelmatikos":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="8" width="18" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3 13h18" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "airbnb":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 20c-2.5-2.8-7-5.2-7-10a4 4 0 018 0c0-2.2 1.8-4 4-4a4 4 0 010 8c0 4.8-4.5 7.2-5 10z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="6.5" cy="12" r="1.4" fill="currentColor" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" />
          <circle cx="17.5" cy="12" r="1.4" fill="currentColor" />
        </svg>
      );
  }
}

function ServiceOptionGrid({
  value,
  onChange,
  labelFn,
  descFn,
}: {
  value: WizardServiceKey | "";
  onChange: (v: WizardServiceKey) => void;
  labelFn: (k: WizardServiceKey) => string;
  descFn: (k: WizardServiceKey) => string;
}) {
  return (
    <fieldset className="border-0 p-0">
      <legend className="sr-only">service</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
        {WIZARD_SERVICE_KEYS.map((key) => {
          const id = `wizard-service-${key}`;
          const selected = value === key;
          return (
            <label
              key={key}
              htmlFor={id}
              className={`group relative cursor-pointer overflow-hidden rounded-lg border bg-white transition duration-200 has-focus-visible:ring-2 has-focus-visible:ring-brand-gold/45 has-focus-visible:ring-offset-2 hover:border-neutral-300 hover:shadow-sm ${
                selected
                  ? "border-brand-gold shadow-[0_0_0_1px_rgba(201,169,98,0.35)]"
                  : "border-neutral-200"
              }`}
            >
              <input
                id={id}
                type="radio"
                name="service"
                value={key}
                checked={selected}
                onChange={() => onChange(key)}
                className="sr-only"
              />
              <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                <Image
                  src={WIZARD_SERVICE_IMAGES[key]}
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width:640px) 100vw, (max-width:1023px) 50vw, 260px"
                />
                {selected && <CheckBadge />}
              </div>
              <div className="flex items-start gap-2.5 px-3 py-2.5">
                <span className="mt-0.5">
                  <ServiceIcon service={key} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold leading-snug text-[#1a1a1a] sm:text-sm">
                    {labelFn(key)}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-snug text-neutral-500">
                    {descFn(key)}
                  </span>
                </span>
              </div>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function ChoiceOptionGrid({
  name,
  keys,
  value,
  onChange,
  labelFn,
}: {
  name: string;
  keys: readonly string[];
  value: string;
  onChange: (v: string) => void;
  labelFn: (k: string) => string;
}) {
  return (
    <fieldset className="border-0 p-0">
      <legend className="sr-only">{name}</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {keys.map((key) => {
          const id = `wizard-${name}-${key}`;
          const selected = value === key;
          return (
            <label
              key={key}
              htmlFor={id}
              className={`relative flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-4 shadow-sm transition duration-200 has-focus-visible:ring-2 has-focus-visible:ring-brand-gold/50 has-focus-visible:ring-offset-2 hover:border-brand-navy/30 hover:shadow-md ${
                selected
                  ? "border-brand-gold bg-brand-gold/5 shadow-md"
                  : "border-neutral-200/90 bg-white"
              }`}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={key}
                checked={selected}
                onChange={() => onChange(key)}
                className="sr-only"
              />
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  selected ? "border-brand-gold bg-brand-gold" : "border-neutral-300 bg-white"
                }`}
                aria-hidden
              >
                {selected && (
                  <svg className="h-3 w-3 text-[#1a1508]" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="text-[15px] font-medium leading-snug text-[#222]">{labelFn(key)}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
