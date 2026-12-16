"use client";

import type { ShowcaseProject } from "@/lib/site";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="currentColor" aria-hidden>
      <path d="M44 108a4 4 0 0 1-2.8-1.2 4 4 0 0 1 0-5.6L78.3 64 41.2 26.8a4 4 0 1 1 5.6-5.6l40 40a4 4 0 0 1 0 5.6l-40 40A4 4 0 0 1 44 108z" />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

function AreaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
      <path d="M4 10h16M10 4v16" />
    </svg>
  );
}

function TypeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
    </svg>
  );
}

type Props = {
  project: ShowcaseProject;
  className?: string;
};

export function ResidentialRenovationCard({ project, className = "" }: Props) {
  const t = useTranslations("showcase");
  const tStatus = useTranslations("projectStatus");
  const tCommon = useTranslations("common");
  const { href, image, id, status } = project;

  const title = t(`${id}.title`);
  const location = t(`${id}.location`);
  const area = t(`${id}.area`);
  const type = t(`${id}.type`);
  const description = t(`${id}.description`);

  const badgeLabel =
    status === "completed"
      ? tStatus("completed")
      : status === "completing_soon"
        ? tStatus("completingSoon")
        : tStatus("inProgress");

  const badgeClass =
    status === "completed"
      ? "bg-brand-navy text-white"
      : "bg-brand-gold text-[#1a1508]";

  return (
    <article className={`flex h-full flex-col ${className}`}>
      <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-black/[0.06] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
        <Link href={href} className="relative block aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className={`object-cover transition duration-300 ease-out group-hover:scale-[1.04] ${
              status !== "completed" ? "scale-[1.02] blur-[2.5px]" : ""
            }`}
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
            quality={90}
          />
          {status !== "completed" ? (
            <div className="pointer-events-none absolute inset-0 bg-white/25" aria-hidden />
          ) : null}
          <span
            className={`absolute left-3 top-3 z-10 rounded-md px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] sm:left-4 sm:top-4 sm:px-3 sm:text-[11px] ${badgeClass}`}
          >
            {badgeLabel}
          </span>
        </Link>

        <div className="flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6">
          <h3
            className="text-lg font-normal leading-snug text-text-heading sm:text-xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            <Link href={href} className="transition hover:text-brand-navy">
              {title}
            </Link>
          </h3>

          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted sm:text-[13px]">
            <li className="inline-flex items-center gap-1.5">
              <PinIcon className="h-3.5 w-3.5 shrink-0 text-brand-gold" />
              <span>{location}</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <AreaIcon className="h-3.5 w-3.5 shrink-0 text-brand-gold" />
              <span>{area}</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <TypeIcon className="h-3.5 w-3.5 shrink-0 text-brand-gold" />
              <span>{type}</span>
            </li>
          </ul>

          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[#555]">
            {description}
          </p>

          <Link
            href={href}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-navy transition hover:text-brand-gold-dark"
          >
            <span>{tCommon("viewProject")}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
