import type { Metadata } from "next";
import Link from "next/link";
import { BoardTable } from "@/components/board-table";
import { PageHead } from "@/components/page";

export const metadata: Metadata = {
  title: "NIOS or BOSSE: age, fees, dates and credit transfer",
  description: "Compare NIOS and BOSSE for Class 10 and Class 12 if you failed or left school. Figures with official links.",
  alternates: { canonical: "/nios-vs-bosse" },
};

export default function BoardsPage() {
  return (
    <>
      <PageHead title="NIOS or BOSSE for 10th and 12th" photo="exam">
        <p>Both let you finish school after failing or leaving. The right one depends on your age, your old marks and where you want to study next.</p>
      </PageHead>
      <div className="wrap">
        <BoardTable />
        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
          <section>
            <h2 className="text-xl">NIOS may suit you if</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>You are 14 and need Class 10</li>
              <li>You want the lower board fee</li>
              <li>You want the national board that most offices already know</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl">BOSSE may suit you if</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>You passed three or four subjects and want to keep them</li>
              <li>You passed them more than five years ago</li>
              <li>Your target college has confirmed in writing that it accepts BOSSE</li>
            </ul>
          </section>
        </div>
        <section className="mt-14 max-w-prose">
          <h2 className="text-xl">Before you choose either</h2>
          <p className="mt-3">
            Being on the COBSE list is a strong sign, but each college, exam and employer sets its own rules. Ask the one
            you are aiming for, and keep its reply. We help you write that email.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/pass-planner" className="btn">
              Check my marks
            </Link>
            <Link href="/apply?from=10-not" className="btn-quiet">
              Apply for Class 10
            </Link>
            <Link href="/apply?from=12-not" className="btn-quiet">
              Apply for Class 12
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
