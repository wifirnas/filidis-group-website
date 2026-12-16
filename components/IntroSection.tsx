"use client";

import { SITE } from "@/lib/site";
import { useTranslations } from "next-intl";

export function IntroSection() {
  const t = useTranslations("home.intro");
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-2xl font-normal leading-snug text-[#1a1a1a] sm:text-3xl md:text-[2rem]">
          {t("title")}
        </h2>
        <p
          className="mt-8 text-sm leading-relaxed text-neutral-700 sm:text-[15px] [&_strong]:font-semibold [&_strong]:text-neutral-900"
          dangerouslySetInnerHTML={{ __html: t.raw("body").replaceAll("{name}", SITE.name) }}
        />
      </div>
    </section>
  );
}
