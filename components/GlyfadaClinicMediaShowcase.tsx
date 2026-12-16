"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useCallback, useRef, useState } from "react";

const CLINIC_VIDEO_SRCS = [
  "/yliko/dentinst-clinic-glyfada/348c9a99-43be-48d3-adfd-a62f42032551.mov",
  "/yliko/dentinst-clinic-glyfada/c70b1ded-8cc1-4b90-b5ef-3180d7808390.mov",
  "/yliko/dentinst-clinic-glyfada/d06c2ae4-5fa3-497a-9592-dd16f4dbe176.mov",
  "/yliko/dentinst-clinic-glyfada/fca3b138-3f58-4dcb-ba91-015388deb715.mov",
] as const;

type Props = {
  heading?: string;
  description?: string;
  projectHref?: string;
};

export function GlyfadaClinicMediaShowcase({
  heading,
  description,
  projectHref,
}: Props = {}) {
  const t = useTranslations("clinicMedia");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [musicStarted, setMusicStarted] = useState(false);
  const videos = t.raw("videos") as string[];

  const playBackgroundMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return;

    try {
      await audio.play();
      setMusicStarted(true);
    } catch {
      setMusicStarted(false);
    }
  }, []);

  return (
    <section
      className="px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8"
      style={{ background: "linear-gradient(180deg, #070d22 0%, #101b3f 48%, #070d22 100%)" }}
    >
      <div className="mx-auto max-w-[1400px] space-y-8">
        <div className="space-y-3">
          <h2
            className="contact-fade-up text-2xl font-semibold tracking-tight sm:text-[1.65rem]"
            style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
          >
            {heading ?? t("heading")}
          </h2>
          <p className="max-w-[70ch] text-sm text-white/80 sm:text-[15px]">
            {description ?? t("description")}
          </p>
          <p className="text-xs text-white/60">
            {t("musicHint")}
            {musicStarted ? ` ${t("musicPlaying")}` : ""}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CLINIC_VIDEO_SRCS.map((src, idx) => (
            <figure
              key={src}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-2 shadow-[0_18px_36px_-18px_rgba(0,0,0,0.6)]"
            >
              <button
                type="button"
                onClick={playBackgroundMusic}
                className="relative block w-full overflow-hidden rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                aria-label={t("playAria", { n: idx + 1 })}
              >
                <video
                  src={src}
                  className="aspect-6/11 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                />
              </button>
              <figcaption className="px-1 pb-1 pt-3 text-xs tracking-wide text-white/70">
                {t("videoLabel", { n: idx + 1, title: videos[idx] ?? "" })}
              </figcaption>
            </figure>
          ))}
        </div>

        {projectHref ? (
          <div className="text-center">
            <Link
              href={projectHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold transition hover:text-white"
            >
              {t("viewProject")}
              <span aria-hidden>→</span>
            </Link>
          </div>
        ) : null}
      </div>

      <audio ref={audioRef} src="/yliko/Morning_Through_the_Glass.mp3" loop preload="metadata" />
    </section>
  );
}
