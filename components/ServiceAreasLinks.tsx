"use client";

import { Link } from "@/i18n/navigation";
import {
  FOOTER_AREA_SLUGS,
  serviceAreaPath,
  type ServiceAreaSlug,
} from "@/lib/service-areas";
import { useTranslations } from "next-intl";

type Props = {
  /** Compact link row for service / project pages */
  variant?: "section" | "inline";
  className?: string;
  exclude?: ServiceAreaSlug;
};

export function ServiceAreasLinks({
  variant = "section",
  className = "",
  exclude,
}: Props) {
  const t = useTranslations("perioxes");
  const slugs = FOOTER_AREA_SLUGS.filter((s) => s !== exclude);

  if (variant === "inline") {
    return (
      <p className={`text-sm leading-relaxed text-[#555] ${className}`}>
        <span className="font-medium text-[#04124d]">{t("servedLabel")} </span>
        {slugs.map((slug, i) => (
          <span key={slug}>
            {i > 0 ? " · " : null}
            <Link
              href={serviceAreaPath(slug)}
              className="text-[#04124d] underline-offset-2 transition hover:text-brand-gold hover:underline"
            >
              {t(`areas.${slug}.name`)}
            </Link>
          </span>
        ))}
      </p>
    );
  }

  return (
    <section className={`px-4 py-12 sm:px-6 sm:py-14 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-[1100px] text-center">
        <h2
          className="text-2xl font-normal tracking-tight text-[#04124d] sm:text-[1.65rem]"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {t("homeSection.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#555] sm:text-[15px]">
          {t("homeSection.subtitle")}
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 sm:gap-x-3">
          {slugs.map((slug) => (
            <li key={slug}>
              <Link
                href={serviceAreaPath(slug)}
                className="inline-flex items-center rounded-full border border-[#04124d]/15 bg-white px-4 py-2 text-sm text-[#04124d] transition hover:border-brand-gold hover:text-brand-gold"
              >
                {t(`areas.${slug}.name`)}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/perioxes"
              className="inline-flex items-center rounded-full bg-[#04124d] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0a1f4d]"
            >
              {t("homeSection.seeAll")}
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
