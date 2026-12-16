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

const EURIPIDOU_PHOTO_SRCS = [
  "/yliko/euripidou/main.webp",
  "/yliko/euripidou/1.webp",
  "/yliko/euripidou/2.webp",
  "/yliko/euripidou/3.webp",
  "/yliko/euripidou/4.webp",
  "/yliko/euripidou/5.webp",
  "/yliko/euripidou/6.webp",
  "/yliko/euripidou/7.webp",
  "/yliko/euripidou/8.webp",
  "/yliko/euripidou/9.webp",
  "/yliko/euripidou/11.webp",
  "/yliko/euripidou/12.webp",
  "/yliko/euripidou/13.webp",
  "/yliko/euripidou/15.webp",
  "/yliko/euripidou/16.webp",
] as const;

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Euripidou+Palaio+Faliro+Athens&hl=el&t=m&z=15&output=embed&iwloc=near";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.euripidou" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-palaio-faliro-euripidou",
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

export default async function PalaioFaliroEuripidouProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projectJsonLd = (
    <ShowcaseProjectJsonLd projectId="palaio-faliro-euripidou-85" locale={locale} />
  );
  const t = await getTranslations("projects.euripidou");
  const tUi = await getTranslations("projects.ui");
  const galleryAlts = t.raw("galleryAlts") as string[];

  const carouselItems = EURIPIDOU_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  const galleryItems = EURIPIDOU_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  return (
    <SiteLayout mainClassName="site-main bg-gray-300">
      {projectJsonLd}
        <div className="pt-24 sm:pt-28 md:pt-[7.5rem]">
          <ProjectPropertyCarousel items={carouselItems} />
        </div>

        <ProjectOverview projectId="palaio-faliro-euripidou-85" namespace="projects.euripidou" />

        {galleryItems.length > 0 && (
          <section className="border-t border-[#E0E0E0] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-[1400px] space-y-8">
              <SectionTitle>{tUi("photosTitle")}</SectionTitle>
              <ProjectDetailGallery
                items={galleryItems}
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

        <ProjectAreaLink projectId="palaio-faliro-euripidou-85" className="px-4 pb-10 sm:px-6 lg:px-8" />

        <SiteFooter />
    </SiteLayout>
  );
}
