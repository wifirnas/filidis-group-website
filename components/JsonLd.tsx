import { AREA_SERVED_CITIES } from "@/lib/service-areas";
import { ANAKAINISEIS_ROUTE_KEYS } from "@/lib/anakainiseis-routes";
import { getSiteUrl, SITE, SOCIAL_LINKS } from "@/lib/site";
import { GOOGLE_RATING, TESTIMONIALS } from "@/lib/testimonials";
import { localizedAbsoluteUrl } from "@/lib/metadata";
import { getLocale, getTranslations } from "next-intl/server";

function cityName(
  city: (typeof AREA_SERVED_CITIES)[number],
  locale: string,
): string {
  if (locale === "ru") return city.ru;
  if (locale === "en") return city.en;
  return city.el;
}

export async function LocalBusinessJsonLd() {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "site" });
  const tReviews = await getTranslations({ locale, namespace: "testimonials" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const base = getSiteUrl();

  const sameAs = SOCIAL_LINKS.map((s) => s.href);

  const services = ANAKAINISEIS_ROUTE_KEYS.map((route) => ({
    "@type": "Service" as const,
    name: tNav(`reno.${route.key}`),
    url: localizedAbsoluteUrl(locale, route.href),
    provider: { "@type": "LocalBusiness", name: SITE.name },
    areaServed: AREA_SERVED_CITIES.map((c) => ({
      "@type": "City",
      name: cityName(c, locale),
    })),
  }));

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${base}/#organization`,
    name: SITE.name,
    legalName: SITE.name,
    description: t("taglineEl"),
    url: base,
    email: SITE.email,
    telephone: [...SITE.phones],
    image: [`${base}${SITE.logoPath}`, `${base}${SITE.ogImagePath}`],
    logo: `${base}${SITE.logoPath}`,
    inLanguage: locale,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.city,
      postalCode: SITE.postalCode,
      addressCountry: SITE.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    hasMap: SITE.mapsUrl,
    sameAs,
    areaServed: AREA_SERVED_CITIES.map((c) => ({
      "@type": "City",
      name: cityName(c, locale),
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name:
        locale === "el"
          ? "Υπηρεσίες ανακαίνισης"
          : locale === "ru"
            ? "Услуги ремонта"
            : "Renovation services",
      itemListElement: services.map((service, i) => ({
        "@type": "OfferCatalog",
        name: service.name,
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: service,
            position: i + 1,
          },
        ],
      })),
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(GOOGLE_RATING.score),
      reviewCount: String(GOOGLE_RATING.count),
      bestRating: "5",
    },
    review: TESTIMONIALS.slice(0, 3).map((item) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: tReviews(`items.${item.id}.author`),
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(item.rating),
        bestRating: "5",
      },
      reviewBody: tReviews(`items.${item.id}.text`),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

type FaqItem = { question: string; answer: string };

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

type BreadcrumbItem = { name: string; path: string };

export function BreadcrumbJsonLd({
  items,
  locale,
}: {
  items: BreadcrumbItem[];
  locale: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: localizedAbsoluteUrl(locale, item.path),
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

type ProjectCreativeWorkProps = {
  name: string;
  description: string;
  url: string;
  image: string;
  locality: string;
};

export function ProjectCreativeWorkJsonLd({
  name,
  description,
  url,
  image,
  locality,
}: ProjectCreativeWorkProps) {
  const base = getSiteUrl();
  const imageUrl = image.startsWith("http") ? image : `${base}${image}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url,
    image: imageUrl,
    creator: {
      "@type": "LocalBusiness",
      name: SITE.name,
      url: base,
    },
    contentLocation: {
      "@type": "Place",
      name: locality,
      address: {
        "@type": "PostalAddress",
        addressLocality: locality,
        addressCountry: "GR",
      },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
