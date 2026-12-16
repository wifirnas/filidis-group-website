import { TrackedContactLink } from "@/components/TrackedContactLink";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { Link } from "@/i18n/navigation";
import { SHOWCASE_PROJECTS, SITE, type ProjectLifecycleStatus } from "@/lib/site";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

const FONT = { fontFamily: "var(--font-montserrat), system-ui, sans-serif" } as const;

type Props = {
  /** Showcase project id (lib/site.ts) — used for the status badge */
  projectId: string;
  /** i18n namespace, e.g. "projects.marousi" */
  namespace: string;
  /**
   * Current works stage for in-progress projects — index into `projects.ui.progress.steps`.
   * Leave undefined to hide the progress timeline.
   */
  currentStage?: number;
};

/**
 * Header, key facts, description and sticky scope + CTA card for a project detail page.
 * Reads from the project namespace: heading, subtitle, spec*Value, paragraphs, bulletPoints.
 */
export async function ProjectOverview({ projectId, namespace, currentStage }: Props) {
  const t = await getTranslations(namespace);
  const tUi = await getTranslations("projects.ui");
  const tCommon = await getTranslations("common");
  const tStatus = await getTranslations("projectStatus");

  const status: ProjectLifecycleStatus =
    SHOWCASE_PROJECTS.find((p) => p.id === projectId)?.status ?? "completed";
  const isCompleted = status === "completed";

  const paragraphs = t.has("paragraphs") ? (t.raw("paragraphs") as string[]) : [];
  const [leadParagraph, ...restParagraphs] = paragraphs;
  const bulletPoints = t.has("bulletPoints") ? (t.raw("bulletPoints") as string[]) : [];
  const progressSteps = tUi.raw("progress.steps") as string[];
  const showProgress = !isCompleted && currentStage !== undefined && progressSteps.length > 0;
  const primaryPhone = SITE.phones[0];

  const scopeTitle = t.has("scopeTitle")
    ? t("scopeTitle")
    : isCompleted
      ? tUi("scopeTitleCompleted")
      : tUi("scopeTitle");

  const badgeLabel = isCompleted
    ? tStatus("completed")
    : status === "completing_soon"
      ? tStatus("completingSoon")
      : tStatus("inProgress");

  const stats = [
    { key: "specSizeValue", icon: <IconMaximize />, label: tUi("specs.size") },
    { key: "specFloorValue", icon: <IconLayers />, label: tUi("specs.floor") },
    { key: "specYearBuiltValue", icon: <IconCalendar />, label: tUi("specs.yearBuilt") },
    { key: "specPropertyTypeValue", icon: <IconHouse />, label: tUi("specs.propertyType") },
    { key: "specProjectValue", icon: <IconSquare />, label: tUi("specs.project") },
  ]
    .filter((s) => t.has(s.key))
    .map((s) => ({ ...s, value: t(s.key) }));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Link
        href="/erga"
        className="inline-flex items-center gap-1 text-sm font-normal text-[#555] transition hover:text-brand-navy"
        style={FONT}
      >
        <span aria-hidden>←</span>
        <span>{tCommon("seeAllProjects")}</span>
      </Link>

      {/* Header */}
      <header className="mt-6">
        <span className="inline-flex items-center gap-2 rounded-md bg-brand-gold px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#1a1508]">
          {isCompleted ? (
            <IconCheck className="h-3 w-3" />
          ) : (
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#1a1508]/40 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1a1508]" />
            </span>
          )}
          {badgeLabel}
        </span>

        <h1
          className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#1a1a1a] sm:text-[2rem] lg:text-[2.25rem]"
          style={FONT}
        >
          {t("heading")}
        </h1>

        {t.has("subtitle") && (
          <p className="mt-3 flex items-center gap-2 text-base text-[#4a4f63]" style={FONT}>
            <IconMapPin className="h-4 w-4 shrink-0 text-brand-gold-dark" />
            <span>{t("subtitle")}</span>
          </p>
        )}
      </header>

      {/* Key facts */}
      {stats.length > 0 && (
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <div
              key={s.key}
              className={`h-full ${
                i === stats.length - 1 && stats.length % 2 === 1 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="h-full">
                <StatTile icon={s.icon} label={s.label} value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      )}

      {/* Description + sticky side card */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
        <div className="min-w-0 space-y-12">
          {paragraphs.length > 0 && (
            <section className="space-y-6">
              <BlockTitle>{tUi("description")}</BlockTitle>
              <div className="space-y-5 text-[15px] leading-[1.8] text-[#3d3d3d]" style={FONT}>
                {leadParagraph && (
                  <p className="text-[17px] font-medium leading-[1.75] text-[#1f2433] sm:text-lg">
                    {leadParagraph}
                  </p>
                )}
                {restParagraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            </section>
          )}

          {showProgress && (
            <section className="space-y-6 rounded-2xl bg-white/60 p-5 ring-1 ring-black/5 sm:p-7">
              <div className="space-y-3">
                <BlockTitle>{tUi("progress.title")}</BlockTitle>
                <p className="text-sm text-[#666]" style={FONT}>
                  {tUi("progress.intro")}
                </p>
              </div>
              <ProgressTimeline
                steps={progressSteps}
                current={Math.min(Math.max(currentStage ?? 0, 0), progressSteps.length - 1)}
                labels={{
                  done: tUi("progress.done"),
                  current: tUi("progress.current"),
                  upcoming: tUi("progress.upcoming"),
                }}
              />
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-20px_rgba(4,18,77,0.35)] ring-1 ring-black/5">
            {bulletPoints.length > 0 && (
              <div className="p-6 sm:p-7">
                <h2 className="text-base font-bold text-brand-navy sm:text-lg" style={FONT}>
                  {scopeTitle}
                </h2>
                <ul className="mt-5 space-y-3.5" style={FONT}>
                  {bulletPoints.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#333] sm:text-[15px]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold-dark">
                        <IconCheck className="h-3 w-3" />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-brand-navy p-6 text-white sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold" style={FONT}>
                {tUi("projectCta.eyebrow")}
              </p>
              <p className="mt-2 text-xl font-semibold leading-snug" style={FONT}>
                {tUi("projectCta.title")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/75" style={FONT}>
                {tUi("projectCta.text")}
              </p>
              <TrackedContactLink
                href="/ektimisi"
                location="cta"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gold px-5 py-3 text-sm font-semibold text-[#1a1508] transition hover:bg-brand-gold-dark hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                style={FONT}
              >
                {tUi("projectCta.button")}
                <IconArrowRight />
              </TrackedContactLink>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-white/70" style={FONT}>
                <span>{tUi("projectCta.phoneLabel")}</span>
                <TrackedPhoneLink
                  phone={primaryPhone}
                  location="contact"
                  className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-brand-gold"
                >
                  <IconPhone />
                  {primaryPhone}
                </TrackedPhoneLink>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

/** Small heading with a gold underline accent */
function BlockTitle({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-2.5">
      <h2 className="text-lg font-bold text-brand-navy sm:text-xl" style={FONT}>
        {children}
      </h2>
      <span className="block h-0.5 w-10 rounded-full bg-brand-gold" aria-hidden />
    </div>
  );
}

function StatTile({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex h-full flex-col items-start gap-3 rounded-xl bg-white px-4 py-4 shadow-[0_8px_24px_-14px_rgba(4,18,77,0.25)] ring-1 ring-black/5 sm:px-5 sm:py-5">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy/[0.06] text-brand-gold-dark"
        aria-hidden
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7a7a7a]" style={FONT}>
          {label}
        </p>
        <p className="mt-0.5 text-[15px] font-bold leading-snug text-brand-navy sm:text-lg" style={FONT}>
          {value}
        </p>
      </div>
    </div>
  );
}

function ProgressTimeline({
  steps,
  current,
  labels,
}: {
  steps: string[];
  current: number;
  labels: { done: string; current: string; upcoming: string };
}) {
  const pct = steps.length > 1 ? (current / (steps.length - 1)) * 100 : 0;

  return (
    <div className="space-y-5">
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-[#dcdcdc]"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={current + 1}
        aria-valuetext={`${steps[current]} — ${labels.current}`}
      >
        <div className="h-full rounded-full bg-brand-gold" style={{ width: `${Math.max(pct, 6)}%` }} />
      </div>

      <ol className="grid gap-x-4 gap-y-5 sm:grid-cols-3" style={FONT}>
        {steps.map((step, i) => {
          const state = i < current ? "done" : i === current ? "current" : "upcoming";
          return (
            <li key={step} className="flex items-start gap-3">
              <span
                className={
                  state === "done"
                    ? "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-gold text-white"
                    : state === "current"
                      ? "relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-navy text-white ring-4 ring-brand-gold/35"
                      : "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#cfcfcf] bg-white text-[11px] font-semibold text-[#9a9a9a]"
                }
                aria-hidden
              >
                {state === "done" ? (
                  <IconCheck className="h-3.5 w-3.5" />
                ) : state === "current" ? (
                  <span className="h-2 w-2 rounded-full bg-brand-gold motion-safe:animate-pulse" />
                ) : (
                  i + 1
                )}
              </span>
              <div className="min-w-0">
                <p
                  className={`text-sm leading-snug ${
                    state === "upcoming" ? "font-medium text-[#777]" : "font-semibold text-brand-navy"
                  }`}
                >
                  {step}
                </p>
                <p
                  className={`mt-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${
                    state === "done"
                      ? "text-brand-gold-dark"
                      : state === "current"
                        ? "text-brand-navy"
                        : "text-[#a5a5a5]"
                  }`}
                >
                  {labels[state]}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function IconSquare() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
    </svg>
  );
}

function IconMaximize() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 512 512" fill="currentColor" aria-hidden>
      <path d="M344 0H488c13.3 0 24 10.7 24 24V168c0 13.3-10.7 24-24 24s-24-10.7-24-24V77.3L177.3 384H280c13.3 0 24 10.7 24 24s-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V152c0-13.3 10.7-24 24-24s24 10.7 24 24v102.7L334.7 32H232c-13.3 0-24-10.7-24-24s10.7-24 24-24z" />
    </svg>
  );
}

function IconHouse() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 576 512" fill="currentColor" aria-hidden>
      <path d="M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 2.7-.2 5.4-.5 8.1V472c0 22.1-17.9 40-40 40H456c-1.1 0-2.2 0-3.3-.1-1.4 .1-2.8 .1-4.2 .1H416 392c-22.1 0-40-17.9-40-40V456 384c0-17.7-14.3-32-32-32H256c-17.7 0-32 14.3-32 32v72c0 22.1-17.9 40-40 40H48c-22.1 0-40-17.9-40-40V360c0-.9 0-1.9 .1-2.8V287.6H32c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z" />
    </svg>
  );
}

function IconLayers() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2 1 8l11 6 11-6-11-6Zm-8.6 9.9L1 13.2l11 6 11-6-2.4-1.3L12 16.6l-8.6-4.7Zm0 4.4L1 17.6l11 6 11-6-2.4-1.3L12 21l-8.6-4.7Z" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1Zm13 8H4v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9Z" />
    </svg>
  );
}

function IconMapPin({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 384 512" fill="currentColor" aria-hidden>
      <path d="M172.3 501.7C27 291.5 0 269.4 0 192 0 85.9 85.9 0 192 0s192 85.9 192 192c0 77.4-27 99.5-172.3 309.7-9.5 14.2-30.6 14.2-40.4 0zM192 128c-35.3 0-64 28.7-64 64s28.7 64 64 64 64-28.7 64-64-28.7-64-64-64z" />
    </svg>
  );
}

function IconCheck({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
      <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
