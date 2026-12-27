import type { Metadata } from "next";
import { PageHead, Prose } from "@/components/page";
import { formatPhone, site } from "@/config/site";

export const metadata: Metadata = { title: "Fees and refunds", alternates: { canonical: "/refunds" } };

export default function RefundsPage() {
  return (
    <>
      <PageHead title="Fees and refunds">
        <p>Who you pay, and what you should have in your hand before you do. Last updated 27 December 2026.</p>
      </PageHead>
      <Prose>
        <h2>Sending an application</h2>
        <p>Free.</p>
        <h2>Board, university and counselling fees</h2>
        <p>
          Pay these directly to the board, university or authority. Its own rules decide any refund. We cannot refund money
          that we did not receive.
        </p>
        <h2>Our service fee</h2>
        <p>
          Before you decide, we give you the amount, what it covers and when it can be refunded, in writing. If you do not
          have this in writing, do not pay. This also applies to training and placement.
        </p>
        <h2>Receipts</h2>
        <p>You get a receipt for every payment to us. If anyone collects money in our name without one, call us.</p>
        <h2>Ask for a refund</h2>
        <p>
          Write to{" "}
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>{" "}
          or call {formatPhone(site.phones[0])} with your application number.
        </p>
      </Prose>
    </>
  );
}
