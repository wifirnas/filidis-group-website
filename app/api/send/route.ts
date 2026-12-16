import { isMetaCapiEnabled, sendMetaLead } from "@/lib/meta-capi";
import { getSiteUrl, SITE } from "@/lib/site";
import { escapeHtml, FIELD_LIMITS, isValidEmail } from "@/lib/utils";
import { Resend } from "resend";
import { NextResponse } from "next/server";

const FROM = process.env.RESEND_FROM ?? "Contact Form <website@filidisgroup.gr>";

function getRecipients(): string[] {
  const fromEnv = process.env.CONTACT_EMAIL_TO?.trim();
  if (fromEnv) {
    return fromEnv.split(",").map((e) => e.trim()).filter(Boolean);
  }
  return [SITE.email];
}

type ContactPayload = {
  source?: "contact" | "wizard";
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  interest?: string;
  investorProgram?: string;
  website?: string;
  /** Wizard structured fields (labels already localized by client) */
  service?: string;
  spaceType?: string;
  sizeBand?: string;
  timeline?: string;
  photos?: string;
  budgetBand?: string;
  area?: string;
  areaOther?: string;
  note?: string;
  /** Present only when the visitor accepted cookies — enables Meta CAPI Lead */
  metaEventId?: string;
  pageUrl?: string;
};

const META_EVENT_ID_PATTERN = /^[A-Za-z0-9-]{8,64}$/;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function isWithinLimit(value: string, max: number): boolean {
  return value.trim().length <= max;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("=")) || undefined;
  }
  return undefined;
}

/** Only trust page URLs from our own site (canonical or current host). */
function resolveSourceUrl(request: Request, pageUrl: unknown): string | undefined {
  const allowedOrigins = new Set<string>();
  try {
    allowedOrigins.add(new URL(getSiteUrl()).origin);
    allowedOrigins.add(new URL(request.url).origin);
  } catch {
    /* ignore */
  }

  for (const candidate of [pageUrl, request.headers.get("referer")]) {
    if (typeof candidate !== "string" || candidate.length > 2048) continue;
    try {
      const url = new URL(candidate);
      if (allowedOrigins.has(url.origin)) return url.toString();
    } catch {
      /* not a URL */
    }
  }
  return undefined;
}

