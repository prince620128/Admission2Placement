import { feeNotes, feeSums, plans } from "@/data/trainings";
import { Icon } from "./icon";
import { Ticks } from "./page";

/** Four plans in one row on a computer. The payment box and the button line up across the row. */
export function FeePlans() {
  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 min-[72rem]:grid-cols-4">
        {plans.map((p) => (
          <li key={p.name} className={`flex flex-col rounded-xl bg-white p-5 xl:p-6 ${p.pick ? "shadow-lift ring-2 ring-done" : "border border-rule"}`}>
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <h3 className="text-lg">{p.name}</h3>
              {p.pick && (
                <span className="flex items-center gap-1 rounded-full bg-done bg-linear-to-r from-stamp to-done px-2.5 py-1 text-xs font-semibold text-white">
                  <Icon name="spark" className="size-3.5" />
                  Our pick
                </span>
              )}
            </div>
            <p className="text-sm text-ink-soft">{p.mode}</p>
            <p className="wide mt-4 text-3xl leading-tight font-bold whitespace-nowrap">{p.fee}</p>
            <p className="text-xs text-ink-soft">Training fee incl. GST</p>
            <p className="mt-4 font-semibold">{p.line}</p>
            <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
            <p className={`mt-3 mb-4 flex gap-2 text-sm font-medium ${p.open ? "text-stamp" : "text-done"}`}>
              <Icon name="question" className="mt-0.5 size-4.5" />
              {p.who}
            </p>
            <div className="mb-5 text-sm">
              <Ticks items={p.points} />
            </div>
            <div className="mt-auto rounded-lg bg-mist p-4">
              <h4 className="text-xs font-semibold text-ink-soft">When you pay</h4>
              <dl className="mt-2 space-y-2 text-sm">
                {p.pay.map((s) => (
                  <div key={s.when} className="flex justify-between gap-3">
                    <dt>{s.when}</dt>
                    <dd className="shrink-0 text-right">
                      <span className="font-semibold">{s.much}</span>
                      {s.note && <span className="block max-w-24 text-xs text-ink-soft">{s.note}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <a href="#enquire" className={`${p.pick ? "btn" : "btn-quiet"} mt-5 min-h-12 w-full`}>
              Check my eligibility
            </a>
          </li>
        ))}
      </ul>
      <ul className="mt-6 space-y-2 text-sm text-ink-soft">
        {feeNotes.map((n) => (
          <li key={n} className="flex gap-2">
            <Icon name="question" className="mt-0.5 size-4.5" />
            {n}
          </li>
        ))}
      </ul>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {feeSums.map((s) => (
          <li key={s.name} className="rounded-lg border border-rule bg-mist p-5">
            <h3 className="text-lg">{s.name}</h3>
            <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ink-soft">These two are sums on example packages. They do not promise a salary.</p>
    </>
  );
}
