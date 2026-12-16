import { ProjectDetailGallery } from "@/components/ProjectDetailGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import Image from "next/image";

const PROJECT_HREF = "/erga/project-nikaia-loft-55";

// Image source paths — not UI text
const AIRBNB_PHOTO_SRCS = [
  "/yliko/Nikaia,Loft/New1.jpg",
  "/yliko/Nikaia,Loft/New2.jpg",
  "/yliko/Nikaia,Loft/New3.jpg",
  "/yliko/Nikaia,Loft/New4.jpg",
  "/yliko/Nikaia,Loft/New5.jpg",
  "/yliko/Nikaia,Loft/New6.jpg",
  "/yliko/Nikaia,Loft/New7.jpg",
  "/yliko/Nikaia,Loft/New8.jpg",
  "/yliko/Nikaia,Loft/New9.jpg",
] as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "anakainiseis.airbnb" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/anakainiseis/airbnb",
    locale,
  });
}

export default async function AnakainisiAirbnbPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("anakainiseis.airbnb");
  const tCommon = await getTranslations("common");

  const introParagraphs = t.raw("introParagraphs") as string[];
  const whyItems = t.raw("whyChoose.items") as { title: string; text: string }[];
  const photoAlts = t.raw("gallery.photos") as { alt: string }[];

  const galleryItems = AIRBNB_PHOTO_SRCS.map((src, i) => ({
    src,
    alt: photoAlts[i]?.alt ?? "",
  }));

  return (
    <SiteLayout mainClassName="site-main bg-white">
      {/* Hero */}
      <section className="relative min-h-[min(85vh,820px)] w-full overflow-hidden">
        <Image
          src={AIRBNB_PHOTO_SRCS[0]}
          alt={t("heroImageAlt")}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#030815]/80 via-[#1a1d2e]/65 to-[#061238]/90" />
        <div className="relative z-10 mx-auto flex min-h-[min(85vh,820px)] max-w-[1200px] flex-col justify-end gap-8 px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 md:flex-row md:items-end md:justify-between md:gap-10 md:pt-40 lg:px-8">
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
              href="/ektimisi?service=airbnb"
              location="cta"
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#1a1508] shadow-sm transition hover:bg-brand-gold-dark hover:shadow-md sm:w-auto md:px-10 md:py-3.5 md:text-base"
            >
              {t("heroCta")}
            </TrackedContactLink>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section
        className="border-b border-black/5 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{ background: "linear-gradient(180deg, #FCFCFC 0%, #F4F2EF 100%)" }}
      >
        <div className="mx-auto max-w-[720px]">
          <h2
            className="text-center text-2xl font-normal tracking-tight text-[#1a1a1a] sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("introTitle")}
          </h2>
          <div className="mx-auto mt-4 h-px max-w-[200px] bg-linear-to-r from-transparent via-brand-gold/80 to-transparent" />
          <div className="mt-10 space-y-6 text-center text-[15px] leading-relaxed text-[#444] sm:text-base">
            {introParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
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
                className="rounded-2xl border border-black/6 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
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

      {/* Gallery */}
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
            {t("gallery.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-[#555] sm:text-[15px]">
            {t("gallery.subtitle")}
          </p>
          <div className="mt-10">
            <ProjectDetailGallery
              items={galleryItems}
              columnsClass="md:grid-cols-2 xl:grid-cols-3"
            />
          </div>
          <div className="mt-10 text-center">
            <Link
              href={PROJECT_HREF}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#04124d] transition hover:text-brand-gold"
            >
              {t("gallery.viewProject")}
              <span aria-hidden>→</span>
            </Link>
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
            href="/epikoinonia?interest=prosfora"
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
