import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { FaqSection } from "@/components/FaqSection";
import { ResidentialRenovationCard } from "@/components/ResidentialRenovationCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { Link } from "@/i18n/navigation";
import { ANAKAINISEIS_ROUTE_KEYS } from "@/lib/anakainiseis-routes";
import { createPageMetadata } from "@/lib/metadata";
import {
  getServiceArea,
  getServiceAreaProjects,
  isServiceAreaSlug,
  SERVICE_AREA_SLUGS,
  serviceAreaPath,
  type ServiceAreaSlug,
} from "@/lib/service-areas";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ locale: string; area: string }>;
};

export function generateStaticParams() {
  return SERVICE_AREA_SLUGS.map((area) => ({ area }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, area } = await params;
  if (!isServiceAreaSlug(area)) return {};
  const t = await getTranslations({ locale, namespace: "perioxes" });
  return createPageMetadata({
    title: t(`areas.${area}.metaTitle`),
    description: t(`areas.${area}.metaDescription`),
    path: serviceAreaPath(area),
    locale,
  });
}

export default async function ServiceAreaPage({ params }: Props) {
  const { locale, area: areaSlug } = await params;
  if (!isServiceAreaSlug(areaSlug)) notFound();
  setRequestLocale(locale);

  const area = getServiceArea(areaSlug);
  if (!area) notFound();

  const t = await getTranslations("perioxes");
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");

  const body = t.raw(`areas.${areaSlug}.body`) as string[];
  const faq = t.raw(`areas.${areaSlug}.faq`) as {
    question: string;
    answer: string;
  }[];
  const projects = getServiceAreaProjects(area);
  const areaName = t(`areas.${areaSlug}.name`);

  return (
    <SiteLayout mainClassName="site-main bg-white">
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: tCommon("home"), path: "/" },
          { name: t("breadcrumbHub"), path: "/perioxes" },
          { name: areaName, path: serviceAreaPath(areaSlug) },
        ]}
      />

      <section className="relative min-h-[min(64vh,640px)] w-full overflow-hidden">
        <Image
          src={area.heroImage}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#030815]/78 via-[#1a1d2e]/62 to-[#061238]/88" />
        <div className="relative z-10 mx-auto flex min-h-[min(64vh,640px)] max-w-[1200px] flex-col justify-end gap-8 px-4 pb-14 pt-32 sm:px-6 sm:pb-16 md:flex-row md:items-end md:justify-between lg:px-8">
          <div className="min-w-0 max-w-3xl">
            <p
              className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              — {tCommon("areas").toLocaleUpperCase(locale)}
            </p>
            <h1
              className="mt-4 text-3xl font-normal leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {t(`areas.${areaSlug}.heading`)}
            </h1>
            <p
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t(`areas.${areaSlug}.subtitle`)}
            </p>
          </div>
          <TrackedContactLink
            href={`/ektimisi?area=${area.wizardArea}`}
            location="cta"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark sm:w-auto"
          >
            {t("ctaButton")}
          </TrackedContactLink>
        </div>
      </section>

      <section
        className="border-b border-black/5 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{ background: "linear-gradient(180deg, #FCFCFC 0%, #F4F2EF 100%)" }}
      >
        <div className="mx-auto max-w-[720px] space-y-6 text-center text-[15px] leading-relaxed text-[#444] sm:text-base">
          {body.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2
            className="text-center text-2xl font-normal tracking-tight text-[#04124d] sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("servicesTitle")}
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ANAKAINISEIS_ROUTE_KEYS.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className="flex items-center justify-between rounded-sm border border-black/6 bg-white px-4 py-3 text-sm text-[#04124d] transition hover:border-brand-gold/50 hover:shadow-sm"
                >
                  <span>{tNav(`reno.${route.key}`)}</span>
                  <span aria-hidden className="text-brand-gold">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-black/5 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2
            className="text-center text-2xl font-normal tracking-tight text-[#04124d] sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("projectsTitle")}
          </h2>
          {projects.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ResidentialRenovationCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="mx-auto mt-8 max-w-xl text-center text-sm text-[#555]">
              {t("projectsEmpty")}
            </p>
          )}
        </div>
      </section>

      <FaqSection title={t("faqTitle")} items={faq} />

      {area.nearby.length > 0 ? (
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[900px] text-center">
            <h2
              className="text-xl text-[#04124d]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {t("nearbyTitle")}
            </h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {area.nearby.map((slug) => (
                <li key={slug}>
                  <Link
                    href={serviceAreaPath(slug as ServiceAreaSlug)}
                    className="rounded-full border border-[#04124d]/15 px-4 py-2 text-sm text-[#04124d] transition hover:border-brand-gold hover:text-brand-gold"
                  >
                    {t(`areas.${slug}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-linear-to-r from-[#04124d] to-[#0a1f4d] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-white/70">
              {t("ctaEyebrow")}
            </p>
            <p
              className="mt-2 text-lg text-white sm:text-xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("ctaText", { area: areaName })}
            </p>
          </div>
          <TrackedContactLink
            href={`/ektimisi?area=${area.wizardArea}`}
            location="cta"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark"
          >
            {t("ctaButton")}
          </TrackedContactLink>
        </div>
      </section>

      <SiteFooter />
    </SiteLayout>
  );
}
