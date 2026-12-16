"use client";

import { TrackedContactLink } from "@/components/TrackedContactLink";
import { IMAGES, SITE } from "@/lib/site";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function WhyChooseUs() {
  const t = useTranslations("home.why");
  const name = SITE.name;
  return (
    <section className="bg-[#f9f7f5] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24">
        <div className="order-2 lg:order-1">
          <h3 className="font-heading text-3xl font-normal leading-snug tracking-tight text-[#1a1a1a] sm:text-4xl md:text-[2.35rem] md:leading-[1.2]">
            {t("title")}
          </h3>
          <div className="mt-5 h-0.5 w-14 rounded-full bg-brand-gold sm:mt-6 sm:w-16" />
          <div className="mt-8 max-w-xl space-y-6 text-base leading-[1.75] text-[#555] sm:text-lg sm:leading-[1.8] [&_strong]:font-semibold [&_strong]:text-[#2a2a2a]">
            <p dangerouslySetInnerHTML={{ __html: t.raw("p1").replaceAll("{name}", name) }} />
            <p dangerouslySetInnerHTML={{ __html: t.raw("p2") }} />
            <p dangerouslySetInnerHTML={{ __html: t.raw("p3") }} />
          </div>
          <TrackedContactLink
            href="/ektimisi"
            location="why"
            className="group mt-10 inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-gold px-10 py-4 text-base font-semibold tracking-wide text-[#1a1508] shadow-[0_8px_24px_-8px_rgba(168,139,74,0.55)] transition duration-200 hover:bg-brand-gold-dark hover:shadow-[0_12px_28px_-8px_rgba(168,139,74,0.65)]"
          >
            {t("cta")}
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </TrackedContactLink>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative">
            <div className="absolute -inset-3 rounded-2xl bg-black/[0.04] sm:-inset-4" />
            <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[4/3] w-full sm:aspect-[5/4] lg:aspect-[4/3]">
                <Image
                  src={IMAGES.whyUs}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
