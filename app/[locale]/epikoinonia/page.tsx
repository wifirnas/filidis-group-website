import { EpikoinoniaForm } from "@/components/EpikoinoniaForm";
import { EpikoinoniaInfoStrip } from "@/components/EpikoinoniaInfoStrip";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { createPageMetadata } from "@/lib/metadata";
import { contactInterestKeyFromSlug } from "@/lib/site";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ interest?: string; program?: string }>;
};

const STEP_TO_INVESTOR_KEY: Record<string, string> = {
  "1": "goldenVisa",
  "2": "buyRent",
  "3": "flip",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "epikoinoniaPage" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/epikoinonia",
    locale,
  });
}

export default async function EpikoinoniaPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "epikoinoniaPage" });
  const sp = await searchParams;

  const step = sp.program;
  const validStep = step === "1" || step === "2" || step === "3";

  const initialInterestKey =
    contactInterestKeyFromSlug(sp.interest) ||
    (validStep ? "ependytika" : "");
  const initialInvestorProgramKey = validStep ? (STEP_TO_INVESTOR_KEY[step] ?? "") : "";

  return (
    <SiteLayout>
      <div className="bg-linear-to-b from-[#030815] via-[#52545a] to-[#061238] px-4 pb-12 pt-30 sm:px-6 sm:pb-14 sm:pt-32 md:pt-36 lg:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="min-w-0">
            <h1
              className="contact-fade-up text-3xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-4xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("heading")}
            </h1>
            <div
              className="contact-fade-up mt-5 h-0.5 w-14 rounded-full bg-brand-gold opacity-90 sm:mt-6 sm:w-16"
              aria-hidden
            />
          </div>
          <div className="contact-fade-up contact-fade-up-delay-1 shrink-0">
            <TrackedContactLink
              href="/ektimisi"
              location="cta"
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark hover:shadow-md sm:w-auto md:px-10 md:py-3.5 md:text-base"
            >
              {t("heroCta")}
            </TrackedContactLink>
          </div>
        </div>
      </div>

      <div
        className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{
          background: "linear-gradient(180deg, #FCFCFC 0%, #EBEBEB 100%)",
        }}
      >
        <EpikoinoniaInfoStrip />
      </div>

      <div className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[900px]">
          <p className="contact-fade-up contact-fade-up-delay-1 mb-10 text-center text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
            {t("formIntro")}
          </p>
          <EpikoinoniaForm
            key={`${sp.interest ?? ""}-${sp.program ?? ""}`}
            initialInterestKey={initialInterestKey}
            initialInvestorProgramKey={initialInvestorProgramKey}
          />
        </div>
      </div>

      <SiteFooter />
    </SiteLayout>
  );
}
