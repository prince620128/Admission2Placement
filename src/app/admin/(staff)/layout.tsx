import Link from "next/link";
import { Logo } from "@/components/logo";
import { requireStaff } from "@/lib/auth";
import { signOut } from "../actions";

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  const staff = await requireStaff();
  return (
    <>
      {staff.local && (
        <p className="board rounded-none border-x-0 border-t-0 px-5 py-2 text-center text-sm font-semibold">
          Test mode on this computer. No login, and data stays in the .data folder.
        </p>
      )}
      <header className="border-b border-rule">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <Logo />
          <nav aria-label="Staff" className="flex flex-wrap items-center gap-x-6 gap-y-1 font-medium">
            <Link href="/admin" className="py-2 hover:underline">
              Applications
            </Link>
            <Link href="/admin/callbacks" className="py-2 hover:underline">
              Call requests
            </Link>
            <Link href="/admin/outcomes" className="py-2 hover:underline">
              Outcomes
            </Link>
            {!staff.local && (
              <form action={signOut}>
                <button type="submit" className="link py-2">
                  Sign out {staff.name}
                </button>
              </form>
            )}
          </nav>
        </div>
      </header>
      <main className="wrap py-10">{children}</main>
    </>
  );
}
