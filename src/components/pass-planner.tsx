"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";
import { whatsappLink } from "@/config/site";
import { logoFor } from "@/data/catalog/logos";
import { rupees } from "@/data/catalog/fees";
import { headline, isFilled, isPass, nextBosseDate, planFor, planText, type BoardPlan, type ClassId, type Row } from "@/lib/pass-plan";
import { PrintButton } from "./compare";
import { Icon } from "./icon";
import { ShareButton } from "./share-button";

const sets: Record<ClassId, { name: string; subjects: string[] }[]> = {
  "10": [{ name: "Usual subjects", subjects: ["English", "Hindi", "Mathematics", "Science", "Social Science"] }],
  "12": [
    { name: "Science", subjects: ["English", "Physics", "Chemistry", "Mathematics", "Biology"] },
    { name: "Commerce", subjects: ["English", "Accountancy", "Business Studies", "Economics", "Mathematics"] },
    { name: "Arts", subjects: ["English", "Hindi", "History", "Political Science", "Geography"] },
  ],
};
const others: Record<ClassId, string[]> = {
  "10": ["Sanskrit", "Urdu", "Home Science", "Painting", "Business Studies", "Economics", "Computer"],
  "12": ["Sociology", "Psychology", "Home Science", "Computer Science", "Physical Education", "Sanskrit", "Urdu", "Painting"],
};
const MOST = 7;

const fill = (subjects: string[], old: Row[] = []): Row[] => subjects.map((subject, i) => ({ subject, marks: old[i]?.marks ?? "" }));

const never = () => () => {};
/** The day in the visitor's own time zone. Unknown while the page is being built. */
const useToday = () => useSyncExternalStore(never, () => new Date().toDateString(), () => null);

export function PassPlannerFromUrl() {
  const from = useSearchParams().get("class") === "10" ? "10" : "12";
  return <PassPlanner key={from} start={from} />;
}

