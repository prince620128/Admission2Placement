import "server-only";
import { publicClient, sessionClient, supabaseEnv } from "../supabase/server";
import { createPublicStore, createStaffStore } from "./supabase";
import { NotConfigured, type PublicStore, type StaffStore } from "./types";

/** True only for `npm run dev` without Supabase keys. Never true in production. */
export function isLocalMode() {
  return process.env.NODE_ENV === "development" && !supabaseEnv();
}

async function localStore() {
  if (process.env.NODE_ENV !== "development") throw new NotConfigured();
  const { createLocalStore } = await import("./local");
  return createLocalStore();
}

export async function getPublicStore(): Promise<PublicStore> {
  const env = supabaseEnv();
  return env ? createPublicStore(publicClient(env)) : localStore();
}

/** Call only after requireStaff(). */
export async function getStaffStore(): Promise<StaffStore> {
  const env = supabaseEnv();
  return env ? createStaffStore(await sessionClient(env)) : localStore();
}
