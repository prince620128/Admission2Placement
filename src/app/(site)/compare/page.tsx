import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PrintButton } from "@/components/compare";
import { Icon } from "@/components/icon";
import { External, PageHead } from "@/components/page";
import { Badge } from "@/components/university-card";
import { courseFor, courses } from "@/data/catalog/courses";
import { feesFor, rupees } from "@/data/catalog/fees";
import { getUniversity, modesOf, programmesFor, ugcSource, universities, type University } from "@/data/catalog/universities";

export const metadata: Metadata = {
  title: "Compare universities side by side",
  description: "Put up to three universities next to each other: courses, modes, fees, type and UGC recognition.",
  alternates: { canonical: "/compare" },
};

const degrees = courses.filter((c) => c.degree);
const per = { semester: "a semester", year: "a year", programme: "in total" };

type Row = { label: string; cells: { key: string; show: ReactNode }[] };

export default async function ComparePage({ searchParams }: PageProps<"/compare">) {
  const query = await searchParams;
  const wanted = [query.u].flat().flatMap((v) => v?.split(",") ?? []);
  const chosen = [...new Set(wanted)].flatMap((s) => getUniversity(s) ?? []).slice(0, 3);
  const course = degrees.find((c) => c.degree === query.course);
  const rows = chosen.length > 1 ? buildRows(chosen, course?.degree) : [];
  const without = (slug: string) => `/compare?u=${chosen.filter((u) => u.slug !== slug).map((u) => u.slug).join(",")}${course ? `&course=${course.degree}` : ""}`;

  return (
    <>
      <PageHead title="Compare universities" crumb="Compare">
        <p>Choose two or three. Add a course to compare only that course and its fee.</p>
      </PageHead>
      <div className="wrap">
        <form action="/compare" className="card no-print grid items-end gap-4 p-4 sm:grid-cols-2 md:p-5 lg:grid-cols-[1fr_1fr_1fr_11rem_auto]">
          {[0, 1, 2].map((i) => (
            <label key={i} className="block min-w-0 text-sm font-medium">
              University {i + 1}
              {i === 2 && " (optional)"}
              <select key={chosen[i]?.slug} name="u" defaultValue={chosen[i]?.slug ?? ""} className="field mt-1">
                <option value="">Choose</option>
                {universities.map((u) => (
                  <option key={u.slug} value={u.slug}>
                    {u.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <label className="block text-sm font-medium">
            Course
            <select key={course?.degree} name="course" defaultValue={course?.degree ?? ""} className="field mt-1">
              <option value="">All courses</option>
              {degrees.map((c) => (
                <option key={c.slug} value={c.degree}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn min-h-12">
            Compare
          </button>
        </form>

        {rows.length === 0 ? (
          <div className="mt-8 rounded-md bg-platform p-6">
            <p className="font-semibold">{chosen.length === 1 ? `Choose one more to compare with ${chosen[0].name}.` : "Choose at least two universities."}</p>
            <p className="mt-1 text-sm text-ink-soft">You can also press Compare on any university card and open this page from the bar that appears.</p>
            <Link href="/universities" className="btn-quiet mt-4 bg-white">
              Browse universities
            </Link>
          </div>
        ) : (
          <div className="compare mt-8">
            <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-4">
              <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
                <input id="differences" type="checkbox" className="size-5 accent-stamp" />
                Show only the differences
              </label>
              <PrintButton>Print or save as PDF</PrintButton>
            </div>
            <div className="card relative overflow-x-auto">
              <table className={`w-full table-fixed text-left text-xs sm:text-sm ${chosen.length > 2 ? "min-w-[34rem]" : ""}`}>
                <caption className="sr-only">University comparison</caption>
                <thead>
                  <tr className="align-top">
                    <th scope="col" className="sticky left-0 z-1 w-24 bg-platform p-3 font-semibold md:w-48 md:p-4">
                      {course ? course.name : "All courses"}
                    </th>
                    {chosen.map((u) => (
                      <th key={u.slug} scope="col" className="border-l border-rule p-3 font-semibold md:p-4">
                        <span className="flex items-start justify-between gap-2">
                          <Badge name={u.name} />
                          <Link href={without(u.slug)} aria-label={`Remove ${u.name}`} className="no-print -mt-2 -mr-2 grid size-11 place-items-center rounded-md hover:bg-platform">
                            <Icon name="close" className="size-4" />
                          </Link>
                        </span>
                        <Link href={`/university/${u.slug}`} className="mt-2 block hover:text-stamp hover:underline">
                          {u.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} data-same={r.cells.every((c) => c.key === r.cells[0].key) || undefined} className="border-t border-rule align-top">
                      <th scope="row" className="sticky left-0 z-1 bg-platform p-3 font-medium md:p-4">
                        {r.label}
                      </th>
                      {r.cells.map((c, i) => (
                        <td key={chosen[i].slug} className="border-l border-rule p-3 break-words md:p-4">
                          {c.show}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-ink-soft">
              Courses and modes: <External href={ugcSource.url}>UGC list for {ugcSource.year}</External>, read on {ugcSource.checkedOn}. Fees: each university&apos;s own
              site. Confirm both before you pay.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

function buildRows(chosen: University[], code?: string): Row[] {
  const text = (label: string, pick: (u: University) => string): Row => ({ label, cells: chosen.map((u) => ({ key: pick(u), show: pick(u) })) });
  const list = (u: University) => programmesFor(u, code);
  const names = (u: University) => (code ? list(u).map((p) => p.name) : [...new Set(list(u).map((p) => courseFor(p.course)?.name ?? "Others"))]);
  const mode = (u: University) => modesOf(list(u)).map((m) => (m === "online" ? "Online" : "Distance")).join(", ") || "Not on the UGC list";

  return [
    text("Type", (u) => u.type),
    text("State", (u) => u.state),
    text("Mode", mode),
    text("UGC session", (u) => (list(u).length ? ugcSource.session : "Not on the UGC list")),
    text(code ? "Courses listed" : "Total courses", (u) => String(list(u).length)),
    {
      label: code ? "Course names" : "Degrees",
      cells: chosen.map((u) => ({
        key: names(u).join("|"),
        show: names(u).length ? (
          <ul className="space-y-1">
            {names(u).slice(0, 12).map((n) => (
              <li key={n}>{n}</li>
            ))}
            {names(u).length > 12 && <li className="text-ink-soft">and {names(u).length - 12} more</li>}
          </ul>
        ) : (
          "None"
        ),
      })),
    },
    {
      label: "Fees we checked",
      cells: chosen.map((u) => {
        const fees = feesFor(u.slug, code);
        return {
          key: fees.map((f) => `${f.course}${f.amount}`).join("|"),
          show: fees.length ? (
            <ul className="space-y-1.5">
              {fees.map((f) => (
                <li key={`${f.course}${f.only}`}>
                  <b className="font-semibold">{courseFor(f.course)!.name}</b> {f.total ? `${rupees(f.total)} in total` : `${rupees(f.amount)} ${per[f.per]}`}
                  {f.only && <span className="block text-xs text-ink-soft">{f.only}</span>}
                </li>
              ))}
            </ul>
          ) : (
            "Ask for the current fee"
          ),
        };
      }),
    },
  ];
}
