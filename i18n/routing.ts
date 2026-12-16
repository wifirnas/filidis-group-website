import { defineRouting } from "next-intl/routing";

export const locales = ["el", "en", "ru"] as const;
export type AppLocale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "el",
  localePrefix: "as-needed",
  localeDetection: true,
});
