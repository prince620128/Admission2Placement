import type { Metadata } from "next";
import Link from "next/link";
import { External, PageHead } from "@/components/page";
import { fakeSource, fakeUniversities } from "@/data/catalog/fake-universities";

const total = fakeUniversities.reduce((n, s) => n + s.names.length, 0);

export const metadata: Metadata = {
  title: `Fake universities in India: UGC list, ${fakeSource.asOn}`,
  description: `UGC names ${total} fake universities as on ${fakeSource.asOn}. See them state by state and check an offer before you pay.`,
  alternates: { canonical: "/fake-universities" },
};

export default function FakeUniversitiesPage() {
  return (
    <>
      <PageHead title="Fake universities in India" crumb="Fake universities">
        <p>
          UGC names {total} institutions that cannot give a degree, as on {fakeSource.asOn}. <External href={fakeSource.page}>See the current list on UGC</External> or{" "}
          <External href={fakeSource.pdf}>open the PDF we read</External>.
        </p>
      </PageHead>
      <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_20rem]">
        <ul className="grid gap-4 md:grid-cols-2">
          {fakeUniversities.map((s) => (
            <li key={s.state} className={`card p-5 ${s.names.length > 8 ? "md:row-span-3" : ""}`}>
              <h2 className="flex items-center justify-between text-lg">
                {s.state}
                <span className="chip bg-error text-white">{s.names.length}</span>
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
                {s.names.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <aside className="space-y-6 lg:sticky lg:top-24">
          <section className="rounded-md bg-board-soft p-5">
            <h2 className="text-lg">Not on this list?</h2>
            <p className="mt-2 text-sm">That alone does not make a university genuine. Look for it on the UGC list for your course and session too.</p>
            <Link href="/universities" className="btn mt-4 w-full">
              Search recognised universities
            </Link>
          </section>
          <section className="card p-5">
            <h2 className="text-lg">Already paid one of these?</h2>
            <p className="mt-2 text-sm">
              Call the cyber crime helpline,{" "}
              <a className="link" href="tel:1930">
                1930
              </a>
              , and keep every message and receipt.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
