import { ProjectCard } from "@/components/ProjectCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { UpcomingProjectCard } from "@/components/UpcomingProjectCard";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { getCompletedShowcaseProjects, getUpcomingShowcaseProjects } from "@/lib/site";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ergaPage" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/erga",
    locale,
  });
}

export default async function ErgaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ergaPage" });
  const completed = getCompletedShowcaseProjects();
  const upcoming = getUpcomingShowcaseProjects();

  return (
    <SiteLayout>
      <div className="bg-linear-to-b from-[#030815] via-[#52545a] to-[#061238] px-4 pb-12 pt-30 sm:px-6 sm:pb-14 sm:pt-32 md:pt-36 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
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
      </div>

      <div
        className="px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
        style={{
          background: "linear-gradient(180deg, #FCFCFC 0%, #EBEBEB 100%)",
        }}
      >
        <div className="mx-auto max-w-[900px]">
          <div className="space-y-5 text-sm leading-relaxed text-[#333] sm:text-[15px]">
            {(t.raw("intro") as string[]).map((text, i) => {
              const delayClass =
                i === 1 ? "contact-fade-up-delay-1" : i >= 2 ? "contact-fade-up-delay-2" : "";
              return (
                <p key={i} className={`contact-fade-up ${delayClass}`.trim()}>
                  {text}
                </p>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <h2
            className="text-xl font-semibold tracking-tight text-[#04124d] sm:text-2xl"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            {t("completedHeading")}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {completed.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </div>

      {upcoming.length > 0 ? (
        <div className="border-t border-neutral-100 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2
                className="text-xl font-semibold tracking-tight text-[#04124d] sm:text-2xl"
                style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
              >
                {t("upcomingHeading")}
              </h2>
              <Link
                href="/sintoma-diathesima"
                className="group inline-flex items-center gap-1 text-sm font-light text-[#04124d] transition hover:opacity-80 sm:text-[15px]"
              >
                <span>{t("seeAllUpcoming")}</span>
                <svg
                  className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 sm:h-4 sm:w-4"
                  viewBox="0 0 128 128"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M44 108a4 4 0 0 1-2.8-1.2 4 4 0 0 1 0-5.6L78.3 64 41.2 26.8a4 4 0 1 1 5.6-5.6l40 40a4 4 0 0 1 0 5.6l-40 40A4 4 0 0 1 44 108z" />
                </svg>
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((p) => (
                <UpcomingProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <SiteFooter />
    </SiteLayout>
  );
}
