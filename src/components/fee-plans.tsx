import { plans } from "@/data/trainings";
import { Ticks } from "./page";

export function FeePlans() {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {plans.map((p) => (
        <li key={p.name} className="card flex flex-col p-6 md:p-8">
          <h3 className="text-xl">{p.name}</h3>
          <p className="mt-0.5 text-ink-soft">{p.mode}</p>
          <p className="wide mt-5 text-4xl leading-tight font-bold md:text-5xl">{p.fee}</p>
          <p className="mt-1 text-sm text-ink-soft">Full training fee</p>
          <p className="mt-5 text-lg font-semibold">{p.line}</p>
          <p className="mt-1 mb-5 font-medium text-done">{p.who}</p>
          <Ticks items={p.points} />
          <div className="mt-7 mb-6 rounded-lg bg-mist p-5">
            <h4 className="text-sm font-semibold text-ink-soft">When you pay</h4>
            <dl className="mt-3 space-y-2.5">
              {p.pay.map(([when, much]) => (
                <div key={when} className="flex justify-between gap-6">
                  <dt>{when}</dt>
                  <dd className="text-right font-semibold">{much}</dd>
                </div>
              ))}
            </dl>
          </div>
          <a href="#enquire" className="btn-quiet mt-auto min-h-12 w-full">
            Check if I can join
          </a>
        </li>
      ))}
    </ul>
  );
}
