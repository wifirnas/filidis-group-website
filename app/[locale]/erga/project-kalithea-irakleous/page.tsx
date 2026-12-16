import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects.kalithea" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga/project-kalithea-irakleous",
    locale,
  });
}

export default async function KallitheaProjectPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects.kalithea");
  const tUi = await getTranslations("projects.ui");
  const tCommon = await getTranslations("common");
  const tNav = await getTranslations("nav");

  const paragraphs = t.raw("paragraphs") as string[];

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
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-6">
                <h2
                  className="contact-fade-up text-2xl font-semibold tracking-tight text-[#04124d] sm:text-[1.65rem]"
                  style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
                >
                  {tUi("descriptionTitle")}
                </h2>

                <dl className="contact-fade-up grid gap-3 rounded-xl border border-[#e5e5e5] bg-white/90 p-5 text-sm text-[#333] shadow-sm sm:text-[15px]">
                  <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-[#04124d]">{tUi("specs.area")}</dt>
                    <dd>{t("specAreaValue")}</dd>
                  </div>
                  <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-[#04124d]">{tUi("specs.project")}</dt>
                    <dd>{t("specProjectValue")}</dd>
                  </div>
                  <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-[#04124d]">{tUi("specs.size")}</dt>
                    <dd>{t("specSizeValue")}</dd>
                  </div>
                  <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-[#04124d]">{tUi("specs.propertyType")}</dt>
                    <dd>{t("specPropertyTypeValue")}</dd>
                  </div>
                  <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-[#04124d]">{tUi("specs.floor")}</dt>
                    <dd>{t("specFloorValue")}</dd>
                  </div>
                  <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                    <dt className="font-semibold text-[#04124d]">{tUi("specs.yearBuilt")}</dt>
                    <dd>{t("specYearBuiltValue")}</dd>
                  </div>
                </dl>

                <div className="space-y-4 text-sm leading-relaxed text-[#333] sm:text-[15px]">
                  {paragraphs.map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
              </div>

              <div className="contact-fade-up lg:col-span-6">
                <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-2xl shadow-[0_24px_60px_-28px_rgba(4,18,77,0.35)] ring-1 ring-black/5">
                  <div className="relative aspect-6/11 w-full">
                    <Image
                      src="/yliko/kallithea-irakleous/main.png"
                      alt={t("heroImageAlt")}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 520px"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#030815] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-[1000px] space-y-8">
            <h2
              className="contact-fade-up text-center text-2xl font-semibold tracking-tight text-white sm:text-[1.65rem]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {tUi("videoTitle")}
            </h2>
            <div className="contact-fade-up overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
              <div className="relative aspect-video w-full bg-black/60">
                <video
                  controls
                  preload="metadata"
                  className="h-full w-full object-cover"
                >
                  <source src="/yliko/kallithea-irakleous/v24044gl0000d47h21nog65t92nng0r0.mp4" type="video/mp4" />
                  {tUi("videoFallback")}
                </video>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1400px] space-y-6">
            <h2
              className="contact-fade-up text-2xl font-semibold tracking-tight text-[#04124d] sm:text-[1.65rem]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {tUi("mapSectionTitle")}
            </h2>
            <div className="overflow-hidden rounded-2xl shadow-[0_16px_40px_-20px_rgba(4,18,77,0.25)] ring-1 ring-black/5">
              <div className="relative aspect-video w-full min-h-[280px] bg-neutral-100">
                <iframe
                  title={t("mapIframeTitle")}
                  src="https://maps.google.com/maps?q=Kallithea+Athens+Greece&hl=el&t=m&z=14&output=embed&iwloc=near"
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
