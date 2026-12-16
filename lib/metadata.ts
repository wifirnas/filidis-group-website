import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { getSiteUrl, SITE } from "@/lib/site";

type PageMetadataOptions = {
  title: string;
  description: string;
  /** Path starting with `/`, e.g. `/erga` (without locale prefix) */
  path?: string;
  locale?: string;
};

const OG_LOCALE: Record<string, string> = {
  el: "el_GR",
  en: "en_US",
  ru: "ru_RU",
};

/** Build absolute URL for a locale + unprefixed path. */
export function localizedAbsoluteUrl(locale: string, path = "/"): string {
  const base = getSiteUrl();
  const normalized = !path || path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === routing.defaultLocale) {
    return `${base}${normalized || "/"}`;
  }
  return `${base}/${locale}${normalized}`;
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  locale = routing.defaultLocale,
}: PageMetadataOptions): Metadata {
  const url = localizedAbsoluteUrl(locale, path);
  const ogImageUrl = `${getSiteUrl()}${SITE.ogImagePath}`;

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = localizedAbsoluteUrl(loc, path);
  }
  languages["x-default"] = localizedAbsoluteUrl(routing.defaultLocale, path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: OG_LOCALE[locale] ?? "el_GR",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 512,
          height: 512,
          alt: SITE.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export const defaultSiteMetadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Filidis Group",
    template: `%s | ${SITE.name}`,
  },
  description:
    "Filidis Group — construction, renovations, and real estate in Athens.",
  icons: {
    icon: [
      { url: "/icon16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/ico32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      {
        url: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    shortcut: "/icon48x48.png",
  },
};
