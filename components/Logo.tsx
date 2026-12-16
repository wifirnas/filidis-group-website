"use client";

import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/site";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function Logo({ light = false }: { light?: boolean }) {
  const t = useTranslations("site");
  const tCommon = useTranslations("common");
  const tagline = t("tagline");

  return (
    <Link
      href="/"
      className={`flex shrink-0 items-center gap-2 sm:gap-3 ${light ? "drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]" : ""}`}
      aria-label={`${SITE.name} — ${tagline} — ${tCommon("homeAria")}`}
    >
      <Image
        src="/icon-removebg-preview.png"
        alt=""
        width={500}
        height={500}
        priority
        className="h-10 w-10 object-contain sm:h-11 sm:w-11 md:h-12 md:w-12"
      />
      <div className="flex min-w-0 flex-col items-center gap-0.5">
        <Image
          src="/name-removebg-preview.png"
          alt={SITE.name}
          width={765}
          height={300}
          priority
          className="h-8 w-auto max-w-[min(11rem,52vw)] object-contain object-center sm:h-9 sm:max-w-50 md:h-10 md:max-w-56"
        />
        <p className="w-full max-w-[min(11rem,52vw)] text-center text-[8px] leading-tight tracking-wide text-brand-gold drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)] sm:max-w-50 sm:text-[9px] md:max-w-56 md:text-[10px]">
          {tagline}
        </p>
      </div>
    </Link>
  );
}
