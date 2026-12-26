import { requireStaff } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { getStaffStore } from "@/lib/store";
import { setCallbackDone } from "../../actions";

export const metadata = { title: "Call requests" };

export default async function CallbacksPage() {
  await requireStaff();
  const rows = await (await getStaffStore()).listCallbacks();
  const sorted = [...rows].sort((a, b) => Number(a.done) - Number(b.done));
  return (
    <>
      <h1 className="text-2xl">Call requests</h1>
      {sorted.length === 0 ? (
        <p className="mt-8">No call requests yet. New ones appear here.</p>
      ) : (
        <ul className="mt-8 divide-y divide-rule border-y border-rule">
          {sorted.map((r) => (
            <li key={r.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
              <div className={r.done ? "text-ink-soft" : ""}>
                <p className="font-semibold">
                  {r.fullName},{" "}
                  <a className="link" href={r.contactMode === "whatsapp" ? `https://wa.me/91${r.phone}` : `tel:+91${r.phone}`}>
                    {r.phone}
                  </a>
                </p>
                <p>
                  {r.contactMode === "whatsapp" ? "WhatsApp" : "Phone call"}, {r.contactTime}. Sent {formatDateTime(r.createdAt)}
                </p>
                {r.question && <p className="mt-1 max-w-prose whitespace-pre-line">{r.question}</p>}
              </div>
              <form action={setCallbackDone}>
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="done" value={String(!r.done)} />
                <button className={r.done ? "btn-quiet" : "btn"}>{r.done ? "Mark as not done" : "Mark as done"}</button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
