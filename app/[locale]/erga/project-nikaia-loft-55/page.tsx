import { ProjectDetailGallery } from "@/components/ProjectDetailGallery";
import { ProjectPropertyCarousel } from "@/components/ProjectPropertyCarousel";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { ReactNode } from "react";

type Props = { params: Promise<{ locale: string }> };

const NIKAIA_LOFT_PHOTO_SRCS = [
  "/yliko/Nikaia,Loft/main.png",
  "/yliko/Nikaia,Loft/IMG_4126.png",
  "/yliko/Nikaia,Loft/IMG_4127.png",
  "/yliko/Nikaia,Loft/IMG_4128.png",
  "/yliko/Nikaia,Loft/IMG_4129.png",
  "/yliko/Nikaia,Loft/IMG_4130.png",
  "/yliko/Nikaia,Loft/IMG_4131.png",
  "/yliko/Nikaia,Loft/IMG_4132.png",
  "/yliko/Nikaia,Loft/IMG_4133.png",
  "/yliko/Nikaia,Loft/IMG_4134.png",
  "/yliko/Nikaia,Loft/IMG_4135.png",
  "/yliko/Nikaia,Loft/IMG_4136.png",
  "/yliko/Nikaia,Loft/IMG_4137.png",
  "/yliko/Nikaia,Loft/IMG_4138.png",
  "/yliko/Nikaia,Loft/IMG_4139.png",
  "/yliko/Nikaia,Loft/IMG_4140.png",
  "/yliko/Nikaia,Loft/IMG_4141.png",
  "/yliko/Nikaia,Loft/IMG_4142.png",
  "/yliko/Nikaia,Loft/IMG_4143.png",
  "/yliko/Nikaia,Loft/IMG_4144.png",
  "/yliko/Nikaia,Loft/IMG_4145.png",
  "/yliko/Nikaia,Loft/IMG_4147.png",
  "/yliko/Nikaia,Loft/IMG_4148.png",
  "/yliko/Nikaia,Loft/IMG_4149.png",
] as const;

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Nikaia+Attica+Greece&hl=el&t=m&z=13&output=embed&iwloc=near";

const ACCENT = "#00AEEF";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.nikaia" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-nikaia-loft-55",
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

function SpecRow({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-0 text-sm font-semibold text-[#333] sm:text-[15px]">
      <span className="mt-0.5 w-7 shrink-0 text-[#5c5c5c]" aria-hidden>
        {icon}
      </span>
      <span className="pl-3 leading-snug">{children}</span>
    </div>
  );
}

function IconSquare() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
    </svg>
  );
}

function IconMaximize() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 512 512" fill="currentColor" aria-hidden>
      <path d="M344 0H488c13.3 0 24 10.7 24 24V168c0 13.3-10.7 24-24 24s-24-10.7-24-24V77.3L177.3 384H280c13.3 0 24 10.7 24 24s-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V152c0-13.3 10.7-24 24-24s24 10.7 24 24v102.7L334.7 32H232c-13.3 0-24-10.7-24-24s10.7-24 24-24z" />
    </svg>
  );
}

function IconHouse() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 576 512" fill="currentColor" aria-hidden>
      <path d="M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 2.7-.2 5.4-.5 8.1V472c0 22.1-17.9 40-40 40H456c-1.1 0-2.2 0-3.3-.1-1.4 .1-2.8 .1-4.2 .1H416 392c-22.1 0-40-17.9-40-40V456 384c0-17.7-14.3-32-32-32H256c-17.7 0-32 14.3-32 32v72c0 22.1-17.9 40-40 40H48c-22.1 0-40-17.9-40-40V360c0-.9 0-1.9 .1-2.8V287.6H32c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 384 512" fill="currentColor" aria-hidden>
      <path d="M172.3 501.7C27 291.5 0 269.4 0 192 0 85.9 85.9 0 192 0s192 85.9 192 192c0 77.4-27 99.5-172.3 309.7-9.5 14.2-30.6 14.2-40.4 0zM192 128c-35.3 0-64 28.7-64 64s28.7 64 64 64 64-28.7 64-64-28.7-64-64-64z" />
    </svg>
  );
}

export default async function NikaiaLoftProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects.nikaia");
  const tUi = await getTranslations("projects.ui");
  const tCommon = await getTranslations("common");

  const paragraphs = t.raw("paragraphs") as string[];
  const bulletPoints = t.raw("bulletPoints") as string[];
  const galleryAlts = t.raw("galleryAlts") as string[];

  const carouselItems = NIKAIA_LOFT_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  const galleryItems = NIKAIA_LOFT_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  return (
    <SiteLayout mainClassName="site-main bg-gray-300">
        <div className="pt-24 sm:pt-28 md:pt-[7.5rem]">
          <ProjectPropertyCarousel items={carouselItems} />
        </div>

        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          <Link
            href="/erga"
            className="inline-flex items-center gap-1 text-sm font-normal text-[#555] transition hover:text-[#333]"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            <span aria-hidden>←</span>
            <span>{tCommon("seeAllProjects")}</span>
          </Link>

          <h1
            className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#1a1a1a] sm:text-[2rem] lg:text-[2.25rem]"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            {t("heading")}
          </h1>

          <p
            className="mt-3 text-base"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            <Link href="/erga" className="transition hover:underline" style={{ color: ACCENT }}>
              {t("specAreaValue")}
            </Link>
            <span className="text-[#333]">, </span>
            <span style={{ color: ACCENT }}>{t("subtitle").split(", ")[1] ?? ""}</span>
          </p>

          <div className="my-8 h-px w-full bg-[#E0E0E0]" aria-hidden />

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5">
              <SpecRow icon={<IconSquare />}>
                <Link href="/erga" className="text-[#333] transition hover:underline">
                  {tUi("specs.project")}
                </Link>
                <span className="text-[#333]"> — </span>
                <span className="text-[#333]">{t("specProjectValue")}</span>
              </SpecRow>
              <SpecRow icon={<IconMaximize />}>
                <span className="text-[#333]">{t("specSizeValue")}</span>
              </SpecRow>
              <SpecRow icon={<IconHouse />}>
                <span className="text-[#333]">{t("specPropertyTypeValue")}</span>
              </SpecRow>
              <SpecRow icon={<IconMapPin />}>
                <span className="text-[#333]">{t("specAreaValue")}</span>
              </SpecRow>
            </div>

            <div className="min-w-0 space-y-4">
              <h2
                className="text-lg font-bold text-[#1a1a1a]"
                style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
              >
                {tUi("description")}
              </h2>
              <div
                className="space-y-4 text-sm leading-relaxed text-[#333] sm:text-[15px]"
                style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
              >
                {paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
              {bulletPoints.length > 0 && (
                <ul className="list-disc space-y-2 pl-5 text-sm text-[#333] sm:text-[15px]">
                  {bulletPoints.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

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

        <SiteFooter />
    </SiteLayout>
  );
}
