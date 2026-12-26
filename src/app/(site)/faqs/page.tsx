import type { Metadata } from "next";
import Link from "next/link";
import { Faqs, PageHead } from "@/components/page";
import { categories, coursesIn } from "@/data/catalog/courses";
import { siteFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Questions and answers about admission",
  description: "Validity of online and distance degrees, fees, open boards, exams and how we work.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <>
      <PageHead title="Questions and answers" crumb="Questions" />
      <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_19rem]">
        <div className="space-y-10">
          {siteFaqs.map((g) => (
            <section key={g.group}>
              <h2 className="mb-4 text-2xl">{g.group}</h2>
              <Faqs items={g.items} schema={false} />
            </section>
          ))}
        </div>
        <aside className="card p-5 lg:sticky lg:top-24">
          <h2 className="text-lg">Questions by course</h2>
          {categories.map((c) => (
            <div key={c.id} className="mt-4">
              <h3 className="text-sm">{c.name}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {coursesIn(c.id).map((x) => (
                  <li key={x.slug}>
                    <Link href={`/courses/${x.slug}#faqs`} className="chip min-h-9 px-3 hover:bg-panel">
                      {x.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
