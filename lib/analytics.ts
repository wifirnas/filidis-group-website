/** Google Tag Manager / GA4 analytics helpers */

export const CONSENT_STORAGE_KEY = "filidis_cookie_consent";

export type ConsentChoice = "granted" | "denied";

export type AnalyticsEventName = "generate_lead" | "phone_click" | "contact_click";

export type PhoneClickLocation = "topbar" | "header" | "footer" | "contact";

export type ContactClickLocation = "cta" | "floating" | "nav" | "upcoming" | "why";

type EventParams = {
  generate_lead: {
    form_name: string;
    interest?: string;
    investor_program?: string;
    /** Wizard-only segmentation params (GA4 custom dimensions later if desired) */
    space_type?: string;
    size_band?: string;
    timeline?: string;
    budget_band?: string;
    area?: string;
    /** Shared with Meta CAPI so browser + server Lead events deduplicate */
    event_id?: string;
  };
  phone_click: {
    phone_number: string;
    location: PhoneClickLocation;
  };
  contact_click: {
    location: ContactClickLocation;
    destination?: string;
  };
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Local-only overlay + dataLayer without a real GTM container. */
export function isAnalyticsDebug(): boolean {
  return process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "true";
}

export function isAnalyticsEnabled(): boolean {
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "false") return false;
  return Boolean(getGa4MeasurementId() || getGtmId() || isAnalyticsDebug());
}

export function getGtmId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  if (!id || id === "GTM-XXXXXXX") return undefined;
  return id;
}

export function getGa4MeasurementId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim();
  if (!id || id === "G-XXXXXXXXXX") return undefined;
  return id;
}

/** Consent default script should run whenever tracking or debug is active. */
export function shouldInitConsentDefaults(): boolean {
  return isAnalyticsEnabled();
}

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  const value = localStorage.getItem(CONSENT_STORAGE_KEY);
  if (value === "granted" || value === "denied") return value;
  return null;
}

export function hasAnalyticsConsent(): boolean {
  return getStoredConsent() === "granted";
}

export function persistConsent(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_STORAGE_KEY, choice);
}

/** Unique id per conversion, used for Meta Pixel / CAPI deduplication. */
export function createEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

function ensureDataLayer(): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
}

export function pushToDataLayer(
  event: AnalyticsEventName,
  params: EventParams[AnalyticsEventName],
): void {
  if (!isAnalyticsEnabled() || !hasAnalyticsConsent()) return;
  ensureDataLayer();
  window.dataLayer?.push({ event, ...params });
  // With GTM, the GA4 Event tags read the dataLayer event above. Calling gtag()
  // as well lets the GTM-loaded Google tag send a second hit for the same event.
  if (!getGtmId() && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}

export function updateConsentMode(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  ensureDataLayer();

  const granted = choice === "granted";
  const consentState = {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
  } as const;

  // GTM Consent Mode v2 — array format is required for GTM to re-evaluate tags after Accept
  window.dataLayer?.push(["consent", "update", consentState]);

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", consentState);
  }

  window.dataLayer?.push({
    event: "consent_update",
    ...consentState,
  });
}
