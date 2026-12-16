"use client";

import { useEffect, useRef, useState } from "react";

const SUPPORTED_LOCALES = ["el", "en", "ru"] as const;
type VideoLocale = (typeof SUPPORTED_LOCALES)[number];

type Props = {
  locale: string;
  ariaLabel: string;
  unmuteLabel: string;
  muteLabel: string;
};

function resolveLocale(locale: string): VideoLocale {
  const code = locale.slice(0, 2).toLowerCase();
  return SUPPORTED_LOCALES.includes(code as VideoLocale)
    ? (code as VideoLocale)
    : "el";
}

function videoSrc(locale: string) {
  return `/Video/filidis-anakainisi-${resolveLocale(locale)}.mp4`;
}

export function ResidentialIntroVideo({
  locale,
  ariaLabel,
  unmuteLabel,
  muteLabel,
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const src = videoSrc(locale);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    video.muted = true;
    setSoundOn(false);

    let loaded = false;
    const loadAndPlay = () => {
      if (!loaded) {
        loaded = true;
        video.load();
      }
      const playPromise = video.play();
      if (playPromise) playPromise.catch(() => {});
    };

    if (!("IntersectionObserver" in window)) {
      loadAndPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            loadAndPlay();
          } else if (loaded) {
            video.pause();
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [src]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setSoundOn(!nextMuted);
    if (!nextMuted) {
      const playPromise = video.play();
      if (playPromise) playPromise.catch(() => {});
    }
  };

  return (
    <section
      ref={sectionRef}
      className="border-b border-black/5 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-[4.5rem]"
      aria-label={ariaLabel}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0e0d0c] shadow-[0_24px_60px_-12px_rgba(14,22,58,0.22)] ring-1 ring-brand-gold/35 sm:rounded-[18px]">
          <video
            ref={videoRef}
            key={src}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={ariaLabel}
          >
            <source src={src} type="video/mp4" />
          </video>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? muteLabel : unmuteLabel}
            aria-pressed={soundOn}
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-brand-gold/70 bg-[#0e0d0c]/65 text-[#e2c487] backdrop-blur-sm transition hover:scale-105 hover:bg-[#0e0d0c]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:bottom-4 sm:right-4 sm:h-[46px] sm:w-[46px]"
          >
            {soundOn ? <SoundOnIcon /> : <SoundOffIcon />}
          </button>
        </div>
      </div>
    </section>
  );
}

function SoundOffIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="m23 9-6 6M17 9l6 6" />
    </svg>
  );
}

function SoundOnIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
    </svg>
  );
}
