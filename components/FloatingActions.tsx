"use client";

import { Link } from "@/i18n/navigation";
import { pushToDataLayer } from "@/lib/analytics";
import { useTranslations } from "next-intl";

export function FloatingActions() {
  const t = useTranslations("common");
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      <Link
        href="/epikoinonia"
        onClick={() =>
          pushToDataLayer("contact_click", {
            location: "floating",
            destination: "/epikoinonia",
          })
        }
        className="flex h-12 w-12 items-center justify-center rounded-sm border border-white/50 bg-white/70 text-neutral-800 shadow-md backdrop-blur-sm transition hover:bg-white/80 sm:h-14 sm:w-14"
        aria-label={t("contact")}
      >
        <svg className="h-8 w-8 sm:h-9 sm:w-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.6}
            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
          />
        </svg>
      </Link>
    </div>
  );
}
