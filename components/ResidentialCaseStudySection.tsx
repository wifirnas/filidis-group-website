import { PortraitProjectVideo } from "@/components/PortraitProjectVideo";
import type { ReactNode } from "react";

export type ResidentialCaseStudyContent = {
  eyebrow: string;
  title: string;
  locationLine: string;
  specLabels: {
    project: string;
    size: string;
    propertyType: string;
    floor: string;
    yearBuilt: string;
    area: string;
  };
  specValues: {
    project: string;
    size: string;
    propertyType: string;
    floor: string;
    yearBuilt: string;
    area: string;
  };
  descriptionTitle: string;
  paragraphs: string[];
  videoSrc: string;
  videoCaption: string;
  videoAria: string;
};

type Props = {
  content: ResidentialCaseStudyContent;
  locale: string;
};

function IconHammer({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M14.5 4.5 19 9l-2.5 2.5-4.5-4.5L14.5 4.5z" strokeLinejoin="round" />
      <path d="m11.5 7.5-7 7v3h3l7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconMaximize({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M8 3H4v4M16 3h4v4M8 21H4v-4M16 21h4v-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 9h6v6H9z" strokeLinejoin="round" />
    </svg>
  );
}

function IconHome({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10.5V20h13V10.5" />
      <path d="M10 20v-6h4v6" />
    </svg>
  );
}

function IconLayers({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="m12 3 9 5-9 5-9-5 9-5z" strokeLinejoin="round" />
      <path d="m3 13 9 5 9-5M3 17l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M8 3.5V7M16 3.5V7M3.5 10h17" strokeLinecap="round" />
    </svg>
  );
}

function IconMapPin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M12 21s-6.5-5.2-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11c0 4.8-6.5 10-6.5 10z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

function IconDocument({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M7 3.5h7.5L19 8v12.5H7V3.5z" strokeLinejoin="round" />
      <path d="M14.5 3.5V8H19M9.5 12h5M9.5 15.5h5" strokeLinecap="round" />
    </svg>
  );
}

function SpecItem({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 shrink-0 text-brand-gold" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <dt
          className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-muted"
          style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
        >
          {label}
        </dt>
        <dd
          className="mt-1 text-sm font-medium text-text-heading sm:text-[15px]"
          style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
        >
          {value}
        </dd>
      </div>
    </div>
  );
}

export function ResidentialCaseStudySection({ content, locale }: Props) {
  const {
    eyebrow,
    title,
    locationLine,
    specLabels,
    specValues,
    descriptionTitle,
    paragraphs,
    videoSrc,
    videoCaption,
    videoAria,
  } = content;

  const specs: { key: keyof typeof specValues; icon: ReactNode }[] = [
    { key: "project", icon: <IconHammer className="h-5 w-5" /> },
    { key: "size", icon: <IconMaximize className="h-5 w-5" /> },
    { key: "propertyType", icon: <IconHome className="h-5 w-5" /> },
    { key: "floor", icon: <IconLayers className="h-5 w-5" /> },
    { key: "yearBuilt", icon: <IconCalendar className="h-5 w-5" /> },
    { key: "area", icon: <IconMapPin className="h-5 w-5" /> },
  ];

  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-12 lg:gap-12 lg:items-start">
        <div className="min-w-0 space-y-8 lg:col-span-7">
          <header>
            <p
              className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              — {eyebrow.toLocaleUpperCase(locale)}
            </p>
            <h2
              className="mt-3 text-2xl font-normal tracking-tight text-text-heading sm:text-[1.75rem] md:text-3xl md:leading-snug"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {title}
            </h2>
            <p
              className="mt-3 text-sm font-semibold text-text-heading/85 sm:text-[15px]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {locationLine}
            </p>
          </header>

          <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {specs.map(({ key, icon }) => (
              <SpecItem
                key={key}
                icon={icon}
                label={specLabels[key]}
                value={specValues[key]}
              />
            ))}
          </dl>

          <div className="space-y-4">
            <h3
              className="flex items-center gap-2.5 text-base font-semibold text-text-heading sm:text-lg"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              <IconDocument className="h-5 w-5 shrink-0 text-brand-gold" />
              {descriptionTitle}
            </h3>
            <div
              className="space-y-4 text-sm leading-relaxed text-[#444] sm:text-[15px]"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {paragraphs.map((text) => (
                <p key={text.slice(0, 32)}>{text}</p>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <PortraitProjectVideo src={videoSrc} ariaLabel={videoAria} />
            <p
              className="mt-3 text-center text-xs tracking-wide text-text-muted"
              style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
            >
              {videoCaption}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
