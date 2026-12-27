"use client";

import { useState } from "react";
import { whatsappLink } from "@/config/site";
import { tracks, trainings, type TrackId } from "@/data/trainings";
import { Icon } from "./icon";

/** Trainings by track. Every card stays in the page for search engines; the filter only hides. */
export function TrainingExplorer() {
  const [active, setActive] = useState<TrackId | "all">("all");
  const tabs = [{ id: "all" as const, name: "All", icon: "checklist" as const }, ...tracks];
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
          return (
            <li key={t.name} hidden={active !== "all" && active !== t.track} className="card flex flex-col overflow-hidden [&[hidden]]:hidden">
              <div className="relative flex min-h-32 flex-col justify-between gap-5 overflow-hidden bg-linear-to-br from-stamp to-done p-5 text-white">
                <Icon name={track.icon} className="absolute -right-5 -bottom-6 size-32 opacity-20" />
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
                <p className="mt-3 mb-5 text-sm">
                  <span className="font-semibold">Jobs:</span> {t.roles}
                </p>
                <a href={whatsappLink(`Hello, I want to know about the ${t.name} training: length, fee and next batch.`)} className="btn-quiet mt-auto w-full" aria-label={`Ask for the fee and dates of ${t.name}`}>
                  Ask fee and dates
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
