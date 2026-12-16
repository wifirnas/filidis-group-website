/** Shared keys and helpers for the Project Planner wizard */

export const WIZARD_SERVICE_KEYS = [
  "anakainisi",
  "kouzina",
  "mpaniou",
  "epaggelmatikos",
  "airbnb",
  "alla",
] as const;

export type WizardServiceKey = (typeof WIZARD_SERVICE_KEYS)[number];

/** Step 1 option images — order matches WIZARD_SERVICE_KEYS */
export const WIZARD_SERVICE_IMAGES: Record<WizardServiceKey, string> = {
  anakainisi: "/ektimisi/one.webp",
  kouzina: "/ektimisi/two.webp",
  mpaniou: "/ektimisi/three.webp",
  epaggelmatikos: "/ektimisi/four.webp",
  airbnb: "/ektimisi/five.webp",
  alla: "/ektimisi/six.webp",
};

/** Left panel / mobile banner image for the wizard shell */
export const WIZARD_PANEL_IMAGE = "/ektimisi/aristeri.webp";

export const WIZARD_SPACE_KEYS = [
  "diamerisma",
  "monokatoikia",
  "katastima",
  "grafeio",
  "xenodocheio",
] as const;

export type WizardSpaceKey = (typeof WIZARD_SPACE_KEYS)[number];

export const WIZARD_SIZE_KEYS = ["to50", "50to100", "100to200", "200plus"] as const;

export type WizardSizeKey = (typeof WIZARD_SIZE_KEYS)[number];

export const WIZARD_TIMELINE_KEYS = [
  "immediate",
  "thisMonth",
  "twoToThreeMonths",
  "exploring",
] as const;

export type WizardTimelineKey = (typeof WIZARD_TIMELINE_KEYS)[number];

export const WIZARD_PHOTOS_KEYS = ["yes", "no", "later"] as const;

export type WizardPhotosKey = (typeof WIZARD_PHOTOS_KEYS)[number];

export const WIZARD_BUDGET_KEYS = ["under2k", "2to5k", "5to10k", "10kPlus"] as const;

export type WizardBudgetKey = (typeof WIZARD_BUDGET_KEYS)[number];

export const WIZARD_AREA_KEYS = [
  "athina",
  "periohes_athinas",
  "peiraias",
  "other",
] as const;

export type WizardAreaKey = (typeof WIZARD_AREA_KEYS)[number];

export const WIZARD_STEP_COUNT = 7;

/** Map service-page ?service= / CTA slugs → wizard service key */
const SERVICE_FROM_QUERY: Record<string, WizardServiceKey> = {
  anakainisi: "anakainisi",
  spitiou: "anakainisi",
  kouzina: "kouzina",
  kouzinas: "kouzina",
  mpaniou: "mpaniou",
  epaggelmatikos: "epaggelmatikos",
  epaggelmatikou: "epaggelmatikos",
  airbnb: "airbnb",
  xenodocheiou: "epaggelmatikos",
  prosfora: "anakainisi",
  alla: "alla",
};

export function wizardServiceFromQuery(raw?: string | null): WizardServiceKey | "" {
  if (!raw) return "";
  return SERVICE_FROM_QUERY[raw.trim().toLowerCase()] ?? "";
}

export function isWizardServiceKey(v: string): v is WizardServiceKey {
  return (WIZARD_SERVICE_KEYS as readonly string[]).includes(v);
}

export function isWizardSpaceKey(v: string): v is WizardSpaceKey {
  return (WIZARD_SPACE_KEYS as readonly string[]).includes(v);
}

export function isWizardSizeKey(v: string): v is WizardSizeKey {
  return (WIZARD_SIZE_KEYS as readonly string[]).includes(v);
}

export function isWizardTimelineKey(v: string): v is WizardTimelineKey {
  return (WIZARD_TIMELINE_KEYS as readonly string[]).includes(v);
}

export function isWizardPhotosKey(v: string): v is WizardPhotosKey {
  return (WIZARD_PHOTOS_KEYS as readonly string[]).includes(v);
}

export function isWizardBudgetKey(v: string): v is WizardBudgetKey {
  return (WIZARD_BUDGET_KEYS as readonly string[]).includes(v);
}

export function isWizardAreaKey(v: string): v is WizardAreaKey {
  return (WIZARD_AREA_KEYS as readonly string[]).includes(v);
}
