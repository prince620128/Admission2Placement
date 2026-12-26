import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export function supabaseEnv() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

/** For public pages: no session, limited to what an anonymous visitor may do. */
export function publicClient(env: { url: string; key: string }) {
  return createClient(env.url, env.key, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** For the admin area: acts as the signed-in staff member. */
export async function sessionClient(env: { url: string; key: string }) {
  const cookieStore = await cookies();
  return createServerClient(env.url, env.key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (items) => {
        try {
          for (const { name, value, options } of items) cookieStore.set(name, value, options);
        } catch {
          // Pages cannot set cookies. middleware.ts refreshes the session before they render.
        }
      },
    },
  });
}
