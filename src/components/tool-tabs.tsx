"use client";

import Link from "next/link";
import { useState } from "react";
import { tools } from "@/data/nav";
import { Icon } from "./icon";

const groups = [
  { id: "before", label: "Before admission" },
  { id: "after", label: "During and after" },
] as const;

export function ToolTabs() {
  const [active, setActive] = useState<(typeof groups)[number]["id"]>("before");
  return (
    <div>
      <div className="mb-5 flex gap-2">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={g.id === active}
            onClick={() => setActive(g.id)}
            className="min-h-11 rounded-full border border-stamp px-5 text-sm font-medium text-stamp hover:bg-white aria-pressed:bg-stamp aria-pressed:text-white"
          >
            {g.label}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {tools
          .filter((t) => t.group === active)
          .map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="card flex h-full flex-col p-4 hover:border-stamp">
                <span className="grid size-10 place-items-center rounded-md bg-board">
                  <Icon name={t.icon} className="size-5" />
                </span>
                <span className="mt-3 text-sm font-semibold">{t.name}</span>
                <span className="mt-1 text-xs text-ink-soft">{t.text}</span>
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
