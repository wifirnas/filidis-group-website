"use client";

import { EpikoinoniaForm } from "@/components/EpikoinoniaForm";
import { SITE } from "@/lib/site";
import { useTranslations } from "next-intl";

export function ContactSection() {
  const t = useTranslations("home.contact");
  return (
    <section id="epikoinonia" className="bg-surface-cream px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-10 h-px max-w-xs bg-neutral-300" />
        <h2 className="font-heading text-center text-2xl font-normal text-text-heading sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-text-muted">{t("subtitle")}</p>

        <div className="mt-10">
          <EpikoinoniaForm />
        </div>

        <p className="mt-12 text-center text-xs text-neutral-500">
          {SITE.name} · {SITE.city} · {SITE.email} · {SITE.phones.join(" · ")}
        </p>
      </div>
    </section>
  );
}
