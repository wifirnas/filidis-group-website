import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal.terms" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/oroi-xrisis",
    locale,
  });
}

export default async function OroiXrisisPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "legal.terms" });
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <SiteLayout>
      <div className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1
            className="text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            {t("heading")}
          </h1>
          <div className="prose prose-neutral mt-8 max-w-none space-y-4 text-sm leading-relaxed text-text-muted sm:text-[15px]">
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            {t("disclaimer") ? (
              <p className="text-xs italic text-neutral-500">{t("disclaimer")}</p>
            ) : null}
          </div>
        </div>
      </div>
      <SiteFooter />
    </SiteLayout>
  );
}
