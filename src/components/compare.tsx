"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Icon } from "./icon";

type Picked = { slug: string; name: string };

const KEY = "a2p-compare";
export const MAX_COMPARE = 3;
const none: Picked[] = [];
let cache: Picked[] | null = null;
const listeners = new Set<() => void>();

function read(): Picked[] {
  if (cache) return cache;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(saved) ? saved.filter((p) => typeof p?.slug === "string" && typeof p?.name === "string").slice(0, MAX_COMPARE) : none;
  } catch {
    cache = none;
  }
  return cache;
}

function write(next: Picked[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private windows can refuse storage. The choice still works until the page is closed.
  }
  for (const tell of listeners) tell();
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};

const usePicked = () => useSyncExternalStore(subscribe, read, () => none);

export function CompareButton({ slug, name, className = "" }: Picked & { className?: string }) {
  const picked = usePicked();
  const on = picked.some((p) => p.slug === slug);
  const full = !on && picked.length >= MAX_COMPARE;
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${on ? "Remove from compare" : "Add to compare"}: ${name}`}
      disabled={full}
      title={full ? "You can compare three at a time" : undefined}
      onClick={() => write(on ? picked.filter((p) => p.slug !== slug) : [...picked, { slug, name }])}
      className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-rule px-3 text-xs font-semibold text-stamp hover:border-stamp hover:bg-platform disabled:cursor-not-allowed disabled:border-rule disabled:text-ink-soft aria-pressed:bg-stamp aria-pressed:text-white ${className}`}
    >
      <Icon name={on ? "check" : "plus"} className="size-4" />
      {on ? "Added" : "Compare"}
    </button>
  );
}

/** Appears once something is picked, and stays until it is cleared. */
export function CompareTray() {
  const picked = usePicked();
  const pathname = usePathname();
  if (!picked.length || pathname === "/compare" || pathname === "/apply") return null;
  return (
    <>
      {/* Keeps the end of the footer clear of the bar. */}
      <div aria-hidden="true" className="no-print h-16 bg-mist" />
      <section aria-label="Universities to compare" className="no-print fixed inset-x-0 bottom-14 z-20 border-t border-rule bg-white shadow-pop md:bottom-0">
        <div className="wrap flex items-center gap-3 py-2.5">
          <ul className="strip min-w-0 flex-1 gap-2">
            {picked.map((p) => (
              <li key={p.slug} className="flex shrink-0 items-center rounded-md bg-platform pl-3 text-xs font-medium">
                <span className="max-w-40 truncate md:max-w-64">{p.name}</span>
                <button type="button" aria-label={`Remove ${p.name}`} onClick={() => write(picked.filter((x) => x.slug !== p.slug))} className="grid size-9 place-items-center rounded-md hover:bg-panel">
                  <Icon name="close" className="size-4" />
                </button>
              </li>
            ))}
          </ul>
          <Link href={`/compare?u=${picked.map((p) => p.slug).join(",")}`} className="btn shrink-0">
            Compare {picked.length}
          </Link>
        </div>
      </section>
    </>
  );
}

export function PrintButton({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn-quiet no-print">
      <Icon name="print" className="size-4" />
      {children}
    </button>
  );
}
