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
import Image from "next/image";
import type { ReactNode } from "react";

type Props = { params: Promise<{ locale: string }> };

const TSILLER_AFTER_PHOTO_SRCS = [
  "/yliko/Τσίλλερ, Αθήνα/After/main.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/1.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/2.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/3.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/4.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/5.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/6.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/7.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/8.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/9.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/10.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/11.webp",
  "/yliko/Τσίλλερ, Αθήνα/After/12.webp",
] as const;

const TSILLER_BEFORE_PHOTO_SRCS = [
  "/yliko/Τσίλλερ, Αθήνα/IMG_5871.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5872.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5873.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5874.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5875.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5876.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5877.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5878.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5879.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5880.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5881.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5882.webp",
  "/yliko/Τσίλλερ, Αθήνα/IMG_5883.webp",
] as const;

const TSILLER_VIDEO_SRC = "/yliko/Τσίλλερ, Αθήνα/IMG_5869.MOV";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Tsiller+Ano+Patisia+Athens&hl=el&t=m&z=15&output=embed&iwloc=near";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.tsiller" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-athens-tsiller",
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

export default async function AthensTsillerProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projectJsonLd = (
    <ShowcaseProjectJsonLd projectId="athens-tsiller-28" locale={locale} />
  );
  const t = await getTranslations("projects.tsiller");
  const tUi = await getTranslations("projects.ui");
  const galleryAlts = t.raw("galleryAlts") as string[];
  const beforeGalleryAlts = t.raw("beforeGalleryAlts") as string[];

  const carouselItems = TSILLER_AFTER_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  const afterGalleryItems = TSILLER_AFTER_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  const beforeGalleryItems = TSILLER_BEFORE_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: beforeGalleryAlts[i] ?? "",
  }));

  const featuredBeforeSrc = TSILLER_BEFORE_PHOTO_SRCS[2];
  const featuredAfterSrc = TSILLER_AFTER_PHOTO_SRCS[0];

  return (
    <SiteLayout mainClassName="site-main bg-gray-300">
      {projectJsonLd}
        <div className="pt-24 sm:pt-28 md:pt-[7.5rem]">
          <ProjectPropertyCarousel items={carouselItems} />
        </div>

        <ProjectOverview projectId="athens-tsiller-28" namespace="projects.tsiller" />

        <section className="border-t border-[#E0E0E0] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1400px] space-y-8">
            <SectionTitle>{t("beforeAfterTitle")}</SectionTitle>
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              <figure className="relative overflow-hidden rounded-xl bg-neutral-200 shadow-sm ring-1 ring-black/5">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={featuredBeforeSrc}
                    alt={beforeGalleryAlts[0] ?? t("beforeLabel")}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={90}
                  />
                </div>
                <figcaption className="absolute left-3 top-3 rounded-md bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  {t("beforeLabel")}
                </figcaption>
              </figure>
              <figure className="relative overflow-hidden rounded-xl bg-neutral-200 shadow-sm ring-1 ring-black/5">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={featuredAfterSrc}
                    alt={galleryAlts[0] ?? t("afterLabel")}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={90}
                    priority
                  />
                </div>
                <figcaption
                  className="absolute left-3 top-3 rounded-md bg-brand-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#1a1508]"
                >
                  {t("afterLabel")}
                </figcaption>
              </figure>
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

        <section className="border-t border-[#E0E0E0] bg-[#030815] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1000px] space-y-8">
            <h2
              className="text-center text-2xl font-semibold tracking-tight text-white sm:text-[1.65rem]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {tUi("videoTitle")}
            </h2>
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
                <div className="relative aspect-video w-full bg-black/60">
                  <video
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  >
                    <source src={TSILLER_VIDEO_SRC} type="video/quicktime" />
                    <source src={TSILLER_VIDEO_SRC} type="video/mp4" />
                    {tUi("videoFallback")}
                  </video>
                </div>
              </div>
            </div>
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

        <ProjectAreaLink projectId="athens-tsiller-28" className="px-4 pb-10 sm:px-6 lg:px-8" />

        <SiteFooter />
    </SiteLayout>
  );
}
