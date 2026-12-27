"use client";

import { useEffect, useRef, useState } from "react";

/** Links that stay under the header and mark the section on screen. */
export function SectionTabs({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  const bar = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) seen.observe(section);
    }
    return () => seen.disconnect();
  }, [items]);

  useEffect(() => {
    const link = bar.current?.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (link && bar.current) bar.current.scrollTo({ left: link.offsetLeft - 24 });
  }, [active]);

  return (
    <nav aria-label="On this page" className="no-print sticky top-16 z-20 border-b border-rule bg-white lg:top-18">
      <ul ref={bar} className="strip wrap relative gap-1">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a
              href={`#${i.id}`}
              aria-current={i.id === active ? "true" : undefined}
              className="flex min-h-12 items-center border-b-[3px] border-transparent px-3 text-sm font-medium text-ink-soft hover:text-stamp aria-[current=true]:border-stamp aria-[current=true]:text-stamp"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
