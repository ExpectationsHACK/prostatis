/**
 * Field checks for the account forms, shared by the server actions (the real check) and tests.
 * Each returns one plain message per field that needs fixing; an empty object means it's fine.
 */

export type FieldErrors = Partial<Record<"name" | "email" | "password" | "confirm" | "whatsapp", string>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function checkEmail(email: string): string | undefined {
  if (!email) return "Enter your email address.";
  if (!EMAIL_RE.test(email)) return "That doesn't look like an email address. Check for a missing @ or dot.";
}

export function checkNewPassword(password: string): string | undefined {
  if (!password) return "Choose a password.";
  if (password.length < 8) return `Use at least 8 characters (that's ${password.length}).`;
}

export function validateSignup(v: { name: string; email: string; password: string; whatsapp: string }): FieldErrors {
  const f: FieldErrors = {};
  if (!v.name) f.name = "Enter your full name.";
  const email = checkEmail(v.email);
  if (email) f.email = email;
  const pw = checkNewPassword(v.password);
  if (pw) f.password = pw;
  // Optional, but if given it must be a real number: we use it to add members to the community.
  const wa = checkWhatsapp(v.whatsapp);
  if (wa) f.whatsapp = wa;
  return f;
}

/** An optional WhatsApp number: empty is fine, anything else must be a full phone number. */
export function checkWhatsapp(raw: string): string | undefined {
  const digits = raw.replace(/\D/g, "");
  if (raw && (digits.length < 10 || digits.length > 15)) return "Enter a full phone number, like 0803 123 4567, or leave it empty.";
}

/** A Nigerian local number (0803…) becomes +234803…; other numbers keep their digits and a leading +. */
export function normaliseWhatsapp(raw: string) {
  const digits = raw.replace(/[^\d+]/g, "");
  if (/^0\d{10}$/.test(digits)) return "+234" + digits.slice(1);
  if (/^234\d{10}$/.test(digits)) return "+" + digits;
  return digits;
}

export function validateNewPassword(password: string, confirm: string): FieldErrors {
  const f: FieldErrors = {};
  const pw = checkNewPassword(password);
  if (pw) f.password = pw;
  else if (password !== confirm) f.confirm = "The two passwords don't match. Type the same password in both boxes.";
  return f;
}

/** The summary line above the button when fields need fixing. */
export const fixFields = (f: FieldErrors) => {
  const n = Object.keys(f).length;
  return n === 1 ? "Please fix the highlighted field." : `Please fix the ${n} highlighted fields.`;
};
