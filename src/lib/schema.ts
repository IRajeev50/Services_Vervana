import * as z from "zod/mini";

export const BUYER_TYPES = [
  "Quick-commerce platform",
  "HoReCa / institutional kitchen",
  "FPO / FPC / aggregator",
  "Other",
] as const;

export const VOLUMES = [
  "Under 5 tonnes",
  "5–20 tonnes",
  "20–50 tonnes",
  "50+ tonnes",
  "Not sure yet",
] as const;

export const NEED_MAX = 600;

/** Strip spaces, dashes and brackets; turn 0XXXXXXXXXX / 91XXXXXXXXXX into +91XXXXXXXXXX. */
export function normalisePhone(raw: string): string {
  const s = raw.replace(/[\s\-().]/g, "");
  const m = s.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  if (m) return `+91${m[1]}`;
  return s;
}

const phoneOk = (v: string) => /^\+91[6-9]\d{9}$/.test(normalisePhone(v));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// zod/mini keeps the browser bundle small; the API is functional (.check(...)).
const text = (min: number, max: number, msg: string) =>
  z.string().check(z.trim(), z.minLength(min, msg), z.maxLength(max, msg));
const optionalText = (max: number) =>
  z.optional(z.string().check(z.trim(), z.maxLength(max, `Please keep this under ${max} characters.`)));

export const enquirySchema = z.object({
  name: text(2, 100, "Please enter your name."),
  company: text(2, 120, "Please enter your company."),
  role: text(2, 100, "Please enter your role."),
  email: z
    .string()
    .check(
      z.trim(),
      z.maxLength(160, "Please enter a valid email address."),
      z.regex(EMAIL_RE, "Please enter a valid email address."),
    ),
  phone: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Please enter a phone number."),
      z.refine(phoneOk, "Please enter a 10-digit Indian mobile number, with or without +91."),
    ),
  buyerType: z.enum(BUYER_TYPES, { error: "Please choose one." }),
  cities: optionalText(200),
  volume: z.optional(z.union([z.enum(VOLUMES), z.literal("")])),
  need: z
    .string()
    .check(
      z.trim(),
      z.minLength(10, "Tell us a little about what you need (at least 10 characters)."),
      z.maxLength(NEED_MAX, `Please keep this under ${NEED_MAX} characters.`),
    ),
  consent: z.literal(true, { error: "Please tick this box so we can reply." }),
  // Honeypot. Real people never see or fill this. The API route checks it first.
  website: z.optional(z.string()),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export const FIELD_LABELS: Record<string, string> = {
  name: "Name",
  company: "Company",
  role: "Role",
  email: "Email",
  phone: "Phone (WhatsApp)",
  buyerType: "I am a",
  cities: "Cities you buy for",
  volume: "Monthly volume",
  need: "What do you need?",
};
