"use client";

import Link from "next/link";
import { useState } from "react";
import { mode, payNote, tracks, trainings, type TrackId } from "@/data/trainings";
import { Icon } from "./icon";

const MOST = 3;

/** Trainings by track, with up to three side by side. Every card stays in the page for search engines; the filter only hides. */
export function TrainingExplorer() {
  const [active, setActive] = useState<TrackId | "all">("all");
  const [picked, setPicked] = useState<string[]>([]);
  const tabs = [{ id: "all" as const, name: "All trainings", icon: "checklist" as const }, ...tracks];
  const toggle = (slug: string) => setPicked((now) => (now.includes(slug) ? now.filter((x) => x !== slug) : [...now, slug].slice(0, MOST)));
  const chosen = trainings.filter((t) => picked.includes(t.slug));
  return (
    <>
      <ul className="strip -mx-5 mb-7 gap-2 scroll-px-5 px-5 pb-1 sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:mx-0 lg:flex-wrap lg:px-0">
        {tabs.map((t) => (
          <li key={t.id} className="shrink-0">
            <button type="button" aria-pressed={t.id === active} onClick={() => setActive(t.id)} className="flex min-h-11 items-center gap-2 rounded-full border border-rule bg-white px-4 text-sm font-semibold whitespace-nowrap hover:border-stamp aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
              <Icon name={t.icon} className="size-4.5" />
              {t.name}
              <span className="font-normal opacity-80">{t.id === "all" ? trainings.length : trainings.filter((x) => x.track === t.id).length}</span>
            </button>
          </li>
        ))}
      </ul>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {trainings.map((t) => {
          const track = tracks.find((x) => x.id === t.track)!;
          const on = picked.includes(t.slug);
          return (
            <li key={t.slug} hidden={active !== "all" && active !== t.track} className="card card-link flex flex-col overflow-hidden [&[hidden]]:hidden">
              <div className="relative flex min-h-40 flex-col justify-between gap-5 overflow-hidden bg-linear-to-br from-stamp to-done p-5 text-white">
                <Icon name={track.icon} className="absolute -right-6 -bottom-4 size-36 opacity-20" />
                <span className="flex items-center gap-1.5 self-start rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
                  <Icon name={track.icon} className="size-4 text-stamp" />
                  {track.name}
                </span>
                <ul className="relative flex flex-wrap gap-1.5">
                  {t.skills.map((s) => (
                    <li key={s} className="rounded-full bg-ink/70 px-2.5 py-0.5 text-xs font-medium">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex grow flex-col p-5">
                <h3 className="text-lg leading-snug">{t.name}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{t.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm font-medium *:flex *:items-center *:gap-1.5 *:rounded-full *:bg-mist *:px-3 *:py-1">
                  <li>
                    <Icon name="clock" className="size-4 text-stamp" />
                    {t.months} months
                  </li>
                  <li>
                    <Icon name="laptop" className="size-4 text-stamp" />
                    {mode}
                  </li>
                  <li>
                    <Icon name="chart" className="size-4 text-stamp" />₹{t.pay} LPA
                  </li>
                </ul>
                <p className="mt-3 mb-5 text-sm">
                  <span className="font-semibold">Roles:</span> <span className="text-ink-soft">{t.roles}</span>
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2 text-sm font-semibold">
                  <Link href={`/placement/${t.slug}?print`} className="btn-quiet px-3" aria-label={`Brochure of ${t.name}`}>
                    <Icon name="download" className="size-4.5 max-xs:hidden" />
                    Brochure
                  </Link>
                  <button type="button" aria-pressed={on} disabled={!on && picked.length === MOST} onClick={() => toggle(t.slug)} aria-label={`Compare ${t.name}`} className="flex min-h-11 items-center gap-1.5 text-ink-soft hover:text-stamp disabled:opacity-60 aria-pressed:text-stamp">
                    <Icon name={on ? "check" : "compare"} className={`size-4.5 ${on ? "" : "max-xs:hidden"}`} />
                    {on ? "Added" : "Compare"}
                  </button>
                  <Link href={`/placement/${t.slug}`} className="flex min-h-11 items-center gap-1 text-stamp hover:underline" aria-label={`Details of ${t.name}`}>
                    Details
                    <Icon name="right" className="size-4" />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm text-ink-soft">{payNote}</p>

      <div aria-live="polite">
        {chosen.length > 0 && (
          <section id="compare-trainings" className="card mt-7 p-5 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl">Compare trainings</h3>
              <button type="button" onClick={() => setPicked([])} className="btn-quiet">
                Clear
              </button>
            </div>
            {chosen.length === 1 && <p className="mt-2 text-sm text-ink-soft">Add one or two more to see them side by side.</p>}
            <div className="relative mt-4 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead>
                  <tr>
                    <td className="w-24" />
                    {chosen.map((t) => (
                      <th key={t.slug} scope="col" className="px-3 py-3 text-base font-semibold">
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ["Length", (t) => `${t.months} months`],
                      ["You learn", (t) => t.skills.join(", ")],
                      ["Roles", (t) => t.roles],
                      ["Pay", (t) => `₹${t.pay} LPA`],
                    ] as [string, (t: (typeof trainings)[number]) => string][]
                  ).map(([label, value]) => (
                    <tr key={label} className="border-t border-rule align-top">
                      <th scope="row" className="py-3 pr-3 font-medium text-ink-soft">
                        {label}
                      </th>
                      {chosen.map((t) => (
                        <td key={t.slug} className="px-3 py-3">
                          {value(t)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
