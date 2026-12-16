import { CTASplit } from "@/components/CTASplit";
import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/HeroSection";
import { IntroSection } from "@/components/IntroSection";
import { ProjectsShowcaseSection } from "@/components/ProjectsShowcaseSection";
import { ServiceCards } from "@/components/ServiceCards";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { UpcomingProjectsSection } from "@/components/UpcomingProjectsSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { createPageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/",
    locale,
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <SiteLayout mainClassName="">
      <HeroSection />
      <IntroSection />
      <ServiceCards />
      <div className="h-8 bg-white sm:h-12" aria-hidden />
      <WhyChooseUs />
      <div className="h-10 bg-white sm:h-14" aria-hidden />
      <ProjectsShowcaseSection />
      <UpcomingProjectsSection />
      <TestimonialsSection />
      <CTASplit />
      <ContactSection />
      <SiteFooter />
    </SiteLayout>
  );
}
