import { ProjectDetailGallery } from "@/components/ProjectDetailGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";

type Props = { params: Promise<{ locale: string }> };

const KAMINIA_PHOTO_SRCS = [
  "/yliko/peiraeas-kamina-thiras/main.JPG",
  "/yliko/peiraeas-kamina-thiras/11a15c29-fdfd-4cf1-92aa-8d83751826fa.JPG",
  "/yliko/peiraeas-kamina-thiras/2ad90cc9-7e69-4d1b-85c0-1f1e9a07f1bd.JPG",
  "/yliko/peiraeas-kamina-thiras/3c2a276d-c631-4e08-8a1a-766fc31089ce.JPG",
  "/yliko/peiraeas-kamina-thiras/43b68beb-9c99-44bf-a0cd-b3bdc3a8f6aa.JPG",
  "/yliko/peiraeas-kamina-thiras/64d5e1fd-cd0d-4b5a-b4a0-9a55d3a658dd.JPG",
  "/yliko/peiraeas-kamina-thiras/c3bf072f-75ba-4b98-b59e-22c00653709c.jpg",
  "/yliko/peiraeas-kamina-thiras/eeae4ba6-05d0-4920-b6df-b0e9ec6f3391.JPG",
  "/yliko/peiraeas-kamina-thiras/f0f2cacc-dcec-4866-8007-c197dffb9d14.JPG",
  "/yliko/peiraeas-kamina-thiras/f7c2f38c-4592-414a-9a0f-2df7b1deb9fd.JPG",
  "/yliko/peiraeas-kamina-thiras/fab2aeb7-7c1f-4970-a2b8-ae17d9783b53.JPG",
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.kamina" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-peiraeas-kamina-thiras-45",
    locale,
  });
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2
      className="contact-fade-up text-2xl font-semibold tracking-tight text-[#04124d] sm:text-[1.65rem]"
      style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
    >
      {children}
    </h2>
  );
}

function IconMapPin() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 384 512" fill="currentColor" aria-hidden>
      <path d="M172.3 501.7C27 291.5 0 269.4 0 192 0 85.9 85.9 0 192 0s192 85.9 192 192c0 77.4-27 99.5-172.3 309.7-9.5 14.2-30.6 14.2-40.4 0zM192 128c-35.3 0-64 28.7-64 64s28.7 64 64 64 64-28.7 64-64-28.7-64-64-64z" />
    </svg>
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

function IconBuildingLevels() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2L2 7v2h20V7L12 2zm0 2.18l1.91.95L12 7.09l-1.91-.96L12 5.18zM4 10v10h6v-6h4v6h6V10H4z" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z" />
    </svg>
  );
}

function SpecFieldRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4 sm:items-start">
      <dt className="flex items-start gap-2 font-semibold text-[#04124d]">
        <span className="mt-0.5 w-4 shrink-0 text-[#5c5c5c]" aria-hidden>
          {icon}
        </span>
        <span className="min-w-0 leading-snug">{label}</span>
      </dt>
      <dd className="min-w-0 leading-snug sm:pt-0.5">{children}</dd>
    </div>
  );
}

export default async function PeiraeasKaminiaThirasProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects.kamina");
  const tUi = await getTranslations("projects.ui");
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");

  const paragraphs = t.raw("paragraphs") as string[];
  const galleryAlts = t.raw("galleryAlts") as string[];
  const galleryItems = KAMINIA_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: galleryAlts[i] ?? "",
  }));

  return (
    <SiteLayout mainClassName="site-main">
        <div className="bg-linear-to-b from-[#030815] via-[#52545a] to-[#061238] px-4 pb-10 pt-30 sm:px-6 sm:pb-12 sm:pt-32 md:pt-36 lg:px-8">
          <div className="mx-auto max-w-[1400px]">
            <p
              className="contact-fade-up text-xs font-medium uppercase tracking-[0.2em] text-white/75"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {tNav("projects")}
            </p>
            <h1
              className="contact-fade-up mt-2 text-3xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.35rem]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("heading")}
            </h1>
            <p
              className="contact-fade-up mt-3 max-w-3xl text-base font-light text-white/90 sm:text-lg"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("subtitle")}
            </p>
            <div
              className="contact-fade-up mt-5 h-0.5 w-14 rounded-full bg-brand-gold opacity-90 sm:mt-6 sm:w-16"
              aria-hidden
            />
            <Link
              href="/erga"
              className="contact-fade-up mt-8 inline-flex items-center gap-1 text-sm font-light text-white/90 transition hover:text-white"
            >
              <span aria-hidden>←</span>
              <span>{tCommon("seeAllProjects")}</span>
            </Link>
          </div>
        </div>

        <section
          className="px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
          style={{ background: "linear-gradient(180deg, #FCFCFC 0%, #EBEBEB 100%)" }}
        >
          <div className="mx-auto max-w-[1400px] space-y-10">
            <div className="contact-fade-up overflow-hidden rounded-2xl shadow-[0_24px_60px_-28px_rgba(4,18,77,0.35)] ring-1 ring-black/5">
              <div className="relative aspect-video w-full max-h-[min(82vh,960px)]">
                <Image
                  src="/yliko/peiraeas-kamina-thiras/main.JPG"
                  alt={t("heroImageAlt")}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1400px) 100vw, 1400px"
                  priority
                />
              </div>
            </div>

            <div className="mx-auto max-w-[900px] space-y-6">
              <SectionTitle>{tUi("descriptionTitle")}</SectionTitle>
              <dl className="contact-fade-up grid gap-4 rounded-xl border border-[#e5e5e5] bg-white/90 p-5 text-sm text-[#333] shadow-sm sm:text-[15px]">
                <SpecFieldRow icon={<IconMapPin />} label={tUi("specs.area")}>
                  {t("specAreaValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconSquare />} label={tUi("specs.project")}>
                  {t("specProjectValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconMaximize />} label={tUi("specs.size")}>
                  {t("specSizeValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconHouse />} label={tUi("specs.propertyType")}>
                  {t("specPropertyTypeValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconBuildingLevels />} label={tUi("specs.floor")}>
                  {t("specFloorValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconCalendar />} label={tUi("specs.yearBuilt")}>
                  {t("specYearBuiltValue")}
                </SpecFieldRow>
              </dl>
              <div className="space-y-4 text-sm leading-relaxed text-[#333] sm:text-[15px]">
                {paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1400px] space-y-8">
            <SectionTitle>{tUi("photosTitle")}</SectionTitle>
            <ProjectDetailGallery items={galleryItems} columnsClass="md:grid-cols-2 xl:grid-cols-3" />
          </div>
        </section>

        <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1400px] space-y-6">
            <SectionTitle>{tUi("mapSectionTitle")}</SectionTitle>
            <div className="overflow-hidden rounded-2xl shadow-[0_16px_40px_-20px_rgba(4,18,77,0.25)] ring-1 ring-black/5">
              <div className="relative aspect-video w-full min-h-[280px] bg-neutral-100">
                <iframe
                  title={t("mapIframeTitle")}
                  src="https://maps.google.com/maps?q=Piraeus+Kaminia+Thiras+Greece&hl=el&t=m&z=14&output=embed&iwloc=near"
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
