import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/page";
import { programs } from "@/data/programs";
import { lines, type LineId } from "@/data/routes";

export const metadata: Metadata = {
  title: "Courses from Class 10 to MBA and medical",
  description: "Class 10, Class 12, BTech, MTech, BBA, MBA, medical UG and PG, and other degrees: who can apply, documents and costs.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHead title="Courses">
        <p>Each page tells you who can apply, how admission works, what it costs, and where to check it officially.</p>
      </PageHead>
      <div className="wrap space-y-12">
        {(Object.keys(lines) as LineId[]).map((id) => (
          <section key={id} className="relative pl-9">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2.5 rounded-full" style={{ background: lines[id].color }} />
            <h2 className="text-xl">{lines[id].name}</h2>
            <ul className="mt-4 grid gap-x-12 gap-y-6 md:grid-cols-2">
              {programs
                .filter((p) => p.line === id)
                .map((p) => (
                  <li key={p.slug}>
                    <h3 className="text-lg">
                      <Link href={`/programs/${p.slug}`} className="link">
                        {p.name}
                      </Link>{" "}
                      <span lang="hi" className="text-base font-medium">
                        {p.hi}
                      </span>
                    </h3>
                    <p className="mt-1 max-w-prose text-ink-soft">{p.summary}</p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
