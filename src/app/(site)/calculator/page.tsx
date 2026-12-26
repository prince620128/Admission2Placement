import type { Metadata } from "next";
import { Calculator } from "@/components/calculator";
import { PageHead } from "@/components/page";

export const metadata: Metadata = {
  title: "Course fee, EMI and payback calculator",
  description: "Work out the monthly EMI for a course fee, the interest you pay, and how long the fee takes to pay back.",
  alternates: { canonical: "/calculator" },
};

export default function CalculatorPage() {
  return (
    <>
      <PageHead title="Course fee calculator" crumb="Fee calculator">
        <p>Change the numbers to match your offer letter.</p>
      </PageHead>
      <div className="wrap">
        <Calculator />
      </div>
    </>
  );
}
