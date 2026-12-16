import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { createPageMetadata } from "@/lib/metadata";
import { ETAIREIA_PAGE } from "@/lib/site";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "etaireia" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/etaireia",
    locale,
  });
}

export default async function EtaireiaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "etaireia" });
  const { aboutImage, philosophyImage } = ETAIREIA_PAGE;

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
        className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
        style={{
          background: "linear-gradient(180deg, #FCFCFC 0%, #EBEBEB 100%)",
        }}
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-5">
            <h2
              className="contact-fade-up text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("about.title")}
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-[#333] sm:text-[15px]">
              {(t.raw("about.paragraphs") as string[]).map((text, i) => (
                <p key={i} className="contact-fade-up">
                  {text}
                </p>
              ))}
            </div>
          </div>
          <div className="contact-fade-up contact-fade-up-delay-1 relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-[0_20px_50px_-20px_rgba(4,18,77,0.25)]">
            <Image
              src={aboutImage}
              alt={t("about.imageAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>

      <div className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="contact-fade-up relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-[0_20px_50px_-20px_rgba(4,18,77,0.2)] lg:order-1">
            <Image
              src={philosophyImage}
              alt={t("philosophy.imageAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="lg:order-2 space-y-5">
            <h2
              className="contact-fade-up text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("philosophy.title")}
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-[#333] sm:text-[15px]">
              {(t.raw("philosophy.paragraphs") as string[]).map((text, i, arr) => (
                <p
                  key={i}
                  className={
                    i === arr.length - 1
                      ? "contact-fade-up contact-fade-up-delay-1 font-semibold text-brand-navy"
                      : "contact-fade-up"
                  }
                >
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </SiteLayout>
  );
}
