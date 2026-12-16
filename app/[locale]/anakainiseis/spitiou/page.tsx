import { FaqSection } from "@/components/FaqSection";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ResidentialCaseStudySection } from "@/components/ResidentialCaseStudySection";
import { ResidentialIntroVideo } from "@/components/ResidentialIntroVideo";
import { ResidentialRenovationCard } from "@/components/ResidentialRenovationCard";
import { ServiceAreasLinks } from "@/components/ServiceAreasLinks";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import {
  getShowcaseProjectsByIds,
  IMAGES,
  RESIDENTIAL_RENOVATION_PROJECT_IDS,
} from "@/lib/site";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "anakainiseis.spitiou" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/anakainiseis/spitiou",
    locale,
  });
}

export default async function AnakainisiSpitiouPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("anakainiseis.spitiou");
  const tCommon = await getTranslations("common");
  const tUi = await getTranslations("projects.ui");
  const tFaq = await getTranslations("anakainiseisFaq");

  const processSteps = t.raw("process.steps") as { title: string; text: string }[];
  const caseStudyParagraphs = t.raw("caseStudy.paragraphs") as string[];
  const faqItems = tFaq.raw("spitiou") as { question: string; answer: string }[];
  const projects = getShowcaseProjectsByIds(RESIDENTIAL_RENOVATION_PROJECT_IDS);

  return (
    <SiteLayout mainClassName="site-main bg-white">
      {/* Hero */}
      <section className="relative min-h-[min(72vh,720px)] w-full overflow-hidden">
        <Image
          src={IMAGES.spitiouHero}
          alt={t("heroImageAlt")}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#030815]/78 via-[#1a1d2e]/62 to-[#061238]/88" />
        <div className="relative z-10 mx-auto flex min-h-[min(72vh,720px)] max-w-[1200px] flex-col justify-end gap-8 px-4 pb-14 pt-32 sm:px-6 sm:pb-16 sm:pt-36 md:flex-row md:items-end md:justify-between md:gap-10 md:pt-40 lg:px-8">
          <div className="min-w-0 max-w-3xl">
            <p
              className="contact-fade-up text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              — {tCommon("renovations").toLocaleUpperCase(locale)}
            </p>
            <h1
              className="contact-fade-up contact-fade-up-delay-1 mt-4 text-3xl font-normal leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl md:leading-[1.12]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {t("heading")}
            </h1>
            <p
              className="contact-fade-up contact-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("subtitle")}
            </p>
          </div>
          <div className="contact-fade-up contact-fade-up-delay-2 shrink-0 md:pb-1">
            <TrackedContactLink
              href="/ektimisi?service=spitiou"
              location="cta"
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark hover:shadow-md sm:w-auto md:px-10 md:py-3.5 md:text-base"
            >
              {t("heroCta")}
            </TrackedContactLink>
          </div>
        </div>
      </section>

      <ResidentialIntroVideo
        locale={locale}
        ariaLabel={t("introVideo.ariaLabel")}
        unmuteLabel={t("introVideo.unmute")}
        muteLabel={t("introVideo.mute")}
      />

      <ResidentialCaseStudySection
        locale={locale}
        content={{
          eyebrow: t("caseStudy.eyebrow"),
          title: t("caseStudy.title"),
          locationLine: t("caseStudy.locationLine"),
          specLabels: {
            project: tUi("specs.project"),
            size: tUi("specs.size"),
            propertyType: tUi("specs.propertyType"),
            floor: tUi("specs.floor"),
            yearBuilt: tUi("specs.yearBuilt"),
            area: tUi("specs.area"),
          },
          specValues: {
            project: t("caseStudy.specs.project"),
            size: t("caseStudy.specs.size"),
            propertyType: t("caseStudy.specs.propertyType"),
            floor: t("caseStudy.specs.floor"),
            yearBuilt: t("caseStudy.specs.yearBuilt"),
            area: t("caseStudy.specs.area"),
          },
          descriptionTitle: t("caseStudy.descriptionTitle"),
          paragraphs: caseStudyParagraphs,
          videoSrc: IMAGES.spitiouCaseStudyVideo,
          videoCaption: t("caseStudy.videoCaption"),
          videoAria: t("caseStudy.videoAria"),
        }}
      />

      {/* Projects */}
      <section className="bg-surface-cream px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
                style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
              >
                — {t("projects.eyebrow").toLocaleUpperCase(locale)}
              </p>
              <h2
                className="mt-3 text-2xl font-normal tracking-tight text-text-heading sm:text-[1.75rem] md:text-3xl"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {t("projects.title")}
              </h2>
            </div>
            <Link
              href="/erga"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-gold transition hover:text-brand-gold-dark"
            >
              {t("projects.seeAll")}
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {projects.map((project) => (
              <ResidentialRenovationCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <ProcessSteps
        eyebrow={t("process.eyebrow")}
        title={t("process.title")}
        steps={processSteps}
        className="border-t border-black/5 bg-white"
      />

      {/* Final CTA */}
      <section className="relative min-h-[320px] w-full overflow-hidden sm:min-h-[380px]">
        <Image
          src={IMAGES.spitiouFinalCta}
          alt={t("finalCta.imageAlt")}
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-[#061238]/72" />
        <div className="relative z-10 mx-auto flex min-h-[320px] max-w-[1200px] flex-col justify-center gap-6 px-4 py-14 sm:min-h-[380px] sm:px-6 sm:py-16 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-xl">
            <h2
              className="text-2xl font-normal leading-snug text-white sm:text-3xl md:text-[2rem]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {t("finalCta.title")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-[15px]">
              {t("finalCta.text")}
            </p>
          </div>
          <TrackedContactLink
            href="/ektimisi?service=spitiou"
            location="cta"
            className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark hover:shadow-md sm:w-auto"
          >
            {t("finalCta.button")}
          </TrackedContactLink>
        </div>
      </section>

      <FaqSection title={tFaq("title")} items={faqItems} />
      <ServiceAreasLinks
        variant="inline"
        className="mx-auto max-w-[900px] px-4 pb-12 text-center sm:px-6 lg:px-8"
      />

      <SiteFooter />
    </SiteLayout>
  );
}
