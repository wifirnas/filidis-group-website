"use client";

import { ProjectCard } from "@/components/ProjectCard";
import { Link } from "@/i18n/navigation";
import { getCompletedShowcaseProjects } from "@/lib/site";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

function BlueprintIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 21V3h16v18H4zm2-2h12V5H6v14zm3-3h2v2H9v-2zm0-4h2v2H9v-2zm4 4h2v2h-2v-2zm0-4h2v2h-2v-2zm-4-4h2v2H9V8zm4 0h2v2h-2V8z"
        fill="currentColor"
      />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="currentColor" aria-hidden>
      <path d="M44 108a4 4 0 0 1-2.8-1.2 4 4 0 0 1 0-5.6L78.3 64 41.2 26.8a4 4 0 1 1 5.6-5.6l40 40a4 4 0 0 1 0 5.6l-40 40A4 4 0 0 1 44 108z" />
    </svg>
  );
}

function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 128 128" fill="currentColor" aria-hidden>
      <path d="M84 108a4 4 0 0 1-2.8-1.2l-40-40a4 4 0 0 1 0-5.6l40-40a4 4 0 1 1 5.6 5.6L49.7 64l36.1 37.2a4 4 0 0 1-2.8 6.8z" />
    </svg>
  );
}

export function ProjectsShowcaseSection() {
  const t = useTranslations("home.projects");
  const projects = useMemo(() => getCompletedShowcaseProjects(), []);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const scrollRaf = useRef<number | null>(null);

  const updateActiveFromScroll = useCallback(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const cards = root.querySelectorAll<HTMLElement>("[data-project-card]");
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
    setActive(best);
  }, []);

  const onScroll = useCallback(() => {
    if (scrollRaf.current != null) cancelAnimationFrame(scrollRaf.current);
    scrollRaf.current = requestAnimationFrame(updateActiveFromScroll);
  }, [updateActiveFromScroll]);

  useEffect(() => {
    updateActiveFromScroll();
  }, [updateActiveFromScroll]);

  const scrollToCard = (i: number) => {
    const root = scrollerRef.current;
    const card = root?.querySelectorAll<HTMLElement>("[data-project-card]")[i];
    card?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  const total = projects.length;
  if (total === 0) return null;

  const canGoPrev = active > 0;
  const canGoNext = active < total - 1;

  const goPrev = () => {
    if (!canGoPrev) return;
    scrollToCard(active - 1);
  };

  const goNext = () => {
    if (!canGoNext) return;
    scrollToCard(active + 1);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const navBtnClass =
    "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#04124d]/12 bg-white/85 text-[#04124d] shadow-sm backdrop-blur-[2px] transition hover:border-[#04124d]/25 hover:bg-white hover:shadow-md disabled:pointer-events-none disabled:opacity-0 sm:h-10 sm:w-10";

  return (
    <section id="erga-preview" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="erga-heading">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <BlueprintIcon className="h-9 w-9 shrink-0 text-[#3e4553] sm:h-11 sm:w-11" />
            <h2
              id="erga-heading"
              className="text-2xl font-bold tracking-tight text-[#04124d] sm:text-3xl lg:text-[2rem]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {t("title")}
            </h2>
          </div>
          <Link
            href="/erga"
            className="group inline-flex items-center gap-1 self-start text-sm font-light text-[#04124d] transition hover:opacity-80 sm:self-auto sm:text-[15px]"
          >
            <span>{t("seeAll")}</span>
            <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        <div className="relative mt-10 sm:mt-12">
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            className={`${navBtnClass} left-1 sm:left-2`}
            aria-label={t("previousProject")}
          >
            <ChevronLeft className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            className={`${navBtnClass} right-1 sm:right-2`}
            aria-label={t("nextProject")}
          >
            <ChevronRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </button>

          <div
            ref={scrollerRef}
            onScroll={onScroll}
            onKeyDown={onKeyDown}
            className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label={t("carouselAria")}
            tabIndex={0}
          >
            {projects.map((p) => (
              <div
                key={p.id}
                data-project-card
                className="snap-start snap-always shrink-0"
                style={{ width: "min(340px, calc(100vw - 2rem))" }}
              >
                <ProjectCard project={p} />
              </div>
            ))}
          </div>

          <div
            className="mt-6 flex justify-end gap-2 sm:mt-8"
            role="tablist"
            aria-label={t("carouselAria")}
          >
            {projects.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={t("goToProject", { n: i + 1 })}
                onClick={() => scrollToCard(i)}
                className={`h-2 w-2 rounded-full transition sm:h-2.5 sm:w-2.5 ${
                  i === active ? "bg-[#04124d]" : "bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
