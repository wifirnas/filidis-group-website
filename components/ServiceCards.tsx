"use client";

import { Link } from "@/i18n/navigation";
import { ANAKAINISEIS_ROUTE_KEYS } from "@/lib/anakainiseis-routes";
import { IMAGES } from "@/lib/site";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

const DESKTOP_IN_CARD_MQ = "(min-width: 1280px)";

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`ml-1 inline h-4 w-4 opacity-90 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden
    >
      <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function RenoLinks({
  onNavigate,
  className = "",
  linkClassName,
}: {
  onNavigate?: () => void;
  className?: string;
  linkClassName: string;
}) {
  const t = useTranslations("nav");
  return (
    <ul className={className}>
      {ANAKAINISEIS_ROUTE_KEYS.map((route) => (
        <li key={route.href}>
          <Link href={route.href} className={linkClassName} onClick={onNavigate}>
            {t(`reno.${route.key}`)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function RenoServiceCard({
  title,
  img,
  alt,
}: {
  title: string;
  img: string;
  alt: string;
}) {
  const t = useTranslations("home.services");
  const tCommon = useTranslations("common");
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const sheetTitleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    if (!window.matchMedia(DESKTOP_IN_CARD_MQ).matches) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (window.matchMedia(DESKTOP_IN_CARD_MQ).matches) {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <>
      <div
        ref={rootRef}
        className="group relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[5/4]"
        onMouseEnter={() => {
          if (window.matchMedia(DESKTOP_IN_CARD_MQ).matches) setOpen(true);
        }}
        onMouseLeave={() => {
          if (window.matchMedia(DESKTOP_IN_CARD_MQ).matches) setOpen(false);
        }}
      >
        <Image
          src={img}
          alt={alt}
          fill
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
          sizes="(max-width:768px) 100vw, 33vw"
        />
        <div
          className={`absolute inset-0 bg-black/35 transition duration-300 ${
            open ? "xl:bg-black/70" : "group-hover:bg-black/45"
          }`}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center sm:p-6">
          <button
            type="button"
            className="font-heading text-xl font-normal tracking-wide text-white drop-shadow-md transition sm:text-2xl md:text-[1.65rem]"
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-controls={menuId}
            onClick={() => setOpen((current) => !current)}
          >
            {title}
            <ChevronDown open={open} />
          </button>
          <nav
            id={menuId}
            aria-label={t("renoOptionsAria")}
            className={`absolute inset-x-4 bottom-4 top-20 hidden overflow-y-auto rounded-xl border border-white/15 bg-black/55 p-3 backdrop-blur-sm transition duration-300 xl:block ${
              open
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            <RenoLinks
              onNavigate={() => setOpen(false)}
              className="grid gap-2"
              linkClassName="block rounded-lg px-3 py-2.5 text-left text-[15px] font-medium text-white/95 transition hover:bg-white/15 hover:text-brand-gold"
            />
          </nav>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[60] xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          aria-label={tCommon("close")}
          onClick={() => setOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={sheetTitleId}
          className={`absolute overflow-y-auto bg-white shadow-[0_-12px_40px_rgba(0,0,0,0.25)] transition duration-300 ease-out max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[85vh] max-md:rounded-t-3xl md:left-1/2 md:top-1/2 md:max-h-[min(80vh,640px)] md:w-[min(100%-3rem,28rem)] md:-translate-x-1/2 md:rounded-2xl md:shadow-[0_24px_80px_rgba(0,0,0,0.3)] ${
            open
              ? "translate-y-0 opacity-100 max-md:translate-y-0 md:-translate-y-1/2 md:scale-100"
              : "opacity-0 max-md:translate-y-full md:-translate-y-[45%] md:scale-95"
          }`}
        >
          <div className="sticky top-0 z-10 border-b border-neutral-100 bg-white px-5 pb-4 pt-3 md:rounded-t-2xl md:px-6 md:pt-5">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-neutral-300 md:hidden" aria-hidden />
            <div className="flex items-center justify-between gap-3">
              <h2 id={sheetTitleId} className="font-heading text-xl text-text-heading md:text-2xl">
                {title}
              </h2>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
                aria-label={tCommon("closeMenu")}
                onClick={() => setOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>
            <p className="mt-1 text-sm text-text-muted">{t("renoSheetHint")}</p>
          </div>
          <nav
            aria-label={t("renoOptionsAria")}
            className="px-4 py-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:px-5 md:pb-5"
          >
            <RenoLinks
              onNavigate={() => setOpen(false)}
              className="divide-y divide-neutral-100 md:grid md:grid-cols-1 md:gap-1 md:divide-y-0"
              linkClassName="flex min-h-14 items-center rounded-xl px-3 py-4 text-[15px] font-medium text-text-heading transition hover:bg-neutral-50 active:bg-neutral-100 md:min-h-12 md:px-4"
            />
          </nav>
        </div>
      </div>
    </>
  );
}

export function ServiceCards() {
  const t = useTranslations("home.services");
  const cards = [
    {
      title: t("saleTitle"),
      href: "/erga" as const,
      img: IMAGES.cardSale,
      alt: t("saleAlt"),
    },
    {
      title: t("renoTitle"),
      href: null,
      img: IMAGES.cardReno,
      alt: t("renoAlt"),
    },
    {
      title: t("worksTitle"),
      href: "/erga" as const,
      img: IMAGES.cardWorks,
      alt: t("worksAlt"),
    },
  ];

  return (
    <section className="bg-white px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1400px] gap-5 md:grid-cols-3 md:gap-6">
        {cards.map((c) =>
          c.href ? (
            <Link
              key={c.title}
              href={c.href}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[5/4]"
            >
              <Image
                src={c.img}
                alt={c.alt}
                fill
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                sizes="(max-width:768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/45" />
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <p className="font-heading text-xl font-normal tracking-wide text-white drop-shadow-md sm:text-2xl md:text-[1.65rem]">
                  {c.title}
                </p>
              </div>
            </Link>
          ) : (
            <RenoServiceCard key={c.title} title={c.title} img={c.img} alt={c.alt} />
          ),
        )}
      </div>
    </section>
  );
}
