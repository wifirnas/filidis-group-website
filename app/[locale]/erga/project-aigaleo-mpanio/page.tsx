import { BeforeAfterShowcase, type BeforeAfterRoom } from "@/components/BeforeAfterShowcase";
import { ProjectDetailGallery } from "@/components/ProjectDetailGallery";
import { ProjectPropertyCarousel } from "@/components/ProjectPropertyCarousel";
import { ProjectAreaLink } from "@/components/ProjectAreaLink";
import { ProjectOverview } from "@/components/ProjectOverview";
import { ShowcaseProjectJsonLd } from "@/components/ShowcaseProjectJsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { createPageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { ReactNode } from "react";

type Props = { params: Promise<{ locale: string }> };

const PROJECT_ID = "aigaleo-mpanio-4";
const NAMESPACE = "projects.aigaleoMpanio";
const DIR = "/yliko/aigaleo-mpanio";

/** Ολοκληρωμένο έργο */
const AFTER_PHOTO_SRCS = [`${DIR}/after1.jpg`, `${DIR}/after2.jpg`];

/** Πριν την ανακαίνιση */
const BEFORE_PHOTO_SRCS = [`${DIR}/before.jpg`];

/** Ζεύγη Πριν / Μετά (after1 = ίδια γωνία λήψης με το before) */
const ROOM_PAIRS = [
  { id: "overview", before: "before.jpg", after: "after1.jpg" },
  { id: "shower", before: "before.jpg", after: "after2.jpg" },
] as const;

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Aigaleo+Athens&hl=el&t=m&z=14&output=embed&iwloc=near";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: NAMESPACE });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-aigaleo-mpanio",
    locale,
  });
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2
      className="text-2xl font-semibold tracking-tight text-[#04124d] sm:text-[1.65rem]"
      style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
    >
      {children}
    </h2>
  );
}

export default async function AigaleoMpanioProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations(NAMESPACE);
  const tUi = await getTranslations("projects.ui");
  const galleryAlts = t.raw("galleryAlts") as string[];
  const beforeGalleryAlts = t.raw("beforeGalleryAlts") as string[];

  const afterGalleryItems = AFTER_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? t("imageAlt"),
  }));

  const beforeGalleryItems = BEFORE_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: beforeGalleryAlts[i] ?? t("imageAlt"),
  }));

  const rooms: BeforeAfterRoom[] = ROOM_PAIRS.map((p) => ({
    id: p.id,
    title: t(`rooms.${p.id}.title`),
    caption: t(`rooms.${p.id}.caption`),
    beforeSrc: `${DIR}/${p.before}`,
    afterSrc: `${DIR}/${p.after}`,
  }));

  const transformationStats = t.raw("transformationStats") as { value: string; label: string }[];

  return (
    <SiteLayout mainClassName="site-main bg-gray-300">
      <ShowcaseProjectJsonLd projectId={PROJECT_ID} locale={locale} />
      <div className="pt-24 sm:pt-28 md:pt-[7.5rem]">
        <ProjectPropertyCarousel items={afterGalleryItems} />
      </div>

      <ProjectOverview projectId={PROJECT_ID} namespace={NAMESPACE} />

      {/* Πριν / Μετά */}
      <section className="relative overflow-hidden border-t border-[#E0E0E0] bg-gradient-to-b from-white to-[#f4f1ea] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold-dark"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("beforeAfterEyebrow")}
            </p>
            <h2
              className="mt-3 text-3xl font-bold tracking-tight text-[#04124d] sm:text-[2.25rem]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("beforeAfterTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4a4f63] sm:text-lg">
              {t("beforeAfterIntro")}
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {transformationStats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[#04124d]/10 bg-white/80 px-4 py-4 shadow-sm backdrop-blur-sm"
              >
                <dt className="text-xs font-medium uppercase tracking-wide text-[#6b7086]">{s.label}</dt>
                <dd
                  className="mt-1 text-xl font-bold text-[#04124d] sm:text-2xl"
                  style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
                >
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 sm:mt-12">
            <BeforeAfterShowcase
              rooms={rooms}
              labels={{
                before: t("beforeLabel"),
                after: t("afterLabel"),
                dragHint: t("dragHint"),
                sliderLabel: t("sliderLabel"),
                roomsLabel: t("roomsLabel"),
                prev: t("prevRoom"),
                next: t("nextRoom"),
              }}
            />
          </div>
        </div>
      </section>

      {/* Μετά + Πριν σε μία γκαλερί (λίγες λήψεις) — πατώντας ανοίγει πλήρης προβολή */}
      <section className="border-t border-[#E0E0E0] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1400px] space-y-8">
          <SectionTitle>{tUi("photosTitle")}</SectionTitle>
          <ProjectDetailGallery
            items={[...afterGalleryItems, ...beforeGalleryItems]}
            columnsClass="md:grid-cols-3"
          />
        </div>
      </section>

      <section className="border-t border-[#E0E0E0] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1400px] space-y-6">
          <SectionTitle>{tUi("mapTitle")}</SectionTitle>
          <div className="overflow-hidden rounded-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
            <div className="relative aspect-[16/9] w-full min-h-[280px] bg-neutral-100">
              <iframe
                title={t("mapIframeTitle")}
                src={MAP_EMBED_URL}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <ProjectAreaLink projectId={PROJECT_ID} className="px-4 pb-10 sm:px-6 lg:px-8" />

      <SiteFooter />
    </SiteLayout>
  );
}
