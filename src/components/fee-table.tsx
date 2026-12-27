import Link from "next/link";
import { courseFor } from "@/data/catalog/courses";
import { rupees, type Fee } from "@/data/catalog/fees";
import { getUniversity } from "@/data/catalog/universities";
import { External } from "./page";

const per = { semester: "per semester", year: "per year", "first-year": "for the first year", programme: "for the full course" };

/**
 * `by` picks the first column: the university on a course page, the course on a university page.
 * On a phone each row stacks, so the full fee and its source show without sideways scrolling.
 * The roles are there because a stacked table loses its table meaning for screen readers.
 */
export function FeeTable({ fees, by }: { fees: Fee[]; by: "university" | "course" }) {
  const rows = [...fees].sort((a, b) => (a.total ?? 1e9) - (b.total ?? 1e9));
  return (
    <div className="card relative overflow-x-auto">
      <table role="table" className="w-full text-left text-sm max-sm:block">
        <thead role="rowgroup" className="bg-platform text-xs max-sm:sr-only">
          <tr role="row">
            <th role="columnheader" scope="col" className="px-4 py-3 font-semibold">{by === "university" ? "University" : "Course"}</th>
            <th role="columnheader" scope="col" className="px-4 py-3 font-semibold">Fee</th>
            <th role="columnheader" scope="col" className="px-4 py-3 font-semibold">Full course</th>
            <th role="columnheader" scope="col" className="px-4 py-3 font-semibold">Source</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((f) => {
            const course = courseFor(f.course)!;
            return (
              <tr key={`${f.university}-${f.course}-${f.only}`} role="row" className="border-t border-rule align-top max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:gap-x-4 max-sm:gap-y-2 max-sm:p-4 max-sm:first:border-t-0">
                <th role="rowheader" scope="row" className="font-medium sm:px-4 sm:py-3">
                  <Link href={`/university/${f.university}/${course.slug}`} className="link">
                    {by === "university" ? getUniversity(f.university)!.name : course.name}
                  </Link>
                  {f.only && <span className="block text-xs font-normal text-ink-soft">{f.only}</span>}
                </th>
                <td role="cell" className="max-sm:order-3 max-sm:col-span-2 sm:px-4 sm:py-3">
                  {rupees(f.amount)} <span className="text-xs text-ink-soft">{per[f.per]}</span>
                  {f.note && <span className="block text-xs text-ink-soft">{f.note}</span>}
                </td>
                <td role="cell" className="font-semibold max-sm:order-2 max-sm:text-right sm:px-4 sm:py-3">
                  {f.total ? rupees(f.total) : "Ask"}
                  <span aria-hidden className="block text-xs font-normal text-ink-soft sm:hidden">
                    full course
                  </span>
                </td>
                <td role="cell" className="text-xs max-sm:order-4 max-sm:col-span-2 max-sm:flex max-sm:gap-3 sm:px-4 sm:py-3">
                  <External href={f.source}>University page</External>
                  <span className="block text-ink-soft">{f.checkedOn}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
