import { requireStaff } from "@/lib/auth";
import { getStaffStore } from "@/lib/store";
import { setStoryPublished } from "../../actions";
import { StoryForm } from "./story-form";

export const metadata = { title: "Outcomes" };

export default async function OutcomesPage() {
  await requireStaff();
  const rows = await (await getStaffStore()).listStories();
  return (
    <>
      <h1 className="text-2xl">Outcomes</h1>
      <p className="mt-3 max-w-prose">
        Published outcomes appear on the &quot;Our proof&quot; page. Add one only after the admission is confirmed and the
        student has signed a consent.
      </p>
      <div className="mt-10 grid gap-14 lg:grid-cols-2">
        <section>
          <h2 className="mb-5 text-xl">Add an outcome</h2>
          <StoryForm key={rows.length} />
        </section>
        <section>
          <h2 className="text-xl">Saved outcomes</h2>
          {rows.length === 0 && <p className="mt-3">None yet. New ones start as hidden.</p>}
          <ul className="mt-3 divide-y divide-rule">
            {rows.map((r) => (
              <li key={r.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                <div>
                  <p className="font-semibold">
                    {r.studentName}, {r.year}
                  </p>
                  <p>
                    From {r.fromPoint} to {r.outcome}
                  </p>
                  <p className="text-sm text-ink-soft">Consent: {r.consentRef}</p>
                </div>
                <form action={setStoryPublished}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="published" value={String(!r.published)} />
                  <button className={r.published ? "btn-quiet" : "btn"}>{r.published ? "Hide" : "Publish"}</button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
