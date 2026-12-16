import { ANAKAINISEIS_ROUTE_KEYS } from "@/lib/anakainiseis-routes";
import { ERGA_NAV_CHILDREN } from "@/lib/erga-routes";

export type NavItemKey =
  | { key: "home"; href: "/" }
  | { key: "renovations"; children: typeof ANAKAINISEIS_ROUTE_KEYS; labelsNs: "reno" }
  | { key: "projects"; children: typeof ERGA_NAV_CHILDREN; labelsNs: "projectsMenu" }
  | { key: "invest"; href: "/ependytika-programmata" }
  | { key: "company"; href: "/etaireia" }
  | { key: "contact"; href: "/epikoinonia" };

export const NAV_STRUCTURE: NavItemKey[] = [
  { key: "home", href: "/" },
  { key: "renovations", children: ANAKAINISEIS_ROUTE_KEYS, labelsNs: "reno" },
  { key: "projects", children: ERGA_NAV_CHILDREN, labelsNs: "projectsMenu" },
  { key: "invest", href: "/ependytika-programmata" },
  { key: "company", href: "/etaireia" },
  { key: "contact", href: "/epikoinonia" },
];
