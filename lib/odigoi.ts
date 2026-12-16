export const ODIGOI_SLUGS = [
  "anakainisi-athina",
  "airbnb-attiki",
  "buy-renovate-rent",
] as const;

export type OdigosSlug = (typeof ODIGOI_SLUGS)[number];

export type OdigosDef = {
  slug: OdigosSlug;
  relatedArea?: string;
};

export const ODIGOI: readonly OdigosDef[] = [
  { slug: "anakainisi-athina", relatedArea: "athina" },
  { slug: "airbnb-attiki", relatedArea: "peiraias" },
  { slug: "buy-renovate-rent", relatedArea: "athina" },
] as const;

export function isOdigosSlug(v: string): v is OdigosSlug {
  return (ODIGOI_SLUGS as readonly string[]).includes(v);
}

export function getOdigos(slug: string): OdigosDef | undefined {
  return ODIGOI.find((g) => g.slug === slug);
}

export function odigosPath(slug: OdigosSlug): string {
  return `/odigoi/${slug}`;
}
