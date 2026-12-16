import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { IMAGES } from "@/lib/site";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";

// File names are technical identifiers (URL-encoded), not UI text
const KITCHEN_VIDEO_FILES = [
  "Μοσχάτο.mp4",
  "Νίκαια .mp4",
  "Πειραιάς 1.mp4",
  "Πειραιάς 2.mp4",
] as const;

function videoSrc(file: string) {
  return `/yliko/anakainisi-kouzinas/${encodeURIComponent(file)}`;
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "anakainiseis.kouzinas" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/anakainiseis/kouzinas",
    locale,
  });
}

export default async function AnakainisiKouzinasPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("anakainiseis.kouzinas");
  const tCommon = await getTranslations("common");

  const introParagraphs = t.raw("introParagraphs") as string[];
  const whyItems = t.raw("whyChoose.items") as { title: string; text: string }[];
  const videoItems = t.raw("videos.items") as { title: string }[];

  return (
    <SiteLayout mainClassName="site-main bg-white">
      {/* Hero */}
      <section className="relative min-h-[min(72vh,720px)] w-full overflow-hidden">
        <Image
          src={IMAGES.kouzinasHero}
          alt={t("heroImageAlt")}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030815]/80 via-[#1a1d2e]/65 to-[#061238]/90" />
        <div className="relative z-10 mx-auto flex min-h-[min(72vh,720px)] max-w-[1200px] flex-col justify-end gap-8 px-4 pb-14 pt-32 sm:px-6 sm:pb-16 sm:pt-36 md:flex-row md:items-end md:justify-between md:gap-10 md:pt-40 lg:px-8">
          <div className="min-w-0 max-w-3xl">
            <p
              className="contact-fade-up text-[11px] font-semibold tracking-[0.22em] text-white/80"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {tCommon("renovations").toLocaleUpperCase(locale)}
            </p>
            <h1
              className="contact-fade-up contact-fade-up-delay-1 mt-4 text-3xl font-normal leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl md:leading-[1.12]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {t("heading")}
            </h1>
            <p
              className="contact-fade-up contact-fade-up-delay-2 mt-5 max-w-2xl text-lg leading-relaxed text-white/92 sm:text-xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("subtitle")}
            </p>
          </div>
          <div className="contact-fade-up contact-fade-up-delay-2 shrink-0 md:pb-1">
            <TrackedContactLink
              href="/ektimisi?service=kouzinas"
              location="cta"
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark hover:shadow-md sm:w-auto md:px-10 md:py-3.5 md:text-base"
            >
              {t("heroCta")}
            </TrackedContactLink>
          </div>
        </div>
      </section>

      {/* Intro paragraphs */}
      <section
        className="border-b border-black/5 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{ background: "linear-gradient(180deg, #FCFCFC 0%, #F4F2EF 100%)" }}
      >
        <div className="mx-auto max-w-[720px] space-y-6 text-center text-[15px] leading-relaxed text-[#444] sm:text-base">
          {introParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2
            className="text-center text-2xl font-normal tracking-tight text-[#04124d] sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("whyChoose.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-[#555] sm:text-[15px]">
            {t("whyChoose.subtitle")}
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {whyItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
              >
                <h3
                  className="text-lg font-semibold text-[#04124d]"
                  style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#444] sm:text-[15px]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video projects */}
      <section
        className="border-t border-black/5 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{
          background: "linear-gradient(180deg, #f0eeeb 0%, #faf9f7 55%, #ffffff 100%)",
        }}
      >
        <div className="mx-auto max-w-[1200px]">
          <h2
            className="text-center text-2xl font-normal tracking-tight text-[#04124d] sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("videos.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-[#555] sm:text-[15px]">
            {t("videos.subtitle")}
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {videoItems.map((item, i) => (
              <article
                key={i}
                className="overflow-hidden rounded-2xl border border-black/[0.07] bg-[#0f0f12] shadow-[0_16px_50px_rgba(0,0,0,0.12)]"
              >
                <div className="relative aspect-video w-full bg-black">
                  <video
                    className="h-full w-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={t("videos.ariaTemplate", { title: item.title })}
                  >
                    <source src={videoSrc(KITCHEN_VIDEO_FILES[i])} type="video/mp4" />
                  </video>
                </div>
                <div className="border-t border-white/10 px-4 py-3 sm:px-5 sm:py-4">
                  <p className="text-sm font-semibold text-white sm:text-[15px]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-white/65 sm:text-[13px]">
                    {t("videos.cardLabel")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-linear-to-r from-[#04124d] to-[#0a1f4d] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-white/70">
              {t("cta.eyebrow")}
            </p>
            <p
              className="mt-2 text-lg text-white sm:text-xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("cta.text")}
            </p>
          </div>
          <Link
            href="/epikoinonia?interest=kouzinas"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark hover:shadow-md"
          >
            {tCommon("contact")}
          </Link>
        </div>
      </section>

      <SiteFooter />
    </SiteLayout>
  );
}
