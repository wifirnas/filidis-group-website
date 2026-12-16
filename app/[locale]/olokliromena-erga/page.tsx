import { ProjectCard } from "@/components/ProjectCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { createPageMetadata } from "@/lib/metadata";
import { getCompletedShowcaseProjects } from "@/lib/site";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "completedPage" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/olokliromena-erga",
    locale,
  });
}

export default async function OlokliromenaErgaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "completedPage" });
  const projects = getCompletedShowcaseProjects();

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
          <p className="contact-fade-up text-sm leading-relaxed text-[#333] sm:text-[15px]">
            {t("intro")}
          </p>
        </div>
      </div>

      <div className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </div>

      <SiteFooter />
    </SiteLayout>
  );
}
