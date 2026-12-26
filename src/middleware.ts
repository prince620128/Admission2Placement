import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Keeps the staff session fresh in the admin area. It does not decide who may enter:
 * every admin page and action calls requireStaff().
 *
 * This stays "middleware" and not "proxy" because proxy always runs on Node.js,
 * which the Cloudflare adapter supports only experimentally.
 */
export async function middleware(request: NextRequest) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });
  const db = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (items) => {
        for (const { name, value } of items) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of items) response.cookies.set(name, value, options);
      },
    },
  });
  await db.auth.getClaims();
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
