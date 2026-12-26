"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon, type IconId } from "./icon";

export type CourseCard = { slug: string; name: string; fullName: string; icon: IconId; duration: string; count: number; code?: string };
export type ExplorerCategory = { id: string; name: string; tagLine: string; courses: CourseCard[] };

export function CourseCards({ courses }: { courses: CourseCard[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
      {courses.map((c) => (
        <li key={c.slug} className="card relative flex flex-col overflow-hidden hover:border-stamp">
          <div className="flex flex-1 flex-col items-center px-3 pt-5 pb-4 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-platform text-stamp">
              <Icon name={c.icon} className="size-7" />
            </span>
            <h3 className="mt-3 text-base">
              <Link href={`/courses/${c.slug}`} className="after:absolute after:inset-0 hover:text-stamp">
                {c.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-xs text-ink-soft">{c.fullName}</p>
            <p className="mt-auto flex items-center gap-1 pt-3 text-xs text-ink-soft">
              <Icon name="clock" className="size-3.5" />
              {c.duration}
            </p>
          </div>
          {c.code ? (
            <Link href={`/universities?course=${c.code}`} className="relative z-1 flex min-h-11 items-center justify-center bg-stamp px-2 text-center text-xs font-semibold text-white hover:bg-stamp-dark">
              See {c.count} universities
            </Link>
          ) : (
            <span aria-hidden="true" className="flex min-h-11 items-center justify-center bg-platform px-2 text-center text-xs font-semibold text-stamp">
              See the route
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function CourseExplorer({ categories, start }: { categories: ExplorerCategory[]; start: string }) {
  const [active, setActive] = useState(start);
  const shown = categories.find((c) => c.id === active)!;
  return (
    <div className="grid gap-5 lg:grid-cols-[15rem_1fr] lg:gap-8">
      <ul className="strip -mx-5 scroll-px-5 px-5 pb-1 max-lg:gap-2 sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:mx-0 lg:flex-col lg:gap-2 lg:px-0">
        {categories.map((c) => (
          <li key={c.id} className="shrink-0">
            <button
              type="button"
              aria-pressed={c.id === active}
              onClick={() => setActive(c.id)}
              className="w-full rounded-md border border-rule px-4 py-2.5 text-left hover:border-stamp aria-pressed:border-stamp aria-pressed:bg-stamp aria-pressed:text-white"
            >
              <span className="block text-sm font-semibold">{c.name}</span>
              <span className="block text-xs opacity-80">{c.tagLine}</span>
            </button>
          </li>
        ))}
      </ul>
      <CourseCards courses={shown.courses} />
    </div>
  );
}
