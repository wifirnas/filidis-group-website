"use client";

type Props = {
  src: string;
  ariaLabel: string;
};

export function PortraitProjectVideo({ src, ariaLabel }: Props) {
  return (
    <figure className="mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[400px]">
      <div className="overflow-hidden rounded-sm bg-black ring-1 ring-black/15">
        <video
          src={src}
          controls
          playsInline
          preload="metadata"
          aria-label={ariaLabel}
          className="aspect-9/16 h-auto max-h-[min(78vh,720px)] w-full object-cover"
        />
      </div>
    </figure>
  );
}
