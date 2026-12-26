import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { getProgram } from "@/data/programs";
import { getStart } from "@/data/routes";
import { requireStaff } from "@/lib/auth";
import { formatDate, formatDateTime } from "@/lib/format";
import { statusInfo } from "@/lib/status";
import { getStaffStore } from "@/lib/store";
import { ageOn } from "@/lib/validation";
import { UpdateForm } from "./update-form";

export const metadata = { title: "Application" };

export default async function ApplicationPage({ params }: PageProps<"/admin/applications/[id]">) {
  await requireStaff();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const found = await (await getStaffStore()).getApplication(id);
  if (!found) notFound();
  const { application: a, events } = found;

  const rows: [string, React.ReactNode][] = [
    ["Course", getProgram(a.program)?.name],
    ["Last exam", getStart(a.startingPoint)?.label],
    ["Date of birth", `${formatDate(a.dob)}, age ${ageOn(a.dob)}`],
    ["Mobile", <a key="p" className="link" href={`tel:+91${a.phone}`}>{a.phone}</a>],
    ["Email", a.email],
    ["Place", `${a.city}, ${a.state}`],
    [
      "Parent or guardian",
      a.guardianName && (
        <>
          {a.guardianName}, <a className="link" href={`tel:+91${a.guardianPhone}`}>{a.guardianPhone}</a>
        </>
      ),
    ],
    ["Contact by", `${a.contactMode}, ${a.contactTime}`],
    ["Student's note", a.message],
    ["Sent", formatDateTime(a.createdAt)],
  ];

  return (
    <>
      <p>
        <Link href="/admin" className="link">
          All applications
        </Link>
      </p>
      <h1 className="mt-4 text-2xl">{a.fullName}</h1>
      <p className="mt-1 text-lg">
        {a.number}, <b>{statusInfo[a.status].label}</b>
      </p>
      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <dl className="h-fit divide-y divide-rule border-y border-rule">
          {rows
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label} className="grid gap-x-4 py-2.5 sm:grid-cols-[10rem_1fr]">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="whitespace-pre-line wrap-anywhere">{value}</dd>
              </div>
            ))}
        </dl>
        <div>
          <h2 className="mb-5 text-xl">Update status</h2>
          <UpdateForm key={events.length} id={a.id} status={a.status} />
          <h2 className="mt-12 text-xl">History</h2>
          <ul className="mt-3 divide-y divide-rule border-y border-rule">
            {events.map((e) => (
              <li key={e.id} className="py-3">
                <p>
                  <b>{statusInfo[e.status].label}</b>, {formatDateTime(e.createdAt)}
                </p>
                {e.publicNote && <p className="whitespace-pre-line">Student sees: {e.publicNote}</p>}
                {e.privateNote && <p className="whitespace-pre-line text-ink-soft">Staff only: {e.privateNote}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
