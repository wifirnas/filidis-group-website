import { getShowcaseProjectsByIds, type ShowcaseProject } from "@/lib/site";
import type { WizardAreaKey } from "@/lib/project-wizard";

export const SERVICE_AREA_SLUGS = [
  "athina",
  "peiraias",
  "perioxes-athinon",
  "glyfada",
  "nikaia",
  "kallithea",
  "palaio-faliro",
  "agioi-dimitrios",
] as const;

export type ServiceAreaSlug = (typeof SERVICE_AREA_SLUGS)[number];

export type ServiceAreaDef = {
  slug: ServiceAreaSlug;
  /** Maps to ektimisi wizard area step */
  wizardArea: WizardAreaKey;
  /** Showcase project ids proven in this area */
  projectIds: readonly string[];
  /** Related area slugs for internal linking */
  nearby: readonly ServiceAreaSlug[];
  /** Hero image from a real project when available */
  heroImage: string;
  /** Whether this is a primary market hub page */
  primary: boolean;
};

/**
 * Location landing pages for GEO / local SEO.
 * Names and copy live in messages perioxes namespace — this file is routing + proof data only.
 */
export const SERVICE_AREAS: readonly ServiceAreaDef[] = [
  {
    slug: "athina",
    wizardArea: "athina",
    projectIds: [
      "athens-tsiller-28",
      "akadimia-platonos-1200",
      "athens-mavili-60",
      "athens-gkizi-lokridos-68",
    ],
    nearby: ["perioxes-athinon", "kallithea", "agioi-dimitrios", "peiraias"],
    heroImage: "/yliko/Τσίλλερ, Αθήνα/After/main.webp",
    primary: true,
  },
  {
    slug: "peiraias",
    wizardArea: "peiraias",
    projectIds: ["peiraeas-kamina-thiras-45", "peiraeas-odysea-androutsou-72"],
    nearby: ["nikaia", "palaio-faliro", "kallithea", "athina"],
    heroImage: "/yliko/peiraeas-kamina-thiras/main.JPG",
    primary: true,
  },
  {
    slug: "perioxes-athinon",
    wizardArea: "periohes_athinas",
    projectIds: [
      "glyfada-odontiatriki",
      "glyfada-promytheos-49",
      "palaio-faliro-euripidou-85",
      "kallithea-irakleous-81",
      "nikaia-loft-55",
      "peuki-kolokotroni-90",
      "marousi-mesologgiou-112",
      "aigaleo-mpanio-4",
    ],
    nearby: ["athina", "glyfada", "palaio-faliro", "kallithea", "nikaia"],
    heroImage: "/yliko/dentinst-clinic-glyfada/main.png",
    primary: true,
  },
  {
    slug: "glyfada",
    wizardArea: "periohes_athinas",
    projectIds: ["glyfada-odontiatriki", "glyfada-promytheos-49"],
    nearby: ["palaio-faliro", "perioxes-athinon", "athina"],
    heroImage: "/yliko/dentinst-clinic-glyfada/main.png",
    primary: false,
  },
  {
    slug: "nikaia",
    wizardArea: "periohes_athinas",
    projectIds: ["nikaia-loft-55", "nikaia-filonos-40"],
    nearby: ["peiraias", "kallithea", "perioxes-athinon"],
    heroImage: "/yliko/Nikaia,Loft/main.png",
    primary: false,
  },
  {
    slug: "kallithea",
    wizardArea: "periohes_athinas",
    projectIds: ["kallithea-irakleous-81"],
    nearby: ["athina", "palaio-faliro", "peiraias", "nikaia"],
    heroImage: "/yliko/kallithea-irakleous/main.png",
    primary: false,
  },
  {
    slug: "palaio-faliro",
    wizardArea: "periohes_athinas",
    projectIds: ["palaio-faliro-euripidou-85"],
    nearby: ["glyfada", "kallithea", "peiraias"],
    heroImage: "/yliko/euripidou/main.webp",
    primary: false,
  },
  {
    slug: "agioi-dimitrios",
    wizardArea: "periohes_athinas",
    projectIds: [],
    nearby: ["athina", "kallithea", "palaio-faliro", "perioxes-athinon"],
    heroImage: "/yliko/athens-akadimia-platonos-building/main.png",
    primary: false,
  },
] as const;

/** Cities listed in LocalBusiness areaServed (schema + AI entity clarity) */
export const AREA_SERVED_CITIES = [
  { el: "Αθήνα", en: "Athens", ru: "Афины" },
  { el: "Πειραιάς", en: "Piraeus", ru: "Пирей" },
  { el: "Γλυφάδα", en: "Glyfada", ru: "Глифада" },
  { el: "Νίκαια", en: "Nikaia", ru: "Никея" },
  { el: "Καλλιθέα", en: "Kallithea", ru: "Каллифея" },
  { el: "Παλαιό Φάληρο", en: "Palaio Faliro", ru: "Палео Фалиро" },
  { el: "Άγιος Δημήτριος", en: "Agios Dimitrios", ru: "Агиос Димитриос" },
  { el: "Πεύκη", en: "Peuki", ru: "Певки" },
  { el: "Αιγάλεω", en: "Aigaleo", ru: "Эгалео" },
  { el: "Ακαδημία Πλάτωνος", en: "Akadimia Platonos", ru: "Академия Платона" },
] as const;

export function isServiceAreaSlug(v: string): v is ServiceAreaSlug {
  return (SERVICE_AREA_SLUGS as readonly string[]).includes(v);
}

export function getServiceArea(slug: string): ServiceAreaDef | undefined {
  return SERVICE_AREAS.find((a) => a.slug === slug);
}

export function getPrimaryServiceAreas(): ServiceAreaDef[] {
  return SERVICE_AREAS.filter((a) => a.primary);
}

export function getServiceAreaProjects(area: ServiceAreaDef): ShowcaseProject[] {
  return getShowcaseProjectsByIds(area.projectIds);
}

export function serviceAreaPath(slug: ServiceAreaSlug): string {
  return `/perioxes/${slug}`;
}

/** Footer + home: primary hubs + key proof cities */
export const FOOTER_AREA_SLUGS: readonly ServiceAreaSlug[] = [
  "athina",
  "peiraias",
  "perioxes-athinon",
  "glyfada",
  "nikaia",
  "kallithea",
];
