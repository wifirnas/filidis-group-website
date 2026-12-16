import { ProjectPlannerWizard } from "@/components/ProjectPlannerWizard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLayout } from "@/components/SiteLayout";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";
import {
  isWizardAreaKey,
  wizardServiceFromQuery,
  type WizardAreaKey,
} from "@/lib/project-wizard";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string; area?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ektimisiPage" });
  return createPageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/ektimisi",
    locale,
  });
}

function TrustIcon({ kind }: { kind: "clock" | "estimate" | "shield" }) {
  const common = "h-[22px] w-[22px] shrink-0 text-brand-gold";
  if (kind === "clock") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
        <path d="M12 7.5v5l3.2 1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "estimate") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M5.5 6.5v4c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-4"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M5.5 10.5v4c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-4"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M5.5 14.5v3c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-3"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.2l7 2.8v4.8c0 4.2-2.7 7.4-7 9.6-4.3-2.2-7-5.4-7-9.6V6l7-2.8z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M9.4 12.1l1.9 1.9 3.5-3.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default async function EktimisiPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ektimisiPage" });
  const sp = await searchParams;
  const initialServiceKey = wizardServiceFromQuery(sp.service);
  const initialAreaKey: WizardAreaKey | "" =
    sp.area && isWizardAreaKey(sp.area) ? sp.area : "";

  const trustItems = [
    { key: "minutes" as const, icon: "clock" as const },
    { key: "freeEstimate" as const, icon: "estimate" as const },
    { key: "reply24h" as const, icon: "shield" as const },
  ];

  return (
    <SiteLayout>
      <div className="relative overflow-hidden bg-[#041024]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(201,169,98,0.14), transparent 55%), linear-gradient(180deg, rgba(3,8,21,0.2), rgba(4,16,36,0.95))",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[url('/ektimisi/aristeri.webp')] bg-cover bg-center opacity-[0.12]"
          aria-hidden
        />

        <div className="relative mx-auto max-w-[1400px] px-4 pb-36 pt-28 sm:px-6 sm:pb-40 sm:pt-32 md:pt-36 lg:px-8 lg:pb-44">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12 xl:gap-16">
            <div className="max-w-xl">
              <h1
                className="contact-fade-up text-[2rem] font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
                style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
              >
                {t("heading")}
              </h1>
              <p
                className="contact-fade-up contact-fade-up-delay-1 mt-5 text-lg leading-snug text-white/95 sm:text-xl"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {t("tagline")}
              </p>
              <p className="contact-fade-up contact-fade-up-delay-1 mt-3 max-w-lg text-sm leading-relaxed text-white/70 sm:text-[15px]">
                {t("intro")}
              </p>
            </div>

            <ul className="contact-fade-up contact-fade-up-delay-2 flex flex-col gap-5 sm:flex-row sm:gap-6 lg:flex-col lg:gap-5 xl:flex-row xl:justify-end xl:gap-7">
              {trustItems.map((item) => (
                <li key={item.key} className="flex max-w-[200px] items-start gap-3 text-[13px] leading-snug text-white/85">
                  <TrustIcon kind={item.icon} />
                  <span>{t(`trust.${item.key}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-24 bg-[#eef0f4] px-4 pb-14 sm:-mt-28 sm:px-6 sm:pb-16 lg:-mt-32 lg:px-8">
        <ProjectPlannerWizard
          key={`${sp.service ?? ""}-${sp.area ?? ""}`}
          initialServiceKey={initialServiceKey}
          initialAreaKey={initialAreaKey}
        />
        <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-neutral-500">
          <Link
            href="/epikoinonia"
            className="font-medium text-brand-navy underline underline-offset-2 transition hover:text-brand-navy-dark"
          >
            {t("classicFormLink")}
          </Link>
        </p>
      </div>

      <SiteFooter />
    </SiteLayout>
  );
}
