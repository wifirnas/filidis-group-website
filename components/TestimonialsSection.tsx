"use client";

import { StarRating } from "@/components/TestimonialCard";
import { IMAGES, SITE } from "@/lib/site";
import { GOOGLE_RATING, TESTIMONIALS } from "@/lib/testimonials";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const AUTO_ADVANCE_MS = 3000;

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="currentColor" aria-hidden>
      <path d="M44 108a4 4 0 0 1-2.8-1.2 4 4 0 0 1 0-5.6L78.3 64 41.2 26.8a4 4 0 1 1 5.6-5.6l40 40a4 4 0 0 1 0 5.6l-40 40A4 4 0 0 1 44 108z" />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function TestimonialsSection() {
  const t = useTranslations("home.testimonials");
  const tReviews = useTranslations("testimonials");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const scrollRaf = useRef<number | null>(null);
  const activeRef = useRef(0);

  const updateActiveFromScroll = useCallback(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const cards = root.querySelectorAll<HTMLElement>("[data-testimonial-card]");
    const rr = root.getBoundingClientRect();
    let best = 0;
    let bestRatio = 0;
    cards.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const visible = Math.min(r.right, rr.right) - Math.max(r.left, rr.left);
      if (visible <= 0) return;
      const ratio = visible / r.width;
      if (ratio > bestRatio) {
        bestRatio = ratio;
        best = i;
      }
    });
    activeRef.current = best;
    setActive(best);
  }, []);

  const onScroll = useCallback(() => {
    if (scrollRaf.current != null) cancelAnimationFrame(scrollRaf.current);
    scrollRaf.current = requestAnimationFrame(updateActiveFromScroll);
  }, [updateActiveFromScroll]);

  useEffect(() => {
    updateActiveFromScroll();
  }, [updateActiveFromScroll]);

  const scrollToCard = useCallback((i: number) => {
    const root = scrollerRef.current;
    if (!root) return;
    const card = root.querySelectorAll<HTMLElement>("[data-testimonial-card]")[i];
    if (!card) return;
    root.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || TESTIMONIALS.length < 2) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      const next = (activeRef.current + 1) % TESTIMONIALS.length;
      scrollToCard(next);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused, scrollToCard]);

  return (
    <section
      id="kritikes"
      className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <Image
        src={IMAGES.testimonialsBg}
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
        aria-hidden
      />
      <div className="absolute inset-0 bg-surface-cream/92" aria-hidden />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="text-center">
          <h2
            id="testimonials-heading"
            className="font-heading text-2xl font-normal text-[#1a1a1a] sm:text-3xl md:text-[2rem]"
          >
            {t("title")}
          </h2>

          <div className="mt-6 inline-flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <div className="flex items-center gap-3">
              <StarRating
                rating={GOOGLE_RATING.score}
                className="[&_svg]:h-5 [&_svg]:w-5 sm:[&_svg]:h-6 sm:[&_svg]:w-6"
              />
              <span className="text-2xl font-semibold text-[#04124d] sm:text-3xl">
                {GOOGLE_RATING.score.toFixed(1)}
              </span>
            </div>
            <span className="hidden text-neutral-400 sm:inline" aria-hidden>
              ·
            </span>
            <p className="text-sm text-[#555] sm:text-[15px]">
              {GOOGLE_RATING.count} {t("reviewsOnGoogle")}
            </p>
          </div>
        </div>

        <div className="relative mt-10 sm:mt-12">
          <div
            ref={scrollerRef}
            onScroll={onScroll}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
            role="region"
            aria-roledescription="carousel"
            aria-label={t("carouselAria")}
            tabIndex={0}
          >
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                data-testimonial-card
                className="w-[min(360px,calc(100vw-2rem))] shrink-0 snap-start snap-always sm:w-[min(340px,calc(50vw-2.5rem))] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <article className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-md shadow-black/[0.06] sm:p-7">
                  <StarRating rating={item.rating} />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#555] sm:text-[15px]">
                    <p className="break-words [overflow-wrap:anywhere]">
                      &ldquo;{tReviews(`items.${item.id}.text`)}&rdquo;
                    </p>
                  </blockquote>
                  <footer className="mt-5 border-t border-neutral-100 pt-4">
                    <p className="font-medium text-[#04124d]">{tReviews(`items.${item.id}.author`)}</p>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
                      <GoogleIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Google</span>
                    </div>
                  </footer>
                </article>
              </div>
            ))}
          </div>

          <div
            className="mt-6 flex justify-center gap-2 sm:mt-8"
            role="tablist"
            aria-label={t("carouselAria")}
          >
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={t("goToReview", { n: i + 1 })}
                onClick={() => scrollToCard(i)}
                className={`h-2 w-2 rounded-full transition sm:h-2.5 sm:w-2.5 ${
                  i === active ? "bg-[#04124d]" : "bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <a
            href={SITE.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#04124d] transition hover:opacity-80 sm:text-[15px]"
          >
            <span>{t("seeAllOnGoogle")}</span>
            <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
