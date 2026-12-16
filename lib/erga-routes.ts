export const ERGA_NAV_CHILDREN = [
  { key: "upcoming", href: "/sintoma-diathesima" },
  { key: "completed", href: "/olokliromena-erga" },
] as const;

export type ErgaNavChildKey = (typeof ERGA_NAV_CHILDREN)[number]["key"];
