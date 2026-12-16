"use client";

import { IMAGES } from "@/lib/site";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function HeroSection() {
  const t = useTranslations("home.hero");
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <Image
        src={IMAGES.hero}
        alt={t("imageAlt")}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-[7.5rem] text-center sm:px-10 sm:pt-32 md:pt-36">
        <h1 className="font-hero-title max-w-5xl text-4xl font-normal leading-snug tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl lg:text-7xl lg:leading-tight">
          {t("titleLine1")}
          <br />
          {t("titleLine2")}
        </h1>
      </div>
    </div>
  );
}
