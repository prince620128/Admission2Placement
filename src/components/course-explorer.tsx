"use client";

import type { CategoryId } from "@/data/catalog/courses";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon, type IconId } from "./icon";

export type CourseCard = { slug: string; name: string; fullName: string; icon: IconId; duration: string; count: number; code?: string };
export type ExplorerCategory = { id: CategoryId; name: string; tagLine: string; courses: CourseCard[] };

export function CourseCards({ courses, children }: { courses: CourseCard[]; children?: ReactNode }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 ${children ? "" : "xl:grid-cols-4"}`}>
      {courses.map((c) => (
        <li key={c.slug} className="card card-link relative flex flex-col p-4 md:p-5">
          <span className="tile">
            <Icon name={c.icon} className="size-6" />
          </span>
          <h3 className="mt-4 text-lg leading-snug">
            <Link href={`/courses/${c.slug}`} className="after:absolute after:inset-0 after:rounded-lg hover:text-stamp">
              {c.name}
            </Link>
          </h3>
          <p className="mt-0.5 mb-3 text-xs text-ink-soft md:text-sm">
            {c.fullName}
            <span className="mt-1.5 flex items-start gap-1 text-xs">
              <Icon name="clock" className="mt-0.5 size-3.5" />
              {c.duration}
            </span>
          </p>
          {c.code ? (
            <Link href={`/universities?course=${c.code}`} className="relative z-1 mt-auto flex min-h-11 items-center justify-between gap-1 border-t border-rule pt-1 text-xs font-semibold text-stamp hover:underline md:text-sm">
              {c.count} universities
              <Icon name="right" className="size-4" />
            </Link>
          ) : (
            <span aria-hidden="true" className="mt-auto flex min-h-11 items-center justify-between gap-1 border-t border-rule pt-1 text-xs font-semibold text-stamp md:text-sm">
              See the route
              <Icon name="right" className="size-4" />
            </span>
          )}
        </li>
      ))}
      {children}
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
              className="w-full rounded-md border border-rule bg-white px-4 py-2.5 text-left hover:border-stamp aria-pressed:border-stamp aria-pressed:bg-stamp aria-pressed:text-white"
            >
              <span className="block text-sm font-semibold">{c.name}</span>
              <span className="block text-xs opacity-80">{c.tagLine}</span>
            </button>
          </li>
        ))}
      </ul>
      <CourseCards courses={shown.courses}>
        <Unsure degrees={shown.courses.some((c) => c.code)} />
      </CourseCards>
    </div>
  );
}

/** Fills the last place in the grid for people who cannot choose from names alone. */
function Unsure({ degrees }: { degrees: boolean }) {
  const [href, text] = degrees ? ["/suggest", "Answer five questions and get a list that fits."] : ["/route-map", "See what is open to you after your last exam."];
  return (
    <li className="relative flex flex-col rounded-lg bg-stamp p-4 text-white hover:bg-stamp-dark max-md:odd:col-span-2 md:p-5">
      <span className="tile bg-white/15 text-white">
        <Icon name={degrees ? "spark" : "route"} className="size-6" />
      </span>
      <h3 className="mt-4 text-lg leading-snug">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-lg">
          Not sure which?
        </Link>
      </h3>
      <p className="mt-0.5 text-xs text-white/90 md:text-sm">{text}</p>
    </li>
  );
}
