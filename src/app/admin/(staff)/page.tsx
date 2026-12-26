import Link from "next/link";
import { getProgram } from "@/data/programs";
import { requireStaff } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { statusInfo, statuses, type Status } from "@/lib/status";
import { getStaffStore } from "@/lib/store";

export const metadata = { title: "Applications" };

export default async function ApplicationsPage({ searchParams }: PageProps<"/admin">) {
  await requireStaff();
  const query = await searchParams;
  const status = statuses.find((s) => s === query.status) as Status | undefined;
  const q = typeof query.q === "string" ? query.q.slice(0, 80) : "";
  const rows = await (await getStaffStore()).listApplications({ status, query: q });

  return (
    <>
      <h1 className="text-2xl">Applications</h1>
      <form className="mt-6 grid items-end gap-3 sm:grid-cols-[1fr_14rem_auto]">
        <label className="font-semibold">
          Name, mobile or number
          <input name="q" defaultValue={q} className="field mt-1 font-normal" />
        </label>
        <label className="font-semibold">
          Status
          <select name="status" defaultValue={status ?? ""} className="field mt-1 font-normal">
            <option value="">All</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusInfo[s].label}
              </option>
            ))}
          </select>
        </label>
        <button className="btn">Filter</button>
      </form>

      {rows.length === 0 ? (
        <p className="mt-10">{q || status ? "Nothing matches this filter." : "No applications yet. New ones appear here."}</p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[48rem] text-left">
            <thead>
              <tr className="border-b-2 border-ink">
                {["Student", "Course", "Mobile", "Place", "Status", "Sent"].map((h) => (
                  <th key={h} scope="col" className="py-2 pr-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-rule align-top">
                  <td className="py-3 pr-4">
                    <Link href={`/admin/applications/${r.id}`} className="link font-semibold">
                      {r.fullName}
                    </Link>
                    <span className="block text-sm text-ink-soft">{r.number}</span>
                  </td>
                  <td className="py-3 pr-4">{getProgram(r.program)?.name}</td>
                  <td className="py-3 pr-4 whitespace-nowrap">{r.phone}</td>
                  <td className="py-3 pr-4">
                    {r.city}, {r.state}
                  </td>
                  <td className="py-3 pr-4 font-semibold">{statusInfo[r.status].label}</td>
                  <td className="py-3 whitespace-nowrap">{formatDate(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 200 && <p className="mt-4">Showing the newest 200. Use the filter to find older ones.</p>}
        </div>
      )}
    </>
  );
}
