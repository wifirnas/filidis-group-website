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

const PROMYTHEOS_AFTER_PHOTO_SRCS = [
  "/yliko/promytheos glifada clinic/After/main.webp",
  "/yliko/promytheos glifada clinic/After/1.webp",
  "/yliko/promytheos glifada clinic/After/2.webp",
  "/yliko/promytheos glifada clinic/After/3.webp",
  "/yliko/promytheos glifada clinic/After/4.webp",
  "/yliko/promytheos glifada clinic/After/5.webp",
  "/yliko/promytheos glifada clinic/After/6.webp",
  "/yliko/promytheos glifada clinic/After/7.webp",
  "/yliko/promytheos glifada clinic/After/8.webp",
  "/yliko/promytheos glifada clinic/After/9.webp",
  "/yliko/promytheos glifada clinic/After/10.webp",
  "/yliko/promytheos glifada clinic/After/11.webp",
  "/yliko/promytheos glifada clinic/After/12.webp",
  "/yliko/promytheos glifada clinic/After/13.webp",
  "/yliko/promytheos glifada clinic/After/14.webp",
  "/yliko/promytheos glifada clinic/After/15.webp",
  "/yliko/promytheos glifada clinic/After/16.webp",
  "/yliko/promytheos glifada clinic/After/17.webp",
  "/yliko/promytheos glifada clinic/After/18.webp",
  "/yliko/promytheos glifada clinic/After/19.webp",
] as const;

const PROMYTHEOS_BEFORE_PHOTO_SRCS = [
  "/yliko/promytheos glifada clinic/1.webp",
  "/yliko/promytheos glifada clinic/2.webp",
  "/yliko/promytheos glifada clinic/3.webp",
  "/yliko/promytheos glifada clinic/4.webp",
  "/yliko/promytheos glifada clinic/5.webp",
  "/yliko/promytheos glifada clinic/6.webp",
  "/yliko/promytheos glifada clinic/7.webp",
  "/yliko/promytheos glifada clinic/8.webp",
  "/yliko/promytheos glifada clinic/9.webp",
  "/yliko/promytheos glifada clinic/10.webp",
  "/yliko/promytheos glifada clinic/11.webp",
  "/yliko/promytheos glifada clinic/12.webp",
] as const;

const ROOM_TRANSFORMATIONS = [
  {
    titleKey: "roomBathroom" as const,
    before: "/yliko/promytheos glifada clinic/5.webp",
    after: "/yliko/promytheos glifada clinic/After/2.webp",
  },
  {
    titleKey: "roomMain" as const,
    before: "/yliko/promytheos glifada clinic/1.webp",
    after: "/yliko/promytheos glifada clinic/After/8.webp",
  },
  {
    titleKey: "roomBalcony" as const,
    before: "/yliko/promytheos glifada clinic/7.webp",
    after: "/yliko/promytheos glifada clinic/After/13.webp",
  },
  {
    titleKey: "roomSecondary" as const,
    before: "/yliko/promytheos glifada clinic/10.webp",
    after: "/yliko/promytheos glifada clinic/After/15.webp",
  },
] as const;

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Promitheos+Glyfada+Athens&hl=el&t=m&z=15&output=embed&iwloc=near";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.promytheos" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-glyfada-promytheos",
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

function BeforeAfterPair({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  priority,
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  priority?: boolean;
}) {
  return (
    <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
      <figure className="relative overflow-hidden rounded-xl bg-neutral-200 shadow-sm ring-1 ring-black/5">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            quality={90}
          />
        </div>
        <figcaption className="absolute left-3 top-3 rounded-md bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          {beforeLabel}
        </figcaption>
      </figure>
      <figure className="relative overflow-hidden rounded-xl bg-neutral-200 shadow-sm ring-1 ring-black/5">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={afterSrc}
            alt={afterAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            quality={90}
            priority={priority}
          />
        </div>
        <figcaption
          className="absolute left-3 top-3 rounded-md bg-brand-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#1a1508]"
        >
          {afterLabel}
        </figcaption>
      </figure>
    </div>
  );
}

export default async function GlyfadaPromytheosProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projectJsonLd = (
    <ShowcaseProjectJsonLd projectId="glyfada-promytheos-49" locale={locale} />
  );
  const t = await getTranslations("projects.promytheos");
  const tUi = await getTranslations("projects.ui");
  const galleryAlts = t.raw("galleryAlts") as string[];
  const beforeGalleryAlts = t.raw("beforeGalleryAlts") as string[];

  const carouselItems = PROMYTHEOS_AFTER_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  const afterGalleryItems = PROMYTHEOS_AFTER_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  const beforeGalleryItems = PROMYTHEOS_BEFORE_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: beforeGalleryAlts[i] ?? "",
  }));

  return (
    <SiteLayout mainClassName="site-main bg-gray-300">
      {projectJsonLd}
        <div className="pt-24 sm:pt-28 md:pt-[7.5rem]">
          <ProjectPropertyCarousel items={carouselItems} />
        </div>

        <ProjectOverview projectId="glyfada-promytheos-49" namespace="projects.promytheos" />

        <section className="border-t border-[#E0E0E0] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1400px] space-y-12">
            <SectionTitle>{t("beforeAfterTitle")}</SectionTitle>
            {ROOM_TRANSFORMATIONS.map((room, index) => (
              <div key={room.titleKey} className="space-y-4">
                <h3
                  className="text-lg font-semibold tracking-tight text-[#04124d] sm:text-xl"
                  style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
                >
                  {t(room.titleKey)}
                </h3>
                <BeforeAfterPair
                  beforeSrc={room.before}
                  afterSrc={room.after}
                  beforeAlt={`${t(room.titleKey)} — ${t("beforeLabel")}`}
                  afterAlt={`${t(room.titleKey)} — ${t("afterLabel")}`}
                  beforeLabel={t("beforeLabel")}
                  afterLabel={t("afterLabel")}
                  priority={index === 0}
                />
              </div>
            ))}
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

        <ProjectAreaLink projectId="glyfada-promytheos-49" className="px-4 pb-10 sm:px-6 lg:px-8" />

        <SiteFooter />
    </SiteLayout>
  );
}
