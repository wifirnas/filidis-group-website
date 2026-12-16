"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

export type GalleryItem = { src: string; alt: string };

type Props = {
  items: GalleryItem[];
  /** CSS columns: 1 mobile, 2 md+ */
  columnsClass?: string;
};

export function ProjectDetailGallery({ items, columnsClass = "md:grid-cols-2" }: Props) {
  const t = useTranslations("gallery");
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (dir: -1 | 1) => {
      setOpen((i) => {
        if (i === null || items.length < 2) return i;
        return (i + dir + items.length) % items.length;
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, go]);

  if (items.length === 0) return null;

  return (
    <>
      <div className={`grid grid-cols-1 gap-3 sm:gap-4 ${columnsClass}`}>
        {items.map((item, i) => (
          <button
            key={item.src + i}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-200 text-left shadow-sm ring-1 ring-black/5 transition hover:ring-[#04124d]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={90}
            />
            <span className="sr-only">{t("zoom", { alt: item.alt })}</span>
          </button>
        ))}
      </div>

      {open !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={t("lightboxAria")}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1.5 text-sm text-white transition hover:bg-white/20"
          >
            {t("close")}
          </button>
          {items.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:left-4"
                aria-label={t("previous")}
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4-4.6-4.6z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:right-4"
                aria-label={t("next")}
              >
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="m8.6 7.4 1.4-1.4 6 6-6 6-1.4-1.4 4.6-4.6z" />
                </svg>
              </button>
            </>
          ) : null}
          <div className="relative h-[min(90vh,1200px)] w-full max-w-[min(96vw,1400px)]">
            <Image
              src={items[open].src}
              alt={items[open].alt}
              fill
              className="object-contain"
              sizes="100vw"
              quality={90}
              priority
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
