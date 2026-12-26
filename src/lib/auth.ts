import "server-only";
import { redirect } from "next/navigation";
import { isLocalMode } from "./store";
import { sessionClient, supabaseEnv } from "./supabase/server";

export type Staff = { name: string; local: boolean };

/** Returns the signed-in staff member, or null. Being signed in is not enough: a staff row is needed too. */
export async function getStaff(): Promise<Staff | null> {
  if (isLocalMode()) return { name: "Local test", local: true };
  const env = supabaseEnv();
  if (!env) return null;
  const db = await sessionClient(env);
  const { data } = await db.auth.getClaims();
  const userId = data?.claims.sub;
  if (!userId) return null;
  const { data: row } = await db.from("staff").select("name").eq("user_id", userId).maybeSingle();
  return row ? { name: row.name, local: false } : null;
}

export async function requireStaff(): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return staff;
}
