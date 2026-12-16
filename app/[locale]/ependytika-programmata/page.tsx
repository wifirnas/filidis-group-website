import { Link } from "@/i18n/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { createPageMetadata } from "@/lib/metadata";
import { IMAGES } from "@/lib/site";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ependytika" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/ependytika-programmata",
    locale,
  });
}

const PROGRAM_KEYS = ["goldenVisa", "buyRent", "flip"] as const;

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((text) => (
        <li key={text} className="flex gap-3 text-sm leading-relaxed text-[#333] sm:text-[15px]">
          <span className="mt-0.5 shrink-0 font-semibold text-brand-gold" aria-hidden>
            ✔
          </span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function EpendytikaProgrammataPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ependytika" });
  const tPrograms = await getTranslations({ locale, namespace: "investorPrograms" });

  const serviceItems = t.raw("services.items") as string[];
  const closingParagraphs = t.raw("closing.paragraphs") as string[];

  return (
    <SiteLayout>
      <div className="bg-linear-to-b from-[#030815] via-[#52545a] to-[#061238] px-4 pb-14 pt-30 sm:px-6 sm:pb-16 sm:pt-32 md:pt-36 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <p className="contact-fade-up text-[11px] font-semibold tracking-[0.22em] text-white/75">
            {t("eyebrow")}
          </p>
          <h1
            className="contact-fade-up contact-fade-up-delay-1 mt-3 font-heading text-3xl font-normal tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-[2.65rem] md:leading-tight"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("heading")}
          </h1>
          <p
            className="contact-fade-up contact-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            {t("subtitle")}
          </p>
          <div
            className="contact-fade-up contact-fade-up-delay-2 mt-6 h-0.5 w-14 rounded-full bg-brand-gold opacity-90 sm:mt-7 sm:w-16"
            aria-hidden
          />
        </div>
      </div>

      <section
        className="relative px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        style={{
          background: "linear-gradient(180deg, #FCFCFC 0%, #EBEBEB 100%)",
        }}
      >
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16">
          <div>
            <h2
              className="contact-fade-up text-2xl font-semibold tracking-tight text-[#04124d] sm:text-3xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("services.title")}
            </h2>
            <div
              className="contact-fade-up mt-4 h-0.5 w-12 rounded-full bg-brand-gold/90"
              aria-hidden
            />
            <ul className="contact-fade-up contact-fade-up-delay-1 mt-8 grid gap-3 sm:grid-cols-1 sm:gap-4">
              {serviceItems.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-4 rounded-lg border border-[#04124d]/[0.08] bg-white/80 px-4 py-3.5 shadow-[0_2px_16px_-6px_rgba(4,18,77,0.12)] backdrop-blur-sm transition hover:border-brand-gold/35 hover:shadow-[0_8px_28px_-10px_rgba(4,18,77,0.18)]"
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#04124d] text-xs font-semibold text-brand-gold"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-sm font-medium leading-snug text-[#222] sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="contact-fade-up contact-fade-up-delay-2 relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_24px_60px_-28px_rgba(4,18,77,0.45)] lg:mt-2">
            <Image
              src={IMAGES.cardSale}
              alt={t("services.imageAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#030815]/85 via-[#030815]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="font-heading text-lg leading-snug text-white sm:text-xl">
                {t("services.imageCaption")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className="contact-fade-up text-2xl font-semibold tracking-tight text-[#04124d] sm:text-3xl"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("strategies.title")}
            </h2>
            <p className="contact-fade-up contact-fade-up-delay-1 mt-4 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
              {t("strategies.subtitle")}
            </p>
            <div
              className="contact-fade-up mx-auto mt-6 h-0.5 w-12 rounded-full bg-brand-gold/90"
              aria-hidden
            />
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-7">
            {PROGRAM_KEYS.map((key, idx) => {
              const benefits = tPrograms.raw(`${key}.benefits`) as string[];
              return (
                <article
                  key={key}
                  className="contact-fade-up group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-linear-to-b from-white to-[#fafafa] shadow-[0_8px_32px_-16px_rgba(4,18,77,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-20px_rgba(4,18,77,0.28)]"
                  style={{ animationDelay: `${0.08 * idx}s` }}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-gold via-[#d4b87a] to-brand-gold-dark" />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#04124d] text-sm font-bold text-brand-gold shadow-inner">
                        {idx + 1}
                      </span>
                    </div>
                    <h3
                      className="font-heading mt-5 text-xl font-normal leading-snug text-[#04124d] sm:text-[1.35rem]"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      {tPrograms(`${key}.title`)}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                      {tPrograms(`${key}.description`)}
                    </p>
                    <div className="mt-6 border-t border-neutral-200/80 pt-5">
                      <CheckList items={benefits} />
                    </div>
                    <Link
                      href={`/epikoinonia?interest=ependytika&program=${idx + 1}`}
                      className="mt-6 inline-flex w-full items-center justify-center border border-[#04124d]/20 bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#04124d] transition hover:border-brand-gold/50 hover:bg-[#04124d]/5"
                    >
                      {t("strategies.programCta")}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="border-y border-[#04124d]/[0.06] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        style={{
          background:
            "linear-gradient(180deg, var(--color-surface-cream) 0%, #f3f0eb 100%)",
        }}
      >
        <div className="mx-auto max-w-[820px] text-center">
          {closingParagraphs.map((text, i) => (
            <p
              key={i}
              className={`text-sm leading-relaxed text-[#333] sm:text-[15px]${i > 0 ? " mt-6" : ""}${i === closingParagraphs.length - 1 ? " font-semibold text-[#04124d]" : ""} contact-fade-up${i === 1 ? " contact-fade-up-delay-1" : i >= 2 ? " contact-fade-up-delay-2" : ""}`}
            >
              {text}
            </p>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#030815] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div
          className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-brand-gold/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-[900px] flex-col items-center text-center">
          <h2
            className="font-heading text-2xl font-normal text-white sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {t("cta.title")}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-[15px]">
            {t("cta.subtitle")}
          </p>
          <Link
            href="/epikoinonia?interest=ependytika"
            className="mt-8 inline-flex items-center justify-center border border-brand-gold bg-brand-gold px-10 py-3 text-sm font-semibold tracking-wide text-[#030815] transition hover:bg-transparent hover:text-brand-gold"
          >
            {t("cta.button")}
          </Link>
        </div>
      </section>

      <SiteFooter />
    </SiteLayout>
  );
}
