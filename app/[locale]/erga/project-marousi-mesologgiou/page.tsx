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

const PROJECT_ID = "marousi-mesologgiou-112";
const PHOTO_DIR = "/yliko/Μεσολογγίου, Μαρούσι";

/**
 * Order grouped by room (must match `projects.marousi.galleryAlts`):
 * main · living 1,2,3,5,6 · hall 10,11,17 · kitchen 4,13,14,15 ·
 * bathrooms 7,9,12,16,20,21 · electrical 8 · bedrooms 18,19,22–26
 */
const PHOTO_FILES = [
  "main",
  "1", "2", "3", "5", "6",
  "10", "11", "17",
  "4", "13", "14", "15",
  "7", "9", "12", "16", "20", "21",
  "8",
  "18", "19", "22", "23", "24", "25", "26",
] as const;

const MAROUSI_PHOTO_SRCS = PHOTO_FILES.map((name) => `${PHOTO_DIR}/${name}.webp`);

/**
 * Current works stage — index into `projects.ui.progress.steps`.
 * 0 Ανάληψη & μελέτη · 1 Αποξηλώσεις · 2 Η/Μ · 3 Δάπεδα · 4 Κουζίνα & μπάνια · 5 Τελειώματα.
 * Update this number as the project advances.
 */
const CURRENT_STAGE = 1;

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Mesologgiou,+Marousi+151+22&hl=el&t=m&z=15&output=embed&iwloc=near";

const FONT = { fontFamily: "var(--font-montserrat), system-ui, sans-serif" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.marousi" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-marousi-mesologgiou",
    locale,
  });
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2
      className="text-2xl font-semibold tracking-tight text-brand-navy sm:text-[1.65rem]"
      style={FONT}
    >
      {children}
    </h2>
  );
}

export default async function MarousiMesologgiouProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projectJsonLd = <ShowcaseProjectJsonLd projectId={PROJECT_ID} locale={locale} />;
  const t = await getTranslations("projects.marousi");
  const tUi = await getTranslations("projects.ui");
  const galleryAlts = t.raw("galleryAlts") as string[];

  const photoItems = MAROUSI_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? t("imageAlt"),
  }));

  return (
    <SiteLayout mainClassName="site-main bg-gray-300">
      {projectJsonLd}
      <div className="pt-24 sm:pt-28 md:pt-[7.5rem]">
        <ProjectPropertyCarousel items={photoItems} />
      </div>

      <ProjectOverview projectId={PROJECT_ID} namespace="projects.marousi" currentStage={CURRENT_STAGE} />

      <section className="border-t border-[#E0E0E0] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1400px] space-y-8">
          <div className="space-y-3">
            <SectionTitle>{t("photosTitle")}</SectionTitle>
            <p className="max-w-3xl text-sm leading-relaxed text-[#555] sm:text-[15px]" style={FONT}>
              {t("photosIntro")}
            </p>
          </div>
          <ProjectDetailGallery items={photoItems} columnsClass="md:grid-cols-2 xl:grid-cols-3" />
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
