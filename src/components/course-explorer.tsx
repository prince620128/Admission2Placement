"use client";

import type { CategoryId } from "@/data/catalog/courses";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "./icon";
import { Photo, type PhotoId } from "./photo";

export type CourseCard = { slug: string; name: string; fullName: string; photo: PhotoId; duration: string; count: number; code?: string };
export type ExplorerCategory = { id: CategoryId; name: string; tagLine: string; courses: CourseCard[] };

const card = "relative flex flex-col items-center rounded-lg border text-center";
const picture = "aspect-3/2 w-full rounded-t-[calc(var(--radius-lg)-1px)] bg-platform";
const pictureSizes = "(min-width: 48rem) 19rem, 46vw";
const strip = "relative z-1 flex min-h-11 w-full items-center justify-center gap-1 rounded-b-[calc(var(--radius-lg)-1px)] px-2 text-xs font-semibold text-white md:text-sm";

/** Centred cards: a photo of the subject, how long it takes, and how many universities offer it along the bottom. */
export function CourseCards({ courses, children }: { courses: CourseCard[]; children?: ReactNode }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 ${children ? "" : "xl:grid-cols-4"}`}>
      {courses.map((c) => (
        <li key={c.slug} className={`${card} card-link border-rule bg-white shadow-card`}>
          <Photo id={c.photo} alt="" sizes={pictureSizes} className={picture} />
          <h3 className="mt-4 px-3 text-lg leading-snug">
            <Link href={`/courses/${c.slug}`} className="after:absolute after:inset-0 after:rounded-lg hover:text-stamp">
              {c.name}
            </Link>
          </h3>
          <p className="mt-0.5 mb-3 px-3 text-xs text-balance text-ink-soft md:text-sm">{c.fullName}</p>
          <span className="chip mx-2 mt-auto mb-4 bg-board text-ink">{c.duration}</span>
          {c.code ? (
            <Link href={`/universities?course=${c.code}`} className={`${strip} bg-stamp hover:bg-stamp-dark`}>
              {c.count} universities
              <Icon name="right" className="size-4" />
            </Link>
          ) : (
            <span aria-hidden="true" className={`${strip} bg-stamp`}>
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
    <div className="grid gap-5 *:min-w-0 lg:grid-cols-[17rem_1fr] lg:gap-10">
      <ul className="strip -mx-5 scroll-px-5 px-5 pb-1 max-lg:gap-2 sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:mx-0 lg:flex-col lg:gap-1 lg:self-start lg:rounded-lg lg:border lg:border-rule lg:p-3 lg:shadow-card">
        {categories.map((c) => (
          <li key={c.id} className="shrink-0">
            <button
              type="button"
              aria-pressed={c.id === active}
              onClick={() => setActive(c.id)}
              className="group w-full rounded-md border border-rule bg-white px-4 py-3 text-left hover:border-stamp aria-pressed:border-stamp aria-pressed:bg-stamp aria-pressed:text-white lg:border-transparent"
            >
              <span className="block font-medium whitespace-nowrap lg:text-lg">{c.name}</span>
              <span className="chip mt-1 whitespace-nowrap group-aria-pressed:bg-white">{c.tagLine}</span>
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
  const [href, text, link] = degrees ? ["/suggest", "Answer five questions and get a list that fits.", "Help me choose"] : ["/route-map", "See what is open to you after your last exam.", "See my route"];
  return (
    <li className={`${card} card-link border-board bg-board-soft max-md:odd:col-span-2`}>
      <Photo id="counselling" alt="" sizes={pictureSizes} className={picture} />
      <h3 className="mt-4 px-3 text-lg leading-snug">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-lg">
          Not sure which?
        </Link>
      </h3>
      <p className="mt-0.5 mb-5 px-3 text-xs text-balance text-ink-soft md:text-sm">{text}</p>
      <span aria-hidden="true" className={`${strip} mt-auto bg-done`}>
        {link}
        <Icon name="right" className="size-4" />
      </span>
    </li>
  );
}