export function PassPlanner({ start = "12" }: { start?: ClassId }) {
  const id = useId();
  const today = useToday();
  const [course, setCourse] = useState<ClassId>(start);
  const [stream, setStream] = useState(sets[start][0].name);
  const [rows, setRows] = useState<Row[]>(fill(sets[start][0].subjects));
  const [chosenYear, setYear] = useState<number>();
  const [age, setAge] = useState("");

  const now = today ? new Date(today) : null;
  const thisYear = now?.getFullYear() ?? 2026;
  const year = chosenYear ?? thisYear;
  const input = { course, year, age: Number(age) || undefined, rows };
  const plans = planFor(input, thisYear);
  const ready = rows.some(isFilled);
  const passed = rows.filter((r) => isFilled(r) && isPass(r)).length;
  const allPassed = passed >= 5 && rows.filter(isFilled).every(isPass);
  const change = (i: number, part: Partial<Row>) => setRows(rows.map((r, n) => (n === i ? { ...r, ...part } : r)));
  const chip = "min-h-11 rounded-md border border-rule px-4 text-sm font-semibold hover:border-stamp aria-pressed:border-stamp aria-pressed:bg-stamp aria-pressed:text-white";

  function pick(next: ClassId, set = sets[next][0]) {
    setRows(fill(set.subjects, next === course ? rows : []));
    setCourse(next);
    setStream(set.name);
  }

  return (
    <div className="wrap grid items-start gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
      <section aria-labelledby={`${id}-marks`} className="card p-4 sm:p-6 md:p-7">
        <h2 id={`${id}-marks`} className="text-xl">
          Your marksheet
        </h2>
        <div role="group" aria-label="Which class" className="mt-4 grid grid-cols-2 gap-2">
          {(["10", "12"] as const).map((c) => (
            <button key={c} type="button" aria-pressed={course === c} onClick={() => course !== c && pick(c)} className={chip}>
              Class {c}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-medium">
          <label>
            Year on it
            <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="field mt-1">
              {Array.from({ length: 16 }, (_, i) => thisYear - i).map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
          <label>
            Your age now
            <input type="number" inputMode="numeric" min={8} max={99} value={age} onChange={(e) => setAge(e.target.value.slice(0, 2))} placeholder="Optional" className="field mt-1" />
          </label>
        </div>
        {sets[course].length > 1 && (
          <div role="group" aria-label="Stream" className="mt-4 flex flex-wrap gap-2">
            {sets[course].map((s) => (
              <button key={s.name} type="button" aria-pressed={stream === s.name} onClick={() => pick(course, s)} className="min-h-10 rounded-full border border-panel px-4 text-sm font-medium hover:border-stamp aria-pressed:border-stamp aria-pressed:bg-platform aria-pressed:text-stamp">
                {s.name}
              </button>
            ))}
          </div>
        )}
        <datalist id={`${id}-subjects`}>
          {[...new Set([...sets[course].flatMap((s) => s.subjects), ...others[course]])].map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
        <div aria-hidden="true" className="mt-5 grid grid-cols-[1fr_4.5rem_2.75rem] gap-2 text-xs text-ink-soft sm:grid-cols-[1fr_5.5rem_6.5rem]">
          <span>Subject</span>
          <span>Out of 100</span>
        </div>
        <ul>
          {rows.map((r, i) => {
            const done = isFilled(r);
            return (
              <li key={i} className="grid grid-cols-[1fr_4.5rem_2.75rem] items-center gap-2 border-t border-rule py-2 sm:grid-cols-[1fr_5.5rem_6.5rem]">
                <input aria-label={`Subject ${i + 1}`} list={`${id}-subjects`} value={r.subject} maxLength={40} onChange={(e) => change(i, { subject: e.target.value })} className="field min-w-0 border-transparent px-2 font-medium hover:border-field focus:border-stamp" />
                <input
                  aria-label={`Marks in ${r.subject || `subject ${i + 1}`}, out of 100`}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={100}
                  value={r.marks}
                  onChange={(e) => change(i, { marks: e.target.value === "" ? "" : String(Math.min(100, Math.max(0, Number(e.target.value)))) })}
                  className="field px-2 text-center font-semibold tabular-nums"
                />
                <span className={`flex min-h-8 items-center justify-center rounded-full text-xs font-semibold ${!done ? "text-ink-soft" : isPass(r) ? "bg-done text-white" : "bg-board"}`}>
                  {done && (
                    <>
                      <Icon name={isPass(r) ? "check" : "close"} className="size-4 sm:hidden" />
                      <span className="max-sm:sr-only">{isPass(r) ? "Passed" : "Not passed"}</span>
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
        {rows.length < MOST && (
          <button type="button" onClick={() => setRows([...rows, { subject: "", marks: "" }])} className="no-print mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-stamp hover:underline">
            <Icon name="plus" className="size-4" />
            Add a subject
          </button>
        )}
        <p className="mt-3 text-xs text-ink-soft">33 or more counts as a pass here. Your marks stay on this device unless you send them.</p>
      </section>

      <section aria-label="Your plan" className="min-w-0">
        <div aria-live="polite" className="rounded-xl bg-ink p-5 text-white md:p-7">
          <h2 className="text-2xl">{!ready ? "Your plan appears here" : allPassed ? "All of these are pass marks" : headline(plans)}</h2>
          <p className="mt-2 text-sm text-white/85">
            {!ready
              ? "Type your marks. The plan changes with each one."
              : allPassed
                ? "If your marksheet still says fail, look at the practical marks and the total, or ask your board to recheck. You can also send it to us."
                : `You passed ${passed} of ${rows.filter(isFilled).length} so far. A pass certificate needs 5.`}
          </p>
        </div>
        {!allPassed && (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {plans.map((p) => (
              <BoardCard key={p.id} plan={p} ready={ready} />
            ))}
          </ul>
        )}
        {ready && now && !allPassed && <Dates now={now} />}
        {ready && (
          <div className="no-print mt-5 grid grid-cols-2 gap-3 max-sm:*:px-3 sm:flex sm:flex-wrap">
            <a href={whatsappLink(`Hello, please check my plan.\n\n${planText(input, plans)}`)} target="_blank" rel="noopener noreferrer" className="btn">
              <Icon name="chat" className="size-4.5" />
              Send us this plan
            </a>
            <ShareButton title="My pass plan" text={planText(input, plans)} path="/pass-planner">
              Show my family
            </ShareButton>
            <PrintButton>Print</PrintButton>
            <Link href={`/apply?from=${course}-not`} className="btn-quiet">
              Apply for Class {course}
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

function BoardCard({ plan: p, ready }: { plan: BoardPlan; ready: boolean }) {
  return (
    <li className="card flex flex-col p-5">
      <h3 className="flex items-center gap-3 text-lg">
        <img src={logoFor(p.id)} alt="" width={44} height={44} className="size-11 object-contain" />
        {p.name}
      </h3>
      {!ready ? (
        <p className="mt-3 text-sm text-ink-soft">Carries over up to {p.id === "nios" ? "2 subjects from the last 5 years" : "4 subjects from the last 10 years"}.</p>
      ) : p.blocked ? (
        <p className="mt-3 text-sm font-medium">{p.blocked}</p>
      ) : (
        <>
          <p className="mt-4 text-3xl font-bold tabular-nums">
            {p.exams} <span className="text-base font-semibold">{p.exams === 1 ? "exam left" : "exams left"}</span>
          </p>
          <span aria-hidden="true" className="mt-2 grid grid-cols-5 gap-1.5">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={`h-2.5 rounded-full transition-colors ${i < p.keep.length ? "bg-done" : "bg-board"}`} />
            ))}
          </span>
          <p className="mt-3 text-sm">
            {p.keep.length ? (
              <>
                You can keep <b className="font-semibold">{p.keep.join(", ")}</b>.
              </>
            ) : (
              "No subject carries over."
            )}
          </p>
          <dl className="mt-4 space-y-1.5 border-t border-rule pt-4 text-sm">
            {p.cost.map((c) => (
              <div key={c.label} className="flex justify-between gap-3">
                <dt className="text-ink-soft">{c.label}</dt>
                <dd className="text-right font-medium">{c.amount}</dd>
              </div>
            ))}
            {p.total && (
              <div className="flex justify-between gap-3 border-t border-rule pt-1.5 font-semibold">
                <dt>Board total, about</dt>
                <dd>{rupees(p.total)}</dd>
              </div>
            )}
          </dl>
          {p.notes.map((n) => (
            <p key={n} className="mt-3 text-xs text-ink-soft">
              {n}
            </p>
          ))}
        </>
      )}
    </li>
  );
}

function Dates({ now }: { now: Date }) {
  const next = nextBosseDate(now);
  return (
    <p className="mt-4 flex gap-3 rounded-md bg-board-soft px-4 py-3 text-sm">
      <Icon name="clock" className="mt-0.5 size-5" />
      <span>
        BOSSE registration closes on <b className="font-semibold">{next.date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</b>
        {next.days === 0 ? ", today" : `, in ${next.days} ${next.days === 1 ? "day" : "days"}`}. NIOS dates change each session, so see its notice page. Ask the college you want next, in writing, if it accepts the board.
      </span>
    </p>
  );
}
