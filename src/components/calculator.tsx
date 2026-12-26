"use client";

import { useState } from "react";
import { rupees } from "@/data/catalog/fees";
import { emi, payback } from "@/lib/money";

export function Calculator() {
  const [fee, setFee] = useState(100000);
  const [down, setDown] = useState(10000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(24);
  const [extra, setExtra] = useState(5000);

  const loan = Math.max(0, fee - down);
  const monthly = emi(loan, rate, months);
  const interest = monthly * months - loan;
  const cost = fee + interest;
  const back = payback(cost, extra);
  const years = back && back >= 12 ? `${Math.floor(back / 12)} ${back >= 24 ? "years" : "year"}${back % 12 ? ` ${back % 12} months` : ""}` : `${back} months`;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="card p-5 md:p-7">
        <h2 className="text-2xl">EMI</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Num label="Full course fee (₹)" value={fee} set={setFee} max={5000000} />
          <Num label="Paid at the start (₹)" value={down} set={setDown} max={5000000} />
          <Num label="Interest a year (%)" value={rate} set={setRate} max={40} step={0.1} />
          <Num label="Months" value={months} set={setMonths} max={120} />
        </div>
        <output className="mt-6 block rounded-md bg-ink p-5 text-white">
          <span className="block text-sm text-white/80">You pay each month</span>
          <span className="block text-3xl font-bold text-board tabular-nums">{rupees(Math.round(monthly))}</span>
          <span className="mt-2 block text-sm">
            {rupees(Math.round(interest))} goes to interest. The course costs you {rupees(Math.round(cost))} in all.
          </span>
        </output>
        <p className="mt-3 text-xs text-ink-soft">For planning only. The lender&apos;s own figure can include processing charges.</p>
      </section>
      <section className="card p-5 md:p-7">
        <h2 className="text-2xl">When does the fee pay back?</h2>
        <div className="mt-5">
          <Num label="Extra salary you expect each month (₹)" value={extra} set={setExtra} max={1000000} />
        </div>
        <output className="mt-6 block rounded-md bg-board p-5">
          <span className="block text-sm">The course pays for itself in</span>
          <span className="block text-3xl font-bold tabular-nums">{back === null ? "Never, at this salary" : years}</span>
          <span className="mt-2 block text-sm">Uses the full cost from the EMI box, with interest.</span>
        </output>
        <p className="mt-3 text-xs text-ink-soft">
          Use a salary rise you have seen in your own company or in real job posts. Nobody can promise one, and neither do we.
        </p>
      </section>
    </div>
  );
}

function Num({ label, value, set, max, step = 1 }: { label: string; value: number; set: (n: number) => void; max: number; step?: number }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step={step}
        value={value || ""}
        onChange={(e) => set(Math.min(max, Math.max(0, Number(e.target.value) || 0)))}
        className="field mt-1 tabular-nums"
      />
    </label>
  );
}
