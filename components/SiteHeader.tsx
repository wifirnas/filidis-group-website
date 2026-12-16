"use client";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/Logo";
import { NAV_STRUCTURE } from "@/components/nav-data";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/site";
import { useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";

function Chevron() {
  return (
    <svg className="ml-0.5 inline h-3 w-3 opacity-80" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
      <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.608-1.288.47C11.309 18.135 7.775 14.601 6.23 10.207c-.138-.519-.106-1.006.17-1.288l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H3.75A2.25 2.25 0 001.5 4.5v2.25z"
      />
    </svg>
  );
}

export function SiteHeader() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openDropdown]);

  function closeMobileMenu() {
    setOpen(false);
    setOpenDropdown(null);
  }

  return (
    <header
      className={`w-full transition-colors duration-300 ${
        scrolled ? "bg-black/70 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Logo light />

        <nav className="hidden flex-1 justify-center xl:flex" aria-label={tCommon("mainNav")}>
          <ul className="flex items-center gap-6 text-[13px] font-medium tracking-wide text-white">
            {NAV_STRUCTURE.map((item) => {
              const label = t(item.key);
              const dropdownOpen = openDropdown === item.key;
              const menuId = `${dropdownId}-${item.key}`;

              return (
                <li
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => "children" in item && setOpenDropdown(item.key)}
                  onMouseLeave={() => "children" in item && setOpenDropdown(null)}
                >
                  {"children" in item ? (
                    <>
                      <button
                        type="button"
                        className="inline-flex items-center gap-0.5 whitespace-nowrap text-white/95 transition hover:text-white"
                        aria-expanded={dropdownOpen}
                        aria-haspopup="true"
                        aria-controls={menuId}
                        onClick={() =>
                          setOpenDropdown((current) => (current === item.key ? null : item.key))
                        }
                      >
                        {label}
                        <Chevron />
                      </button>
                      <div
                        id={menuId}
                        className={`absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 transition ${
                          dropdownOpen ? "visible opacity-100" : "invisible opacity-0"
                        }`}
                      >
                        <div className="rounded-md border border-white/10 bg-[#1a1a1a]/95 py-2 text-left text-[12px] shadow-xl backdrop-blur-md">
                          {item.children.map((c) => (
                            <Link
                              key={c.href}
                              href={c.href}
                              className="block px-4 py-2 text-white/90 transition hover:bg-white/10 hover:text-white"
                            >
                              {t(`${item.labelsNs}.${c.key}`)}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center whitespace-nowrap text-white/95 transition hover:text-white"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <PhoneIcon />
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 whitespace-nowrap tracking-wide">
              {SITE.phones.map((phone, i) => (
                <span key={phone} className="inline-flex items-center gap-2">
                  {i > 0 ? <span className="text-white/40" aria-hidden>|</span> : null}
                  <TrackedPhoneLink phone={phone} location="header" />
                </span>
              ))}
            </span>
          </div>
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="rounded-md border border-white/25 p-2 text-white"
            aria-expanded={open}
            aria-label={tCommon("menu")}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/90 px-4 py-4 xl:hidden">
          <ul className="space-y-3 text-sm text-white">
            {NAV_STRUCTURE.map((item) => (
              <li key={item.key}>
                {"children" in item ? (
                  <>
                    <span className="font-semibold">{t(item.key)}</span>
                    <ul className="mt-2 ml-2 space-y-2 border-l border-white/15 pl-3 text-white/85">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block py-0.5" onClick={closeMobileMenu}>
                            {t(`${item.labelsNs}.${c.key}`)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link href={item.href} className="font-semibold" onClick={closeMobileMenu}>
                    {t(item.key)}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-start gap-2 text-white">
            <PhoneIcon />
            <div className="flex flex-col gap-1">
              {SITE.phones.map((phone) => (
                <TrackedPhoneLink
                  key={phone}
                  phone={phone}
                  location="header"
                  className="font-semibold"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
