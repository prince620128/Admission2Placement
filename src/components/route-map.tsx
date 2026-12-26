"use client";

import Link from "next/link";
import { useState } from "react";
import { courseHref } from "@/data/catalog/course-href";
import { edges, lines, mapState, startPoints, stations, type StartId, type StationId } from "@/data/routes";

export function RouteMap() {
  const [selected, setSelected] = useState<StartId>("12-pass");
  // Lines draw themselves only after the student picks something, never on page load.
  const [picked, setPicked] = useState(false);
  const start = startPoints.find((s) => s.id === selected)!;

  return (
    <div>
      <fieldset>
        <legend className="mb-3 text-lg font-semibold">Which of these is you?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {startPoints.map((s) => (
            <label
              key={s.id}
              className="flex min-h-16 flex-col justify-center rounded-sm border-2 border-rule bg-white px-3 py-2 leading-tight hover:border-ink has-checked:border-ink has-checked:bg-board has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-stamp"
            >
              <input
                type="radio"
                name="start"
                value={s.id}
                checked={s.id === selected}
                onChange={() => {
                  setSelected(s.id);
                  setPicked(true);
                }}
                className="sr-only"
              />
              <span lang="hi" className="text-sm font-medium">
                {s.hi}
              </span>
              <span className="font-bold">{s.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <MapDrawing selected={selected} animate={picked} />

      <div aria-live="polite" className="mt-6 lg:mt-2">
        <h2 className="text-xl">
          {start.open.length === 1 ? "1 route is open to you now" : `${start.open.length} routes are open to you now`}
        </h2>
        <ul className="mt-4 grid gap-x-10 gap-y-1 md:grid-cols-2">
          {start.open.map((route) => {
            const station = stations[route.to];
            return (
              <li key={route.to} className="relative pb-5 pl-9">
                <span
                  aria-hidden="true"
                  className="absolute top-3 bottom-0 left-2 w-2 rounded-b-full"
                  style={{ background: lines[route.line].color }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-0.5 size-5 rounded-full border-4 bg-white"
                  style={{ borderColor: lines[route.line].color }}
                />
                <Link href={courseHref(route.to)} className="link text-lg font-bold">
                  {station.name}
                </Link>
                <p className="max-w-prose text-ink-soft">{route.condition}</p>
              </li>
            );
          })}
        </ul>
        {start.note && <p className="mt-2 max-w-prose">{start.note}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={`/apply?from=${start.id}${start.open.length === 1 ? `&course=${start.open[0].to}` : ""}`}
            className="btn"
          >
            Start application
          </Link>
          <Link href="/contact" className="btn-quiet">
            Request a call
          </Link>
        </div>
      </div>
    </div>
  );
}

function MapDrawing({ selected, animate }: { selected: StartId; animate: boolean }) {
  const start = startPoints.find((s) => s.id === selected)!;
  const state = mapState(start);
  const reachable = new Set<StationId>(start.at);
  for (const [edge, s] of state) if (s !== "closed") reachable.add(edge.to);

  // Closed lines first, open lines last, so open lines sit on top.
  const order = { closed: 0, later: 1, open: 2 };
  const drawn = [...edges].sort((a, b) => order[state.get(a)!] - order[state.get(b)!]);

  return (
    <svg viewBox="0 0 980 350" className="mt-4 hidden w-full lg:block" aria-hidden="true">
      {drawn.map((edge) => {
        const s = state.get(edge)!;
        return (
          <path
            key={`${edge.from}-${edge.to}-${s === "open" ? selected : ""}`}
            d={edge.path}
            pathLength={1}
            className="map-line"
            data-state={s}
            data-animate={animate || undefined}
            style={{ "--line": lines[edge.line].color } as React.CSSProperties}
          />
        );
      })}
      {(Object.entries(stations) as [StationId, (typeof stations)[StationId]][]).map(([id, st]) => {
        const here = start.at.includes(id);
        const on = reachable.has(id);
        const width = Math.max(st.name.length * 9.5 + 26, 88);
        return (
          <g key={id} opacity={on ? 1 : 0.55}>
            <circle cx={st.x} cy={st.y} r={here ? 13 : 10} fill="#fff" stroke="#14163a" strokeWidth={here ? 6 : 4} />
            {here && (
              <rect
                x={st.x - width / 2}
                y={st.y - 74}
                width={width}
                height={50}
                rx={4}
                fill="#ffd21f"
                stroke="#14163a"
                strokeWidth={2}
              />
            )}
            <text x={st.x} y={st.y - 54} textAnchor="middle" fontSize="14" fontWeight="500" fill="#14163a" lang="hi">
              {st.hi}
            </text>
            <text
              x={st.x}
              y={st.y - 34}
              textAnchor="middle"
              fontSize="18"
              fontWeight="700"
              fill="#14163a"
              stroke={here ? "none" : "#fff"}
              strokeWidth={here ? 0 : 5}
              paintOrder="stroke"
            >
              {st.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
