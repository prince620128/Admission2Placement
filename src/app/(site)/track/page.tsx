import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/page";
import { TrackForm } from "@/components/track-form";

export const metadata: Metadata = {
  title: "Check your application status",
  description: "Enter your application number and mobile number to see each step and its date.",
  alternates: { canonical: "/track" },
};

export default async function TrackPage({ searchParams }: PageProps<"/track">) {
  const { number } = await searchParams;
  return (
    <>
      <PageHead title="Check your application status">
        <p>Enter the application number you received and the mobile number you applied with.</p>
      </PageHead>
      <div className="wrap">
        <TrackForm number={typeof number === "string" ? number.slice(0, 20) : undefined} />
        <p className="mt-12 text-ink-soft">
          Lost your number?{" "}
          <Link href="/contact" className="link">
            Contact us
          </Link>{" "}
          from the same mobile.
        </p>
      </div>
    </>
  );
}
