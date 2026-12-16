"use client";

import { TrackedContactLink } from "@/components/TrackedContactLink";
import { Link } from "@/i18n/navigation";
import { IMAGES } from "@/lib/site";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function CTASplit() {
  const t = useTranslations("home.cta");
  return (
    <section className="grid md:grid-cols-2">
      <div className="relative min-h-[320px]">
        <Image
          src={IMAGES.ctaOwners}
          alt={t("ownersAlt")}
          fill
          className="object-cover"
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-12 text-center text-white">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-white/90">{t("ownersEyebrow")}</p>
          <h2 className="font-heading mt-4 max-w-md text-2xl font-normal leading-snug sm:text-[1.65rem]">
            {t("ownersTitle")}
          </h2>
          <TrackedContactLink
            href="/ektimisi"
            location="cta"
            className="mt-8 inline-flex border border-white px-8 py-2.5 text-sm font-medium tracking-wide text-white transition hover:bg-white hover:text-neutral-900"
          >
            {t("ownersButton")}
          </TrackedContactLink>
        </div>
      </div>
      <div className="relative min-h-[320px]">
        <Image
          src={IMAGES.ctaBuyers}
          alt={t("buyersAlt")}
          fill
          className="object-cover"
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-12 text-center text-white">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-white/90">{t("buyersEyebrow")}</p>
          <h2 className="font-heading mt-4 max-w-md text-2xl font-normal leading-snug sm:text-[1.65rem]">
            {t("buyersTitle")}
          </h2>
          <Link
            href="/erga"
            className="mt-8 inline-flex border border-white px-8 py-2.5 text-sm font-medium tracking-wide text-white transition hover:bg-white hover:text-neutral-900"
          >
            {t("buyersButton")}
          </Link>
        </div>
      </div>
    </section>
  );
}
