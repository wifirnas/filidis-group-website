"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const FONT = { fontFamily: "var(--font-montserrat), system-ui, sans-serif" } as const;

export type BeforeAfterRoom = {
  id: string;
  title: string;
  caption: string;
  beforeSrc: string;
  afterSrc: string;
};

type Labels = {
  before: string;
  after: string;
  dragHint: string;
  sliderLabel: string;
  roomsLabel: string;
  prev: string;
  next: string;
};

type SliderProps = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  labels: Labels;
  priority?: boolean;
};

/** Draggable before/after comparison. Before is revealed on the left, after on the right. */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  labels,
  priority,
}: SliderProps) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  return (
    <div
      ref={ref}
      className="group relative aspect-[4/5] w-full select-none overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_24px_60px_-24px_rgba(4,18,77,0.55)] ring-1 ring-black/10"
      style={{ touchAction: "pan-y", cursor: dragging ? "grabbing" : "ew-resize" }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        setTouched(true);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      {/* After (base layer) */}
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        draggable={false}
        className="pointer-events-none object-cover"
        sizes="(max-width: 1024px) 100vw, 640px"
        quality={90}
        priority={priority}
      />

      {/* Before (clipped layer) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        aria-hidden
      >
        <Image
          src={beforeSrc}
          alt=""
          fill
          draggable={false}
          className="object-cover grayscale-[15%]"
          sizes="(max-width: 1024px) 100vw, 640px"
          quality={90}
          priority={priority}
        />
      </div>
      <span className="sr-only">{beforeAlt}</span>

      {/* Labels */}
      <span
        className="pointer-events-none absolute left-3 top-3 rounded-md bg-black/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-opacity sm:left-4 sm:top-4"
        style={{ ...FONT, opacity: pos < 12 ? 0 : 1 }}
      >
        {labels.before}
      </span>
      <span
        className="pointer-events-none absolute right-3 top-3 rounded-md bg-brand-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1a1508] transition-opacity sm:right-4 sm:top-4"
        style={{ ...FONT, opacity: pos > 88 ? 0 : 1 }}
      >
        {labels.after}
      </span>

      {/* Divider + handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        <div
          className={`absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 sm:h-12 sm:w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand-navy/85 text-white shadow-lg backdrop-blur-sm transition-transform ${
            dragging ? "scale-110" : "group-hover:scale-105"
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Drag hint (fades once used) */}
      <span
        className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/60 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-opacity duration-500"
        style={{ ...FONT, opacity: touched ? 0 : 1 }}
        aria-hidden
      >
        {labels.dragHint}
      </span>

      {/* Keyboard / screen reader control */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => {
          setTouched(true);
          setPos(Number(e.target.value));
        }}
        aria-label={labels.sliderLabel}
        className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ pointerEvents: "none" }}
      />
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl ring-4 ring-inset ring-brand-gold opacity-0 peer-focus-visible:opacity-100"
        aria-hidden
      />
    </div>
  );
}

type ShowcaseProps = {
  rooms: BeforeAfterRoom[];
  labels: Labels;
};

/** Room-by-room before/after showcase: big comparison slider + room selector. */
export function BeforeAfterShowcase({ rooms, labels }: ShowcaseProps) {
  const [active, setActive] = useState(0);
  const room = rooms[active];
  const listRef = useRef<HTMLDivElement>(null);
  const userChanged = useRef(false);

  const select = useCallback((i: number) => {
    userChanged.current = true;
    setActive(i);
  }, []);

  // Keep the selected thumbnail visible in the horizontal strip (mobile/tablet)
  // without ever scrolling the page itself.
  useEffect(() => {
    if (!userChanged.current) return;
    const list = listRef.current;
    const btn = list?.querySelector<HTMLButtonElement>(`[data-index="${active}"]`);
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;
    const left = btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  if (!room) return null;

  const total = String(rooms.length).padStart(2, "0");

  const arrowBtn =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#04124d]/20 bg-white text-[#04124d] shadow-sm transition hover:border-brand-gold hover:bg-brand-gold hover:text-[#1a1508] active:scale-95";

  return (
    <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
      {/* Slider: full width on phones, capped by viewport height on tablets/desktop */}
      <div className="min-w-0">
        <div
          className="mx-auto w-full lg:mx-0 lg:w-[min(calc(70svh*0.8),640px)]"
          style={{ maxWidth: "min(100%, calc(68svh * 0.8), 680px)" }}
        >
          <BeforeAfterSlider
            key={room.id}
            beforeSrc={room.beforeSrc}
            afterSrc={room.afterSrc}
            beforeAlt={`${room.title} — ${labels.before}`}
            afterAlt={`${room.title} — ${labels.after}`}
            labels={labels}
            priority={active === 0}
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5 sm:gap-6 lg:sticky lg:top-32">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold tracking-[0.2em] text-brand-gold-dark" style={FONT}>
            {String(active + 1).padStart(2, "0")} / {total}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => select((active - 1 + rooms.length) % rooms.length)}
              className={arrowBtn}
              aria-label={labels.prev}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => select((active + 1) % rooms.length)}
              className={arrowBtn}
              aria-label={labels.next}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div aria-live="polite" className="-mt-2 sm:-mt-3">
          <h3
            className="text-2xl font-bold tracking-tight text-[#04124d] sm:text-[1.75rem]"
            style={FONT}
          >
            {room.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#4a4f63] sm:mt-3 sm:text-base">
            {room.caption}
          </p>
        </div>

        <div
          ref={listRef}
          role="tablist"
          aria-label={labels.roomsLabel}
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          {rooms.map((r, i) => {
            const selected = i === active;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={selected}
                data-index={i}
                onClick={() => select(i)}
                className={`group/thumb relative w-[38%] min-w-[128px] max-w-[180px] shrink-0 snap-start overflow-hidden rounded-xl text-left ring-2 ring-offset-2 ring-offset-[#f8f6f1] transition lg:w-auto lg:min-w-0 lg:max-w-none ${
                  selected
                    ? "ring-brand-gold"
                    : "ring-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[4/3] w-full bg-neutral-200">
                  <Image
                    src={r.afterSrc}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                    sizes="180px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span
                    className="absolute inset-x-2 bottom-2 line-clamp-2 text-xs font-semibold leading-tight text-white"
                    style={FONT}
                  >
                    {r.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
