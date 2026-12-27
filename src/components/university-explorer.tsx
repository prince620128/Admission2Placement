"use client";

import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { Icon } from "@/components/icon";
import { UniversityCard } from "@/components/university-card";
import { courses } from "@/data/catalog/courses";
import { rupees } from "@/data/catalog/fees";
import { findUniversities, GOVERNMENT, lowestFee, universityStates, universityTypes, type Filters } from "@/data/catalog/universities";

const PER_PAGE = 24;
const degrees = courses.filter((c) => c.degree);
const budgets = [25000, 50000, 100000, 150000, 200000, 300000];
const types = [GOVERNMENT, ...universityTypes];

/**
 * Filtering runs in the browser. The page itself is built ahead, because doing this
 * work on the server for each visit goes over the free Cloudflare limit.
 */
export function UniversityExplorerFromUrl() {
  return <UniversityExplorer search={useSearchParams().toString()} />;
}

export function UniversityExplorer({ search = "" }: { search?: string }) {
  const toggle = useRef<HTMLInputElement>(null);
  const query = new URLSearchParams(search);
  const text = (key: string) => query.get(key)?.slice(0, 80) || undefined;
  const course = degrees.find((c) => c.degree === text("course"));
  const filters: Filters = {
    q: text("q"),
    course: course?.degree,
    mode: ["online", "distance"].find((m) => m === text("mode")),
    state: universityStates.find((s) => s === text("state")),
    type: types.find((t) => t === text("type")),
    max: Math.min(9999999, Math.max(0, Math.round(Number(text("max"))))) || undefined,
    sort: text("sort") === "fee" ? "fee" : undefined,
  };
  const found = findUniversities(filters);
  // A budget can only be checked where we have read the fee. Say how many it leaves out.
  const unread = filters.max ? findUniversities({ ...filters, max: undefined }).filter((u) => lowestFee(u.slug, filters.course) === Infinity).length : 0;
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(text("page")) || 1));
  const shown = found.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const pageHref = (n: number) => {
    const next = new URLSearchParams(Object.entries(filters).filter(([, v]) => v).map(([k, v]): [string, string] => [k, String(v)]));
    if (n > 1) next.set("page", String(n));
    return `/universities?${next}`;
  };
  const withoutBudget = `/universities?${new URLSearchParams(Object.entries({ ...filters, max: undefined }).filter(([, v]) => v) as [string, string][])}`;
  const active = Object.entries(filters).filter(([k, v]) => v && k !== "sort").length;

  return (
    <div className="wrap grid items-start gap-8 lg:grid-cols-[17rem_1fr]">
      <div className="card p-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto lg:p-5">
        <input ref={toggle} type="checkbox" id="filters" className="peer sr-only lg:hidden" />
        <label htmlFor="filters" className="flex min-h-9 items-center justify-between rounded-md font-semibold peer-checked:[&_svg]:rotate-180 peer-focus-visible:outline-3 peer-focus-visible:outline-stamp lg:hidden">
          Filters{active > 0 && ` (${active})`}
          <Icon name="down" />
        </label>
        <div className="hidden items-center justify-between lg:flex">
          <h2 className="text-lg">Filters</h2>
          {active > 0 && (
            <Link href="/universities" className="py-1 text-sm font-medium text-stamp hover:underline">
              Clear filters
            </Link>
          )}
        </div>
        <Form
          key={search}
          action="/universities"
          onSubmit={() => {
            if (toggle.current) toggle.current.checked = false;
          }}
          className="mt-4 hidden space-y-4 peer-checked:block lg:mt-3 lg:block lg:space-y-3 lg:[&_.field]:min-h-10.5 lg:[&_.field]:py-1.5 [&_label]:text-sm [&_label]:font-medium"
        >
          <label className="block">
            University name
            <input name="q" type="search" defaultValue={filters.q} maxLength={80} className="field mt-1" />
          </label>
          <Select name="course" label="Course" value={filters.course} options={degrees.map((c) => [c.degree!, c.name])} />
          <Select name="mode" label="Mode" value={filters.mode} options={[["online", "Online"], ["distance", "Distance"]]} />
          <Select name="state" label="State" value={filters.state} options={universityStates.map((s) => [s, s])} />
          <Select name="type" label="Type" value={filters.type} options={types.map((t) => [t, t === GOVERNMENT ? "Government (central, state or open)" : t])} />
          <Select
            name="max"
            label="Full fee up to"
            value={filters.max ? String(filters.max) : undefined}
            options={[...new Set([...budgets, filters.max ?? budgets[0]])].sort((a, b) => a - b).map((n) => [String(n), rupees(n)])}
          />
          <Select name="sort" label="Order" value={filters.sort} any="Most courses first" options={[["fee", "Lowest fee first"]]} />
          <button type="submit" className="btn w-full">
            Show universities
          </button>
          {active > 0 && (
            <Link href="/universities" className="flex min-h-11 items-center justify-center text-sm font-medium text-stamp hover:underline lg:hidden">
              Clear filters
            </Link>
          )}
        </Form>
      </div>

      <section aria-labelledby="count">
        <h2 id="count" aria-live="polite" className="mb-4 text-lg">
          {found.length} {found.length === 1 ? "university" : "universities"}
          {course && ` with ${course.name}`}
          {filters.max && ` up to ${rupees(filters.max)}`}
          {pages > 1 && <span className="text-sm font-normal text-ink-soft">, page {page} of {pages}</span>}
        </h2>
        {filters.max && (
          <p className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-md bg-board-soft px-4 py-3 text-sm">
            <span className="min-w-0 flex-1 basis-72">
              This list has only the fees we have read on official sites.{unread > 0 && ` ${unread} more ${unread === 1 ? "university fits" : "universities fit"}, but we have not read their fee yet.`} Exam and registration charges can be extra.
            </span>
            {unread > 0 && (
              <Link href={withoutBudget} className="inline-flex min-h-9 items-center font-semibold text-stamp hover:underline">
                See them all
              </Link>
            )}
          </p>
        )}
        {found.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((u) => (
              <UniversityCard key={u.slug} university={u} course={filters.course} />
            ))}
          </ul>
        ) : (
          <div className="card p-6">
            <p className="font-semibold">No university matches all of these.</p>
            <p className="mt-1 text-sm text-ink-soft">
              Try another state: online courses take students from all over India. If someone offered you a university that is not here, check it before you pay.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/universities" className="btn">
                Clear filters
              </Link>
              <Link href="/fake-universities" className="btn-quiet">
                See the fake list
              </Link>
            </div>
          </div>
        )}
        {pages > 1 && (
          <nav aria-label="Pages" className="mt-8 flex flex-wrap justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={pageHref(n)} aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined} className="grid size-11 place-items-center rounded-md border border-rule text-sm font-medium hover:border-stamp aria-[current=page]:bg-stamp aria-[current=page]:text-white">
                {n}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </div>
  );
}

function Select({ name, label, value, options, any = "Any" }: { name: string; label: string; value?: string; options: string[][]; any?: string }) {
  return (
    <label className="block">
      {label}
      <select name={name} defaultValue={value ?? ""} className="field mt-1">
        <option value="">{any}</option>
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}
