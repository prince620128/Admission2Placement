import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Prose } from "@/components/page";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <>
      <PageHead title="Terms">
        <p>What we do, what we cannot do, and what we expect from you. Last updated 26 December 2026.</p>
      </PageHead>
      <Prose>
        <h2>What we do</h2>
        <p>We explain options, help with forms and documents, and tell you the status of your application.</p>
        <h2>What we are not</h2>
        <p>
          We are not a school board, university, counselling authority or government office. They decide admissions, hold
          exams and issue certificates. Their names on this website are for information and do not mean they endorse us.
        </p>
        <h2>No guarantees</h2>
        <p>We do not guarantee admission, a seat, marks, a pass or a job. No one can do so honestly.</p>
        <h2>Information on this website</h2>
        <p>Fees, dates and rules change. We note when we checked them. Confirm on the official site before you pay or decide.</p>
        <h2>What we expect from you</h2>
        <ul>
          <li>True information and genuine documents</li>
          <li>No request for false certificates or changed records. We close such applications</li>
        </ul>
        <h2>Fees</h2>
        <p>
          See{" "}
          <Link className="link" href="/refunds">
            fees and refunds
          </Link>
          .
        </p>
      </Prose>
    </>
  );
}
