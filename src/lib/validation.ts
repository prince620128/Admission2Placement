import { z } from "zod";
import { programs } from "../data/programs.ts";
import { startPoints } from "../data/routes.ts";
import { statuses } from "./status.ts";

/** Accepts "+91 62012 85859", "06201285859" and similar, and returns ten digits. */
export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

/** Accepts "a2p 1f3c9b2e", "1F3C9B2E" and similar, and returns "A2P-1F3C9B2E". */
export function normalizeNumber(value: string) {
  const compact = value.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^A2P/, "");
  return `A2P-${compact}`;
}

export function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

export function ageOn(dob: string, today = todayInIndia()) {
  const [y, m, d] = dob.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return ty - y - (tm < m || (tm === m && td < d) ? 1 : 0);
}

const phone = z
  .string()
  .transform(normalizePhone)
  .refine((v) => /^[6-9]\d{9}$/.test(v), "Enter a 10-digit Indian mobile number");

const name = z.string().trim().min(2, "Enter the full name").max(80, "Use 80 characters or fewer");

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or fewer`)
    .optional()
    .transform((v) => v || null);

const programSlugs = programs.map((p) => p.slug) as [string, ...string[]];
const startIds = startPoints.map((s) => s.id) as [string, ...string[]];

export const contactModes = ["call", "whatsapp", "email"] as const;
export const contactTimes = ["morning", "afternoon", "evening"] as const;

export const applicationSchema = z
  .object({
    program: z.enum(programSlugs, "Choose a course"),
    startingPoint: z.enum(startIds, "Choose your last exam"),
    fullName: name,
    dob: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter the date of birth")
      .refine((v) => {
        const date = new Date(`${v}T00:00:00Z`);
        return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(v);
      }, "Enter a real date")
      .refine((v) => ageOn(v) >= 12 && ageOn(v) <= 90, "Check the year of birth"),
    phone,
    email: z
      .string()
      .trim()
      .max(120)
      .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a full email address, or leave it empty")
      .transform((v) => v || null),
    state: z.string().trim().min(2, "Choose your state").max(60),
    city: z.string().trim().min(2, "Enter your city or district").max(60),
    message: optional(600),
    guardianName: optional(80),
    guardianPhone: z
      .string()
      .optional()
      .transform((v) => (v ? normalizePhone(v) : null)),
    contactMode: z.enum(contactModes, "Choose how we should contact you"),
    contactTime: z.enum(contactTimes, "Choose a time"),
    consent: z.literal("yes", "Tick this box so we can use these details for your application"),
    guardianConsent: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (v.contactMode === "email" && !v.email) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Enter your email, or choose call or WhatsApp" });
    }
    if (ageOn(v.dob) < 18) {
      if (!v.guardianName || v.guardianName.length < 2) {
        ctx.addIssue({ code: "custom", path: ["guardianName"], message: "Enter a parent's or guardian's name" });
      }
      if (!v.guardianPhone || !/^[6-9]\d{9}$/.test(v.guardianPhone)) {
        ctx.addIssue({ code: "custom", path: ["guardianPhone"], message: "Enter their 10-digit mobile number" });
      }
      if (v.guardianConsent !== "yes") {
        ctx.addIssue({ code: "custom", path: ["guardianConsent"], message: "A parent or guardian must agree and tick this box" });
      }
    }
  });

export type ApplicationInput = z.output<typeof applicationSchema>;

export const callbackSchema = z.object({
  fullName: name,
  phone,
  question: optional(400),
  contactMode: z.enum(["call", "whatsapp"], "Choose call or WhatsApp"),
  contactTime: z.enum(contactTimes, "Choose a time"),
  consent: z.literal("yes", "Tick this box so we can contact you"),
});

export type CallbackInput = z.output<typeof callbackSchema>;

export const trackSchema = z.object({
  number: z
    .string()
    .transform(normalizeNumber)
    .refine((v) => /^A2P-[0-9A-F]{8}$/.test(v), "Enter the number as you received it, like A2P-1F3C9B2E"),
  phone,
});

export const updateSchema = z.object({
  id: z.uuid(),
  status: z.enum(statuses),
  publicNote: optional(500),
  privateNote: optional(1000),
});

export const storySchema = z.object({
  studentName: name,
  fromPoint: z.string().trim().min(2, "Enter where the student started").max(80),
  outcome: z.string().trim().min(2, "Enter the confirmed result").max(140),
  year: z.coerce.number().int().min(2015).max(2100),
  quote: optional(400),
  consentRef: z.string().trim().min(3, "Enter where the signed consent is kept").max(200),
  consent: z.literal("yes", "You can only add outcomes with written consent"),
});

export type StoryInput = Omit<z.output<typeof storySchema>, "consent">;

export type FieldErrors = Record<string, string>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
