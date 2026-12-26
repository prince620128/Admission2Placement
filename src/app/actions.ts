"use server";

import { site, formatPhone } from "@/config/site";
import { getPublicStore } from "@/lib/store";
import { NotConfigured, TooManyRequests, type TrackResult } from "@/lib/store/types";
import {
  applicationSchema,
  callbackSchema,
  fieldErrors,
  trackSchema,
  type FieldErrors,
} from "@/lib/validation";

export type FormState<T = null> = { errors?: FieldErrors; message?: string; result?: T };

const callUs = `Please call ${formatPhone(site.phones[0])}.`;

function failure(error: unknown): { message: string } {
  if (error instanceof TooManyRequests) {
    return { message: `This mobile number has already sent 3 requests today. ${callUs}` };
  }
  if (error instanceof NotConfigured) {
    return { message: `Online forms are not open yet. ${callUs}` };
  }
  console.error(error);
  return { message: `This did not save. Check your internet and try again. If it happens again, ${callUs.replace("Please", "please")}` };
}

const isSpam = (form: FormData) => Boolean(form.get("company_website"));

export async function submitApplication(
  _: FormState<{ number: string }>,
  form: FormData,
): Promise<FormState<{ number: string }>> {
  const parsed = applicationSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) {
    return { errors: fieldErrors(parsed.error), message: "Some answers need a correction. They are marked in red." };
  }
  if (isSpam(form)) return { message: `This did not save. ${callUs}` };
  const { consent: _c, guardianConsent: _g, ...input } = parsed.data;
  try {
    return { result: await (await getPublicStore()).createApplication(input) };
  } catch (error) {
    return failure(error);
  }
}

export async function requestCallback(_: FormState<true>, form: FormData): Promise<FormState<true>> {
  const parsed = callbackSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (isSpam(form)) return { message: `This did not save. ${callUs}` };
  const { consent: _c, ...input } = parsed.data;
  try {
    await (await getPublicStore()).createCallback(input);
    return { result: true };
  } catch (error) {
    return failure(error);
  }
}

export async function trackApplication(_: FormState<TrackResult>, form: FormData): Promise<FormState<TrackResult>> {
  const parsed = trackSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  try {
    const result = await (await getPublicStore()).track(parsed.data.number, parsed.data.phone);
    if (!result) {
      return {
        message: "No application matches this number and mobile together. Check both, and use the mobile number from the application.",
      };
    }
    return { result };
  } catch (error) {
    return failure(error);
  }
}
