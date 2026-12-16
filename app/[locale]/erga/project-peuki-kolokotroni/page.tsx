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

const DIR = "/yliko/kolokotroni,peuki";

/** Ολοκληρωμένο έργο — φάκελος meta (σειρά: πιο δυνατές λήψεις πρώτα) */
const PEUKI_AFTER_PHOTO_SRCS = [
  25, 20, 23, 36, 9, 5, 13, 12, 15, 16, 17, 21, 22, 24, 2, 3, 8, 10, 1, 6, 11, 14, 18, 19, 4, 7,
  28, 27, 30, 31, 32, 33, 34, 35, 29,
].map((n) => `${DIR}/meta/${n}.webp`);

/** Πριν την ανακαίνιση — αρχικές φωτογραφίες */
const PEUKI_BEFORE_PHOTO_SRCS = [
  "main", 8, 6, 16, 13, 20, 12, 21, 7, 18, 10, 14, 1, 3, 19, 5, 11, 2, 17, 4, 9,
].map((n) => `${DIR}/${n}.webp`);

/** Ζεύγη Πριν / Μετά ανά χώρο (ίδια οπτική γωνία όπου είναι δυνατό) */
const ROOM_PAIRS = [
  { id: "kitchen", before: "6", after: "meta/20" },
  { id: "living", before: "8", after: "meta/6" },
  { id: "bathroom", before: "13", after: "meta/36" },
  { id: "stairs", before: "3", after: "meta/4" },
  { id: "bedroom", before: "7", after: "meta/30" },
  { id: "bedroom2", before: "18", after: "meta/32" },
  { id: "balcony", before: "2", after: "meta/27" },
  { id: "electrical", before: "9", after: "meta/29" },
] as const;

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Kolokotroni+Peuki+Athens&hl=el&t=m&z=15&output=embed&iwloc=near";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.peukiKolokotroni" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-peuki-kolokotroni",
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

export default async function PeukiKolokotroniProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projectJsonLd = (
    <ShowcaseProjectJsonLd projectId="peuki-kolokotroni-90" locale={locale} />
  );
  const t = await getTranslations("projects.peukiKolokotroni");
  const tUi = await getTranslations("projects.ui");
  const galleryAlts = t.raw("galleryAlts") as string[];
  const beforeGalleryAlts = t.raw("beforeGalleryAlts") as string[];

  const afterGalleryItems = PEUKI_AFTER_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? t("imageAlt"),
  }));

  const beforeGalleryItems = PEUKI_BEFORE_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: beforeGalleryAlts[i] ?? t("imageAlt"),
  }));

  const rooms: BeforeAfterRoom[] = ROOM_PAIRS.map((p) => ({
    id: p.id,
    title: t(`rooms.${p.id}.title`),
    caption: t(`rooms.${p.id}.caption`),
    beforeSrc: `${DIR}/${p.before}.webp`,
    afterSrc: `${DIR}/${p.after}.webp`,
  }));

  const transformationStats = t.raw("transformationStats") as { value: string; label: string }[];

  return (
    <SiteLayout mainClassName="site-main bg-gray-300">
      {projectJsonLd}
        <div className="pt-24 sm:pt-28 md:pt-[7.5rem]">
          <ProjectPropertyCarousel items={afterGalleryItems} />
        </div>

        <ProjectOverview projectId="peuki-kolokotroni-90" namespace="projects.peukiKolokotroni" />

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

        {afterGalleryItems.length > 0 && (
          <section className="border-t border-[#E0E0E0] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-[1400px] space-y-8">
              <SectionTitle>{t("afterPhotosTitle")}</SectionTitle>
              <ProjectDetailGallery
                items={afterGalleryItems}
                columnsClass="md:grid-cols-2 xl:grid-cols-3"
              />
            </div>
          </section>
        )}

        {beforeGalleryItems.length > 0 && (
          <section className="border-t border-[#E0E0E0] bg-neutral-100 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-[1400px] space-y-8">
              <SectionTitle>{t("beforePhotosTitle")}</SectionTitle>
              <ProjectDetailGallery
                items={beforeGalleryItems}
                columnsClass="md:grid-cols-2 xl:grid-cols-3"
              />
            </div>
          </section>
        )}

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

        <ProjectAreaLink projectId="peuki-kolokotroni-90" className="px-4 pb-10 sm:px-6 lg:px-8" />

        <SiteFooter />
    </SiteLayout>
  );
}
