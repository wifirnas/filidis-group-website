"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

export type CarouselSlide = { src: string; alt: string };

type Props = {
  items: CarouselSlide[];
  /** e.g. aspect-[16/10] md:aspect-[21/9] */
  className?: string;
};

export function ProjectPropertyCarousel({ items, className }: Props) {
  const t = useTranslations("gallery");
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: -1 | 1) => {
      if (items.length < 2) return;
      setIndex((i) => (i + dir + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    if (items.length < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, items.length]);

  if (items.length === 0) return null;

  return (
    <div
      className={`relative w-full overflow-hidden bg-neutral-200 ${className ?? ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("carouselAria")}
    >
      <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] md:min-h-[min(70vh,720px)] md:aspect-auto md:h-[min(70vh,720px)]">
        <Image
          src={items[index].src}
          alt={items[index].alt}
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
          priority={index === 0}
        />
      </div>

      {items.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white shadow-sm backdrop-blur-[2px] transition hover:bg-black/45 sm:left-5 sm:h-12 sm:w-12"
            aria-label={t("previousPhoto")}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4-4.6-4.6z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white shadow-sm backdrop-blur-[2px] transition hover:bg-black/45 sm:right-5 sm:h-12 sm:w-12"
            aria-label={t("nextPhoto")}
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="m8.6 7.4 1.4-1.4 6 6-6 6-1.4-1.4 4.6-4.6z" />
            </svg>
          </button>
          <div className="pointer-events-none absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
            {items.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-white" : "w-1.5 bg-white/50"
                }`}
                aria-hidden
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
