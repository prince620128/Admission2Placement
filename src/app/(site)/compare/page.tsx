import type { Metadata } from "next";
import { Suspense } from "react";
import { CompareFromUrl, CompareView } from "@/components/compare-view";
import { PageHead } from "@/components/page";

export const metadata: Metadata = {
  title: "Compare universities side by side",
  description: "Put up to three universities next to each other: courses, modes, fees, type and UGC recognition.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return (
    <>
      <PageHead title="Compare universities" crumb="Compare">
        <p>Choose two or three. Add a course to compare only that course and its fee.</p>
      </PageHead>
      <Suspense fallback={<CompareView />}>
        <CompareFromUrl />
      </Suspense>
    </>
  );
}
