import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { External, Faqs, PageHead } from "@/components/page";
import { PassPlanner, PassPlannerFromUrl } from "@/components/pass-planner";
import { boardSources } from "@/data/boards";

export const metadata: Metadata = {
  title: "Pass planner: which subjects can you keep?",
  description: "Failed Class 10 or 12? Enter your marks and see which subjects carry over to NIOS and BOSSE, how many exams are left and what the board charges.",
  alternates: { canonical: "/pass-planner" },
};

const faqs = [
  { q: "Will I have to repeat every subject?", a: "Often not. NIOS can carry over up to 2 subjects you passed in the last 5 years. BOSSE can carry over up to 4 from the last 10 years, with at least 33% in each. The new board must also offer the same subject." },
  { q: "Is this plan final?", a: "No. The board decides after it checks your original marksheet. Use the plan to choose a board and to know what to ask." },
  { q: "Do you save my marks?", a: "No. The plan is worked out on your own phone or computer. We see it only if you send it to us." },
];

export default function PassPlannerPage() {
  return (
    <>
      <PageHead title="Which subjects can you keep?" crumb="Pass planner">
        <p>Copy the marks from your failed Class 10 or 12 marksheet. You will see how many exams are left with NIOS and with BOSSE.</p>
      </PageHead>
      <Suspense fallback={<PassPlanner />}>
        <PassPlannerFromUrl />
      </Suspense>
      <div className="wrap mt-16 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <section>
          <h2 className="mb-5 text-2xl">Before you use this plan</h2>
          <Faqs items={faqs} />
        </section>
        <section>
          <h2 className="text-lg">Where the rules come from</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {boardSources.map((s) => (
              <li key={s.url}>
                <External href={s.url}>{s.label}</External>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">Read in December 2026. Boards change fees and rules, so confirm before you pay.</p>
          <Link href="/nios-vs-bosse" className="btn-quiet mt-5">
            Compare both boards
          </Link>
        </section>
      </div>
    </>
  );
}
