"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/lib/auth";
import { getStaffStore } from "@/lib/store";
import { sessionClient, supabaseEnv } from "@/lib/supabase/server";
import { fieldErrors, storySchema, updateSchema, type FieldErrors } from "@/lib/validation";

type State = { errors?: FieldErrors; message?: string; saved?: number };

export async function signIn(_: State, form: FormData): Promise<State> {
  const env = supabaseEnv();
  if (!env) return { message: "Sign-in is not set up yet." };
  const parsed = z
    .object({ email: z.email("Enter your email"), password: z.string().min(1, "Enter your password") })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const db = await sessionClient(env);
  const { data, error } = await db.auth.signInWithPassword(parsed.data);
  if (error) return { message: "This email and password do not match." };
  const { data: staff } = await db.from("staff").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!staff) {
    await db.auth.signOut();
    return { message: "This login does not have staff access." };
  }
  redirect("/admin");
}

export async function signOut() {
  const env = supabaseEnv();
  if (env) await (await sessionClient(env)).auth.signOut();
  redirect("/admin/login");
}

export async function updateApplication(_: State, form: FormData): Promise<State> {
  await requireStaff();
  const parsed = updateSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  try {
    await (await getStaffStore()).addEvent(parsed.data);
  } catch (error) {
    console.error(error);
    return { message: "This did not save. Try again." };
  }
  revalidatePath("/admin", "layout");
  return { saved: Date.now() };
}

export async function setCallbackDone(form: FormData) {
  await requireStaff();
  const { id, done } = z.object({ id: z.uuid(), done: z.enum(["true", "false"]) }).parse(Object.fromEntries(form));
  await (await getStaffStore()).setCallbackDone(id, done === "true");
  revalidatePath("/admin/callbacks");
}

export async function addStory(_: State, form: FormData): Promise<State> {
  await requireStaff();
  const parsed = storySchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { consent: _c, ...input } = parsed.data;
  try {
    await (await getStaffStore()).createStory(input);
  } catch (error) {
    console.error(error);
    return { message: "This did not save. Try again." };
  }
  revalidatePath("/admin/outcomes");
  return { saved: Date.now() };
}

export async function setStoryPublished(form: FormData) {
  await requireStaff();
  const { id, published } = z
    .object({ id: z.uuid(), published: z.enum(["true", "false"]) })
    .parse(Object.fromEntries(form));
  await (await getStaffStore()).setStoryPublished(id, published === "true");
  revalidatePath("/admin/outcomes");
}
