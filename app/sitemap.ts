import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { ANAKAINISEIS_ROUTE_KEYS } from "@/lib/anakainiseis-routes";
import { localizedAbsoluteUrl } from "@/lib/metadata";
import { ODIGOI_SLUGS, odigosPath } from "@/lib/odigoi";
import { SERVICE_AREA_SLUGS, serviceAreaPath } from "@/lib/service-areas";
import { SHOWCASE_PROJECTS } from "@/lib/site";

const STATIC_PATHS = [
  "/",
  "/etaireia",
  "/erga",
  "/sintoma-diathesima",
  "/olokliromena-erga",
  "/ependytika-programmata",
  "/epikoinonia",
  "/ektimisi",
  "/oroi-xrisis",
  "/politiki-aporritou",
  "/perioxes",
  "/odigoi",
  ...ANAKAINISEIS_ROUTE_KEYS.map(({ href }) => href),
  ...SHOWCASE_PROJECTS.map((p) => p.href),
  ...SERVICE_AREA_SLUGS.map((slug) => serviceAreaPath(slug)),
  ...ODIGOI_SLUGS.map((slug) => odigosPath(slug)),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_PATHS.map((path) => {
    const languages: Record<string, string> = {};
    for (const locale of routing.locales) {
      languages[locale] = localizedAbsoluteUrl(locale, path);
    }
    languages["x-default"] = localizedAbsoluteUrl(routing.defaultLocale, path);

    return {
      url: localizedAbsoluteUrl(routing.defaultLocale, path),
      lastModified: new Date(),
      alternates: { languages },
    };
  });
}
