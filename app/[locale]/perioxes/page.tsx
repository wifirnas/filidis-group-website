import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { Link } from "@/i18n/navigation";
import { ANAKAINISEIS_ROUTE_KEYS } from "@/lib/anakainiseis-routes";
import { createPageMetadata } from "@/lib/metadata";
import {
  getPrimaryServiceAreas,
  SERVICE_AREAS,
  serviceAreaPath,
} from "@/lib/service-areas";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "perioxes" });
  return createPageMetadata({
    title: t("hubMetaTitle"),
    description: t("hubMetaDescription"),
    path: "/perioxes",
    locale,
  });
}

export default async function PerioxesHubPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("perioxes");
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");
  const primary = getPrimaryServiceAreas();

  return (
    <SiteLayout mainClassName="site-main bg-white">
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: tCommon("home"), path: "/" },
          { name: t("breadcrumbHub"), path: "/perioxes" },
        ]}
      />

      <section className="relative min-h-[min(56vh,560px)] w-full overflow-hidden">
        <Image
          src="/yliko/dentinst-clinic-glyfada/main.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={88}
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#030815]/78 via-[#1a1d2e]/62 to-[#061238]/88" />
        <div className="relative z-10 mx-auto flex min-h-[min(56vh,560px)] max-w-[1200px] flex-col justify-end px-4 pb-14 pt-32 sm:px-6 sm:pb-16 sm:pt-36 lg:px-8">
          <p
            className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            — {tCommon("areas").toLocaleUpperCase(locale)}
          </p>
          <h1
            className="mt-4 max-w-3xl text-3xl font-normal leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("hubHeading")}
          </h1>
          <p
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/92 sm:text-lg"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            {t("hubSubtitle")}
          </p>
        </div>
      </section>

      <section
        className="border-b border-black/5 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{ background: "linear-gradient(180deg, #FCFCFC 0%, #F4F2EF 100%)" }}
      >
        <div className="mx-auto max-w-[720px] text-center text-[15px] leading-relaxed text-[#444] sm:text-base">
          <p>{t("hubIntro")}</p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-[1100px] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {primary.map((area) => (
            <Link
              key={area.slug}
              href={serviceAreaPath(area.slug)}
              className="group relative min-h-[220px] overflow-hidden rounded-sm"
            >
              <Image
                src={area.heroImage}
                alt=""
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#04124d]/90 via-[#04124d]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h2
                  className="text-xl text-white"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {t(`areas.${area.slug}.name`)}
                </h2>
              </div>
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-[1100px] flex-wrap justify-center gap-3">
          {SERVICE_AREAS.filter((a) => !a.primary).map((area) => (
            <Link
              key={area.slug}
              href={serviceAreaPath(area.slug)}
              className="rounded-full border border-[#04124d]/15 px-4 py-2 text-sm text-[#04124d] transition hover:border-brand-gold hover:text-brand-gold"
            >
              {t(`areas.${area.slug}.name`)}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-black/5 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[900px] text-center">
          <h2
            className="text-xl text-[#04124d] sm:text-2xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("servicesTitle")}
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {ANAKAINISEIS_ROUTE_KEYS.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className="text-sm text-[#04124d] underline-offset-2 hover:text-brand-gold hover:underline"
                >
                  {tNav(`renoShort.${route.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
              {t("ctaText", { area: t("areas.athina.name") })}
            </p>
          </div>
          <TrackedContactLink
            href="/ektimisi"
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
