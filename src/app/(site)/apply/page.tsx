import type { Metadata } from "next";
import { Suspense } from "react";
import { ApplyForm } from "@/components/apply-form";
import { ApplyFromUrl } from "@/components/apply-from-url";
import { PageHead } from "@/components/page";

export const metadata: Metadata = {
  title: "Start your application",
  description: "Apply online in four short steps. Free to send, with a number to check your status.",
  alternates: { canonical: "/apply" },
};

export default function ApplyPage() {
  return (
    <>
      <PageHead title="Start your application">
        <p>Four short steps, about three minutes. You do not need to upload anything now.</p>
      </PageHead>
      <div className="wrap">
        <Suspense fallback={<ApplyForm />}>
          <ApplyFromUrl />
        </Suspense>
      </div>
    </>
  );
}
