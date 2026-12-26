import Link from "next/link";
import { courseFor } from "@/data/catalog/courses";
import { rupees, type Fee } from "@/data/catalog/fees";
import { getUniversity } from "@/data/catalog/universities";
import { External } from "./page";

const per = { semester: "per semester", year: "per year", "first-year": "for the first year", programme: "for the full course" };

/** `by` picks the first column: the university on a course page, the course on a university page. */
export function FeeTable({ fees, by }: { fees: Fee[]; by: "university" | "course" }) {
  const rows = [...fees].sort((a, b) => (a.total ?? 1e9) - (b.total ?? 1e9));
  return (
    <div className="card relative overflow-x-auto">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="bg-platform text-xs">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">{by === "university" ? "University" : "Course"}</th>
            <th scope="col" className="px-4 py-3 font-semibold">Fee</th>
            <th scope="col" className="px-4 py-3 font-semibold">Full course</th>
            <th scope="col" className="px-4 py-3 font-semibold">Source</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((f) => {
            const course = courseFor(f.course)!;
            return (
              <tr key={`${f.university}-${f.course}-${f.only}`} className="border-t border-rule align-top">
                <th scope="row" className="px-4 py-3 font-medium">
                  <Link href={`/university/${f.university}/${course.slug}`} className="link">
                    {by === "university" ? getUniversity(f.university)!.name : course.name}
                  </Link>
                  {f.only && <span className="block text-xs font-normal text-ink-soft">{f.only}</span>}
                </th>
                <td className="px-4 py-3">
                  {rupees(f.amount)} <span className="text-xs text-ink-soft">{per[f.per]}</span>
                  {f.note && <span className="block text-xs text-ink-soft">{f.note}</span>}
                </td>
                <td className="px-4 py-3 font-semibold">{f.total ? rupees(f.total) : "Ask"}</td>
                <td className="px-4 py-3 text-xs">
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
