const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export const FIELD_LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  message: 5000,
  interest: 200,
  investorProgram: 120,
  areaOther: 120,
  note: 2000,
  wizardField: 80,
} as const;
