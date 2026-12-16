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

const AKADIMIA_PLATONOS_PHOTO_SRCS = [
  "/yliko/athens-akadimia-platonos-building/main.png",
  "/yliko/athens-akadimia-platonos-building/01.png",
  "/yliko/athens-akadimia-platonos-building/02.png",
  "/yliko/athens-akadimia-platonos-building/03.png",
  "/yliko/athens-akadimia-platonos-building/04.png",
  "/yliko/athens-akadimia-platonos-building/05.png",
  "/yliko/athens-akadimia-platonos-building/06.png",
  "/yliko/athens-akadimia-platonos-building/07.png",
  "/yliko/athens-akadimia-platonos-building/08.png",
  "/yliko/athens-akadimia-platonos-building/09.png",
  "/yliko/athens-akadimia-platonos-building/10.png",
  "/yliko/athens-akadimia-platonos-building/11.png",
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.akadimia" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-akadimia-platonos",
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

function IconHammer() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 512 512" fill="currentColor" aria-hidden>
      <path d="M495.2 98.3c11.7 11.7 11.7 30.7 0 42.4L339.4 296.5l-52.6-52.6 155.8-155.8c11.7-11.7 30.7-11.7 42.4 0zM224 352c-17.7 0-32-14.3-32-32s14.3-32 32-32s32 14.3 32 32s-14.3 32-32 32zm0-160c-53 0-96 43-96 96s43 96 96 96s96-43 96-96s-43-96-96-96zm-96 96c0-17.7 14.3-32 32-32s32 14.3 32 32s-14.3 32-32 32s-32-14.3-32-32zM32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32h64V320c0-17.7 14.3-32 32-32s32 14.3 32 32v96h64c17.7 0 32 14.3 32 32s-14.3 32-32 32H32z"/>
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

function IconBuilding() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 448 512" fill="currentColor" aria-hidden>
      <path d="M184 80v48h80V80c0-13.3-10.7-24-24-24h-32c-13.3 0-24 10.7-24 24zm-64 448h208V288H120v240zm336-528H32C14.3 0 0 14.3 0 32v448c0 17.7 14.3 32 32 32h416c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32zM288 464h-32v-48h32v48zm0-80h-32v-48h32v48zm0-80h-32v-48h32v48zm-96 160h-32v-48h32v48zm0-80h-32v-48h32v48zm0-80h-32v-48h32v48z" />
    </svg>
  );
}

function IconLayerGroup() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 512 512" fill="currentColor" aria-hidden>
      <path d="M12.4 178.5c-16.5 10-16.5 33 0 43L243.2 361.9c6.9 4.1 15.6 4.1 22.5 0L499.6 221.5c16.5-10 16.5-33 0-43L265.7 38.1c-6.9-4.1-15.6-4.1-22.5 0L12.4 178.5zm0 150c-16.5 10-16.5 33 0 43L243.2 511.9c6.9 4.1 15.6 4.1 22.5 0L499.6 371.5c16.5-10 16.5-33 0-43L265.7 188.1c-6.9-4.1-15.6-4.1-22.5 0L12.4 328.5z" />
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

export default async function AkadimiaPlatonosProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects.akadimia");
  const tUi = await getTranslations("projects.ui");
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");

  const paragraphs = t.raw("paragraphs") as string[];
  const galleryAlts = t.raw("galleryAlts") as string[];
  const galleryItems = AKADIMIA_PLATONOS_PHOTO_SRCS.map((src, i) => ({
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
                  src="/yliko/athens-akadimia-platonos-building/main.png"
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
              <dl className="contact-fade-up grid gap-3 rounded-xl border border-[#e5e5e5] bg-white/90 p-5 text-sm text-[#333] shadow-sm sm:text-[15px]">
                <SpecFieldRow icon={<IconMapPin />} label={tUi("specs.area")}>
                  {t("specAreaValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconHammer />} label={tUi("specs.project")}>
                  {t("specProjectValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconMaximize />} label={tUi("specs.size")}>
                  {t("specSizeValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconBuilding />} label={tUi("specs.housingType")}>
                  {t("specHousingTypeValue")}
                </SpecFieldRow>
                <SpecFieldRow icon={<IconLayerGroup />} label={tUi("specs.floors")}>
                  {t("specFloorsValue")}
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
            <ProjectDetailGallery
              items={galleryItems}
              columnsClass="md:grid-cols-2 xl:grid-cols-3"
            />
          </div>
        </section>

        <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1400px] space-y-6">
            <SectionTitle>{tUi("mapSectionTitle")}</SectionTitle>
            <div className="overflow-hidden rounded-2xl shadow-[0_16px_40px_-20px_rgba(4,18,77,0.25)] ring-1 ring-black/5">
              <div className="relative aspect-video w-full min-h-[280px] bg-neutral-100">
                <iframe
                  title={t("mapIframeTitle")}
                  src="https://maps.google.com/maps?q=Akadimia+Platonos+Athens+Greece&hl=el&t=m&z=15&output=embed&iwloc=near"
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
