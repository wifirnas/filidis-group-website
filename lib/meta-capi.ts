/** Meta Conversions API (server-only). Browser Pixel is loaded via GTM — see docs/meta-pixel-setup.md */

import { createHash } from "node:crypto";

const DEFAULT_GRAPH_API_VERSION = "v21.0";
const REQUEST_TIMEOUT_MS = 4000;

export type MetaLeadInput = {
  eventId: string;
  formName: "project_wizard" | "epikoinonia";
  email: string;
  phone?: string;
  name?: string;
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  sourceUrl?: string;
};

export function isMetaCapiEnabled(): boolean {
  return Boolean(
    process.env.META_PIXEL_ID?.trim() && process.env.META_CAPI_ACCESS_TOKEN?.trim(),
  );
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function normalizeName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}]/gu, "");
}

/** E.164 digits without "+", defaulting to Greece (30) for local 10-digit numbers. */
export function normalizePhone(value: string): string | undefined {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 10 && /^[26]/.test(digits)) digits = `30${digits}`;
  return digits.length >= 8 ? digits : undefined;
}

function buildUserData(input: MetaLeadInput): Record<string, unknown> {
  const userData: Record<string, unknown> = {
    em: [sha256(input.email.trim().toLowerCase())],
    country: [sha256("gr")],
  };

  const phone = input.phone ? normalizePhone(input.phone) : undefined;
  if (phone) userData.ph = [sha256(phone)];

  const [first, ...rest] = (input.name ?? "").trim().split(/\s+/);
  const fn = first ? normalizeName(first) : "";
  const ln = normalizeName(rest.join(""));
  if (fn) userData.fn = [sha256(fn)];
  if (ln) userData.ln = [sha256(ln)];

  if (input.ip && input.ip !== "unknown") userData.client_ip_address = input.ip;
  if (input.userAgent) userData.client_user_agent = input.userAgent;
  if (input.fbp) userData.fbp = input.fbp;
  if (input.fbc) userData.fbc = input.fbc;

  return userData;
}

/** Sends a server-side Lead. Never throws — tracking must not break lead delivery. */
export async function sendMetaLead(input: MetaLeadInput): Promise<void> {
  const pixelId = process.env.META_PIXEL_ID?.trim();
  const token = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!pixelId || !token) return;

  const version = process.env.META_GRAPH_API_VERSION?.trim() || DEFAULT_GRAPH_API_VERSION;
  const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: "website",
        ...(input.sourceUrl ? { event_source_url: input.sourceUrl } : {}),
        user_data: buildUserData(input),
        custom_data: { content_name: input.formName },
      },
    ],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
  };

  try {
    const res = await fetch(
      `https://graph.facebook.com/${version}/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      },
    );
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[meta-capi] Lead rejected (${res.status}): ${detail.slice(0, 300)}`);
    }
  } catch (err) {
    console.error("[meta-capi] Lead request failed:", err instanceof Error ? err.message : err);
  }
}
