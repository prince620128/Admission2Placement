import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { getStaff } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getStaff()) redirect("/admin");
  return (
    <main className="wrap max-w-md py-16">
      <Logo />
      <h1 className="mt-10 mb-6 text-2xl">Staff sign-in</h1>
      <LoginForm />
    </main>
  );
}
