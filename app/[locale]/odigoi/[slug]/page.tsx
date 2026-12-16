import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { FaqSection } from "@/components/FaqSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { createPageMetadata } from "@/lib/metadata";
import {
  getOdigos,
  isOdigosSlug,
  ODIGOI_SLUGS,
  odigosPath,
} from "@/lib/odigoi";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return ODIGOI_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isOdigosSlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: "odigoi" });
  return createPageMetadata({
    title: t(`guides.${slug}.metaTitle`),
    description: t(`guides.${slug}.metaDescription`),
    path: odigosPath(slug),
    locale,
  });
}

export default async function OdigosPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isOdigosSlug(slug)) notFound();
  const guide = getOdigos(slug);
  if (!guide) notFound();

  setRequestLocale(locale);
  const t = await getTranslations("odigoi");
  const tCommon = await getTranslations("common");
  const tPerioxes = await getTranslations("perioxes");

  const sections = t.raw(`guides.${slug}.sections`) as {
    title: string;
    text: string;
  }[];
  const faq = t.raw(`guides.${slug}.faq`) as {
    question: string;
    answer: string;
  }[];

  return (
    <SiteLayout mainClassName="site-main bg-white">
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: tCommon("home"), path: "/" },
          { name: t("breadcrumb"), path: "/odigoi" },
          { name: t(`guides.${slug}.heading`), path: odigosPath(slug) },
        ]}
      />

      <article
        className="px-4 pb-10 pt-28 sm:px-6 sm:pt-32 lg:px-8"
        style={{
          background:
            "linear-gradient(180deg, #FCFCFC 0%, #F4F2EF 40%, #fff 100%)",
        }}
      >
        <header className="mx-auto max-w-[720px] text-center">
          <p
            className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            — {t("breadcrumb").toLocaleUpperCase(locale)}
          </p>
          <h1
            className="mt-4 text-3xl font-normal tracking-tight text-[#04124d] sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t(`guides.${slug}.heading`)}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#555] sm:text-lg">
            {t(`guides.${slug}.subtitle`)}
          </p>
        </header>

        <div className="mx-auto mt-12 max-w-[720px] space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2
                className="text-xl text-[#04124d] sm:text-[1.35rem]"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {section.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#444] sm:text-base">
                {section.text}
              </p>
            </section>
          ))}
        </div>
      </article>

      <FaqSection title={tPerioxes("faqTitle")} items={faq} />

      <section className="bg-linear-to-r from-[#04124d] to-[#0a1f4d] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-5 text-center">
          <TrackedContactLink
            href="/ektimisi"
            location="cta"
            className="inline-flex items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] transition hover:bg-brand-gold-dark"
          >
            {t("cta")}
          </TrackedContactLink>
        </div>
      </section>

      <SiteFooter />
    </SiteLayout>
  );
}
