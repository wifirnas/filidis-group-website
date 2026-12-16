"use client";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SocialLinks } from "@/components/SocialLinks";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { Link } from "@/i18n/navigation";
import { ANAKAINISEIS_ROUTE_KEYS } from "@/lib/anakainiseis-routes";
import { FOOTER_AREA_SLUGS, serviceAreaPath } from "@/lib/service-areas";
import { SITE } from "@/lib/site";
import { useTranslations } from "next-intl";
import Image from "next/image";

const MAIN_HREFS = [
  { key: "company" as const, href: "/etaireia" },
  { key: "projects" as const, href: "/erga" },
  { key: "invest" as const, href: "/ependytika-programmata" },
  { key: "contact" as const, href: "/epikoinonia" },
];

const LEGAL_HREFS = [
  { key: "terms" as const, href: "/oroi-xrisis" },
  { key: "privacy" as const, href: "/politiki-aporritou" },
];

const AGENCY_URL = "https://wegetitdoneai.com/";

const linkClassName = "text-sm text-white/70 transition hover:text-brand-gold";

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 5h5v5M19 5l-9 9M10 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SiteFooter() {
  const t = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const tCommon = useTranslations("common");
  const tPerioxes = useTranslations("perioxes");

  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="font-heading text-xl text-white">{SITE.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {tFooter("blurb")}
            </p>
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-white/45 uppercase">
                {tCommon("social")}
              </p>
              <SocialLinks
                className="mt-3 flex items-center gap-4"
                linkClassName="text-white/55 transition hover:text-brand-gold"
                iconClassName="h-5 w-5"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-gold uppercase">
              {tCommon("navigation")}
            </p>
            <ul className="mt-4 space-y-2.5">
              {MAIN_HREFS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {t(link.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/odigoi" className={linkClassName}>
                  {tCommon("guides")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-gold uppercase">
              {t("renovations")}
            </p>
            <ul className="mt-4 space-y-2.5">
              {ANAKAINISEIS_ROUTE_KEYS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClassName}>
                    {t(`renoShort.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-gold uppercase">
              {tFooter("areas")}
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_AREA_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link href={serviceAreaPath(slug)} className={linkClassName}>
                    {tPerioxes(`areas.${slug}.name`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/perioxes" className={linkClassName}>
                  {tPerioxes("homeSection.seeAll")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-gold uppercase">
              {t("contact")}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="leading-relaxed">{SITE.address}</li>
              {SITE.phones.map((phone) => (
                <li key={phone}>
                  <TrackedPhoneLink
                    phone={phone}
                    location="footer"
                    className="transition hover:text-brand-gold"
                  />
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition hover:text-brand-gold"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-4 px-4 py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-6 sm:text-left lg:px-8">
          <div className="flex min-w-0 flex-col items-center gap-2 sm:items-start">
            <p className="text-xs text-white/45">
              {tFooter("copyright", {
                year: new Date().getFullYear(),
                name: SITE.name,
              })}
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:justify-start">
              {LEGAL_HREFS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-white/45 transition hover:text-white/75"
                  >
                    {tCommon(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hidden h-10 w-px shrink-0 bg-white/15 sm:block"
            aria-hidden
          />

          <div className="flex min-w-0 max-w-full flex-col items-center sm:items-end">
            <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs text-white/45 sm:justify-end">
              <span className="whitespace-nowrap">{tFooter("designedBy")}</span>
              <a
                href={AGENCY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tFooter("agencyAria")}
                className="group inline-flex max-w-full items-center gap-1.5 rounded-sm text-white/80 transition hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
                  <Image
                    src="/branding/wegetitdone.png"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </span>
                <span className="font-medium tracking-tight text-white/90 transition group-hover:text-brand-gold">
                  {tFooter("agencyName")}
                </span>
                <ExternalLinkIcon className="h-3 w-3 shrink-0 opacity-55 transition group-hover:opacity-90" />
              </a>
            </div>
            <p className="mt-1 max-w-full text-[10px] leading-tight tracking-[0.14em] text-white/35 uppercase">
              {tFooter("agencyTagline")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