function buildWizardSummary(body: ContactPayload): string {
  const lines = [
    `Υπηρεσία: ${body.service?.trim() ?? "—"}`,
    `Χώρος: ${body.spaceType?.trim() ?? "—"}`,
    `Εμβαδόν: ${body.sizeBand?.trim() ?? "—"}`,
    `Χρονοδιάγραμμα: ${body.timeline?.trim() ?? "—"}`,
    `Φωτογραφίες/σχέδια: ${body.photos?.trim() ?? "—"}`,
    `Προϋπολογισμός: ${body.budgetBand?.trim() ?? "—"}`,
    `Περιοχή: ${
      body.areaOther?.trim()
        ? `${body.area?.trim() ?? "—"} — ${body.areaOther.trim()}`
        : (body.area?.trim() ?? "—")
    }`,
  ];

  const note = body.note?.trim();
  if (note) {
    lines.push("", "Σημείωση πελάτη:", note);
  }

  return lines.join("\n");
}

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 503 });
  }

  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Πολλά αιτήματα. Δοκιμάστε ξανά αργότερα." },
      { status: 429 },
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (isNonEmptyString(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const source = body.source === "wizard" ? "wizard" : "contact";
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const interest = body.interest?.trim() ?? "";
  const investorProgram = body.investorProgram?.trim() ?? "";
  const note = body.note?.trim() ?? "";
  const areaOther = body.areaOther?.trim() ?? "";

  const message =
    source === "wizard"
      ? buildWizardSummary(body)
      : (body.message?.trim() ?? "");

  if (source === "wizard") {
    if (
      !isNonEmptyString(name) ||
      !isNonEmptyString(email) ||
      !isNonEmptyString(phone) ||
      !isNonEmptyString(body.service)
    ) {
      return NextResponse.json(
        { error: "Συμπληρώστε όλα τα υποχρεωτικά πεδία." },
        { status: 400 },
      );
    }
  } else if (
    !isNonEmptyString(name) ||
    !isNonEmptyString(email) ||
    !isNonEmptyString(message) ||
    !isNonEmptyString(interest)
  ) {
    return NextResponse.json({ error: "Συμπληρώστε όλα τα υποχρεωτικά πεδία." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Εισάγετε έγκυρη διεύθυνση email." }, { status: 400 });
  }

  const wizardFieldChecks =
    source === "wizard"
      ? [
          isWithinLimit(body.service ?? "", FIELD_LIMITS.wizardField),
          isWithinLimit(body.spaceType ?? "", FIELD_LIMITS.wizardField),
          isWithinLimit(body.sizeBand ?? "", FIELD_LIMITS.wizardField),
          isWithinLimit(body.timeline ?? "", FIELD_LIMITS.wizardField),
          isWithinLimit(body.photos ?? "", FIELD_LIMITS.wizardField),
          isWithinLimit(body.budgetBand ?? "", FIELD_LIMITS.wizardField),
          isWithinLimit(body.area ?? "", FIELD_LIMITS.wizardField),
          isWithinLimit(areaOther, FIELD_LIMITS.areaOther),
          isWithinLimit(note, FIELD_LIMITS.note),
        ]
      : [true];

  if (
    !isWithinLimit(name, FIELD_LIMITS.name) ||
    !isWithinLimit(email, FIELD_LIMITS.email) ||
    !isWithinLimit(phone, FIELD_LIMITS.phone) ||
    !isWithinLimit(message, FIELD_LIMITS.message) ||
    !isWithinLimit(interest, FIELD_LIMITS.interest) ||
    !isWithinLimit(investorProgram, FIELD_LIMITS.investorProgram) ||
    wizardFieldChecks.includes(false)
  ) {
    return NextResponse.json(
      { error: "Ένα ή περισσότερα πεδία υπερβαίνουν το επιτρεπόμενο μήκος." },
      { status: 400 },
    );
  }

  const resend = new Resend(key);
  const subject =
    source === "wizard"
      ? `Αίτημα εκτίμησης (wizard) — ${name}`
      : `Επικοινωνία ιστοσελίδας — ${name}`;

  const ependytikaLine = investorProgram
    ? `Επενδυτικό πρόγραμμα: ${investorProgram}`
    : null;

  const text =
    source === "wizard"
      ? [
          `Πηγή: Project Planner (wizard) — Εκτίμηση έργου`,
          `Όνομα: ${name}`,
          `Email: ${email}`,
          `Τηλέφωνο: ${phone}`,
          "",
          "Στοιχεία έργου (επιλογές χρήστη):",
          message,
        ].join("\n")
      : [
          `Όνομα: ${name}`,
          `Email: ${email}`,
          phone ? `Τηλέφωνο: ${phone}` : "Τηλέφωνο: —",
          `Ενδιαφέρομαι: ${interest}`,
          ...(ependytikaLine ? [ependytikaLine] : []),
          "",
          "Μήνυμα:",
          message,
        ].join("\n");

  const html =
    source === "wizard"
      ? `
    <p><strong>Πηγή:</strong> Project Planner (wizard) — Εκτίμηση έργου</p>
    <p><strong>Όνομα:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Τηλέφωνο:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Στοιχεία έργου (επιλογές χρήστη):</strong></p>
    <pre style="white-space:pre-wrap;font-family:inherit;margin:0;">${escapeHtml(message)}</pre>
  `
      : `
    <p><strong>Όνομα:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Τηλέφωνο:</strong> ${phone ? escapeHtml(phone) : "—"}</p>
    <p><strong>Ενδιαφέρομαι:</strong> ${escapeHtml(interest)}</p>
    ${
      ependytikaLine
        ? `<p><strong>Επενδυτικό πρόγραμμα:</strong> ${escapeHtml(investorProgram)}</p>`
        : ""
    }
    <p><strong>Μήνυμα:</strong></p>
    <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
  `;

  const { error } = await resend.emails.send({
    from: FROM,
    to: getRecipients(),
    replyTo: email,
    subject,
    text,
    html,
  });

  if (error) {
    return NextResponse.json(
      { error: "Η αποστολή απέτυχε. Δοκιμάστε ξανά αργότερα ή καλέστε μας." },
      { status: 502 },
    );
  }

  const metaEventId =
    typeof body.metaEventId === "string" && META_EVENT_ID_PATTERN.test(body.metaEventId)
      ? body.metaEventId
      : undefined;

  if (metaEventId && isMetaCapiEnabled()) {
    const leadInput = {
      eventId: metaEventId,
      formName: source === "wizard" ? ("project_wizard" as const) : ("epikoinonia" as const),
      email,
      phone,
      name,
      ip,
      userAgent: request.headers.get("user-agent") ?? undefined,
      fbp: readCookie(request, "_fbp"),
      fbc: readCookie(request, "_fbc"),
      sourceUrl: resolveSourceUrl(request, body.pageUrl),
    };
    // Awaited (not after()): on AWS Amplify the Lambda can freeze once the response is sent.
    // sendMetaLead never throws and times out after 4s.
    await sendMetaLead(leadInput);
  }

  return NextResponse.json({ ok: true });
}
