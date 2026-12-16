import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { ODIGOI_SLUGS } from "@/lib/odigoi";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "odigoi" });
  return createPageMetadata({
    title: t("hubMetaTitle"),
    description: t("hubMetaDescription"),
    path: "/odigoi",
    locale,
  });
}

export default async function OdigoiHubPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("odigoi");
  const tCommon = await getTranslations("common");

  return (
    <SiteLayout mainClassName="site-main bg-white">
      <BreadcrumbJsonLd
        locale={locale}
        items={[
          { name: tCommon("home"), path: "/" },
          { name: t("breadcrumb"), path: "/odigoi" },
        ]}
      />

      <section
        className="px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8"
        style={{ background: "linear-gradient(180deg, #FCFCFC 0%, #F4F2EF 100%)" }}
      >
        <div className="mx-auto max-w-[800px] text-center">
          <p
            className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            — {tCommon("guides").toLocaleUpperCase(locale)}
          </p>
          <h1
            className="mt-4 text-3xl font-normal tracking-tight text-[#04124d] sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("hubHeading")}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#555] sm:text-lg">
            {t("hubSubtitle")}
          </p>
        </div>

        <ul className="mx-auto mt-12 max-w-[720px] space-y-4">
          {ODIGOI_SLUGS.map((slug) => (
            <li key={slug}>
              <Link
                href={`/odigoi/${slug}`}
                className="block rounded-sm border border-black/6 bg-white px-5 py-5 text-left transition hover:border-brand-gold/40 hover:shadow-sm"
              >
                <h2
                  className="text-lg text-[#04124d] sm:text-xl"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {t(`guides.${slug}.heading`)}
                </h2>
                <p className="mt-2 text-sm text-[#555]">
                  {t(`guides.${slug}.subtitle`)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SiteFooter />
    </SiteLayout>
  );
}
