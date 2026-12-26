import type { Metadata } from "next";
import { External, PageHead } from "@/components/page";
import { checks, redFlags } from "@/data/verify";

export const metadata: Metadata = {
  title: "Verify a college, university or board",
  description: "Official places to check whether a board, university, college or medical seat is genuine, and signs of fraud.",
  alternates: { canonical: "/verify" },
};

export default function VerifyPage() {
  return (
    <>
      <PageHead title="Verify before you pay">
        <p>Use these official sites to check any offer, including ours. Checking is free and takes a few minutes.</p>
      </PageHead>
      <div className="wrap">
        <ul className="divide-y divide-rule border-y border-rule">
          {checks.map((c) => (
            <li key={c.url} className="grid gap-x-12 gap-y-2 py-6 md:grid-cols-[1fr_1.3fr]">
              <div>
                <h2 className="text-lg">{c.question}</h2>
                <p className="mt-1">
                  <External href={c.url}>{c.where}</External>
                </p>
              </div>
              <p className="max-w-prose">{c.how}</p>
            </li>
          ))}
        </ul>
        <section className="mt-16">
          <h2 className="text-2xl">Signs of fraud</h2>
          <ul className="mt-5 max-w-prose list-disc space-y-2 pl-5">
            {redFlags.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-prose">
            Already paid someone? Call the national cyber crime helpline, <a className="link" href="tel:1930">1930</a>, as
            soon as you can, and keep every message and receipt.
          </p>
        </section>
      </div>
    </>
  );
}
