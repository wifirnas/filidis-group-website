import { Link } from "@/i18n/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { createPageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getLocale } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "notFound" });
  return {
    ...createPageMetadata({
      title: t("metaTitle"),
      description: t("metaDescription"),
      path: "/404",
      locale,
    }),
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function NotFound() {
  const locale = await getLocale();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "notFound" });
  const tCommon = await getTranslations({ locale, namespace: "nav" });

  const QUICK_LINKS = [
    { labelKey: "home" as const, href: "/" },
    { labelKey: "projects" as const, href: "/erga" },
    { labelKey: "contact" as const, href: "/epikoinonia" },
    { labelKey: "invest" as const, href: "/ependytika-programmata" },
  ] as const;

  return (
    <SiteLayout>
      <div className="relative overflow-hidden bg-linear-to-b from-[#030815] via-[#52545a] to-[#061238] px-4 pb-16 pt-30 sm:px-6 sm:pb-20 sm:pt-32 md:pt-36 lg:px-8">
        <div
          className="pointer-events-none absolute -right-16 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-brand-gold/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-white/5 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[min(58vh,520px)] max-w-[1400px] flex-col items-center justify-center text-center">
          <p
            className="contact-fade-up text-[11px] font-semibold tracking-[0.28em] text-brand-gold"
            aria-hidden
          >
            {t("errorCode")}
          </p>
          <p
            className="contact-fade-up contact-fade-up-delay-1 mt-6 font-heading text-[clamp(6rem,18vw,11rem)] font-normal leading-none tracking-tight text-white/95"
            aria-hidden
          >
            404
          </p>
          <div
            className="contact-fade-up contact-fade-up-delay-1 mt-6 h-0.5 w-14 rounded-full bg-brand-gold opacity-90 sm:w-16"
            aria-hidden
          />
          <h1 className="contact-fade-up contact-fade-up-delay-2 mt-8 max-w-2xl font-heading text-3xl font-normal leading-snug text-white sm:text-4xl">
            {t("heading")}
          </h1>
          <p className="contact-fade-up contact-fade-up-delay-2 mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-[15px]">
            {t("description")}
          </p>
          <div className="contact-fade-up contact-fade-up-delay-2 mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex border border-brand-gold bg-brand-gold px-8 py-2.5 text-sm font-medium tracking-wide text-[#1a1a1a] transition hover:bg-brand-gold-dark hover:border-brand-gold-dark"
            >
              {t("ctaHome")}
            </Link>
            <Link
              href="/epikoinonia"
              className="inline-flex border border-white/70 px-8 py-2.5 text-sm font-medium tracking-wide text-white transition hover:bg-white hover:text-neutral-900"
            >
              {t("ctaContact")}
            </Link>
          </div>
        </div>
      </div>

      <div
        className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{
          background: "linear-gradient(180deg, #FCFCFC 0%, #EBEBEB 100%)",
        }}
      >
        <div className="mx-auto max-w-[900px] text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            {t("quickLinksEyebrow")}
          </p>
          <h2 className="font-heading mt-3 text-2xl text-[#1a1a1a] sm:text-[1.65rem]">
            {t("quickLinksTitle")}
          </h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center justify-between rounded-sm border border-neutral-200 bg-white px-5 py-4 text-left text-sm text-neutral-700 shadow-sm transition hover:border-brand-gold/40 hover:shadow-md"
                >
                  <span className="font-medium group-hover:text-neutral-900">
                    {tCommon(link.labelKey)}
                  </span>
                  <svg
                    className="h-4 w-4 shrink-0 text-brand-gold transition group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SiteFooter />
    </SiteLayout>
  );
}
