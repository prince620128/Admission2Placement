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
            className="min-h-11 rounded-md border border-rule bg-white px-5 text-sm font-semibold hover:border-stamp aria-pressed:border-stamp aria-pressed:bg-stamp aria-pressed:text-white"
          >
            {g.label}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {tools
          .filter((t) => t.group === active && !t.ownSection)
          .map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="card card-link flex h-full flex-col p-4 md:p-5">
                <span className="tile bg-board-soft text-ink">
                  <Icon name={t.icon} className="size-5.5" />
                </span>
                <span className="mt-4 font-semibold">{t.name}</span>
                <span className="mt-1 text-xs text-ink-soft md:text-sm">{t.text}</span>
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
