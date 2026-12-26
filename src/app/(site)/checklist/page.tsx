import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/compare";
import { PageHead } from "@/components/page";
import { checklist } from "@/data/checklist";

const total = checklist.reduce((n, g) => n + g.items.length, 0);

export const metadata: Metadata = {
  title: `${total} checks before you pay a university`,
  description: "A printable checklist: the university, the course and the money. Do each check yourself in a few minutes.",
  alternates: { canonical: "/checklist" },
};

export default function ChecklistPage() {
  return (
    <>
      <PageHead title={`${total} checks before you pay`} crumb="Checklist">
        <p>Do these yourself for any university, including one we suggest. Your ticks are not saved, so print the page to keep it.</p>
      </PageHead>
      <div className="wrap max-w-4xl">
        <div className="space-y-8">
          {checklist.map((g) => (
            <section key={g.group}>
              <h2 className="mb-3 text-2xl">{g.group}</h2>
              <ul className="card divide-y divide-rule">
                {g.items.map((i) => (
                  <li key={i.check} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4">
                    <label className="flex min-w-0 flex-1 basis-72 gap-3">
                      <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-done" />
                      <span>
                        <span className="block font-medium">{i.check}</span>
                        <span className="block text-sm text-ink-soft">{i.how}</span>
                      </span>
                    </label>
                    {i.href && (
                      <Link href={i.href} className="link no-print ml-8 py-2 text-sm">
                        {i.link}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="no-print mt-8 flex flex-wrap gap-3">
          <PrintButton>Print the checklist</PrintButton>
          <Link href="/verify" className="btn-quiet">
            See the official sites
          </Link>
        </div>
      </div>
    </>
  );
}
