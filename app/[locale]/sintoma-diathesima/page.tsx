import { TrackedContactLink } from "@/components/TrackedContactLink";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { UpcomingProjectCard } from "@/components/UpcomingProjectCard";
import { createPageMetadata } from "@/lib/metadata";
import { getUpcomingShowcaseProjects } from "@/lib/site";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "upcomingPage" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/sintoma-diathesima",
    locale,
  });
}

export default async function SintomaDiathesimaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "upcomingPage" });
  const projects = getUpcomingShowcaseProjects();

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

      <div className="bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-[900px]">
          <p className="contact-fade-up text-sm leading-relaxed text-[#333] sm:text-[15px]">
            {t("intro")}
          </p>
        </div>
      </div>

      <div className="bg-white px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <UpcomingProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>

      <section className="border-t border-neutral-200 bg-[#f9f7f5] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-normal text-[#1a1a1a] sm:text-[1.75rem]">
            {t("interestTitle")}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
            {t("interestBody")}
          </p>
          <TrackedContactLink
            href="/epikoinonia?interest=sintoma-diathesima"
            location="upcoming"
            className="mt-8 inline-flex border border-[#04124d] bg-[#04124d] px-8 py-2.5 text-sm font-medium tracking-wide text-white transition hover:bg-transparent hover:text-[#04124d]"
          >
            {t("interestButton")}
          </TrackedContactLink>
        </div>
      </section>

      <SiteFooter />
    </SiteLayout>
  );
}
