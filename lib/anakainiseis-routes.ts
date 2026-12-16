export const ANAKAINISEIS_ROUTE_KEYS = [
  { key: "spitiou", href: "/anakainiseis/spitiou" },
  { key: "kouzinas", href: "/anakainiseis/kouzinas" },
  { key: "mpaniou", href: "/anakainiseis/mpaniou" },
  { key: "epaggelmatikou", href: "/anakainiseis/epaggelmatikou-chorou" },
  { key: "airbnb", href: "/anakainiseis/airbnb" },
  { key: "xenodocheiou", href: "/anakainiseis/xenodocheiou" },
] as const;

export type AnakainisiRouteKey = (typeof ANAKAINISEIS_ROUTE_KEYS)[number]["key"];

/** @deprecated Prefer ANAKAINISEIS_ROUTE_KEYS + translations */
export const ANAKAINISEIS_ROUTES = [
  { label: "Ανακαίνιση Κατοικίας", href: "/anakainiseis/spitiou" },
  { label: "Ανακαίνιση Κουζίνας", href: "/anakainiseis/kouzinas" },
  { label: "Ανακαίνιση Μπάνιου", href: "/anakainiseis/mpaniou" },
  { label: "Ανακαίνιση Επαγγελματικού χώρου", href: "/anakainiseis/epaggelmatikou-chorou" },  
  { label: "Ανακαίνιση Airbnb", href: "/anakainiseis/airbnb" },
  { label: "Ανακαίνιση Ξενοδοχείου", href: "/anakainiseis/xenodocheiou" },
] as const;
