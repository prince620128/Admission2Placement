"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";

/** Slides move only when the visitor moves them. */
export function Banner({ labels, children }: { labels: string[]; children: ReactNode }) {
  const strip = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const last = labels.length - 1;

  function show(i: number) {
    const el = strip.current!;
    el.scrollTo({ left: el.clientWidth * i });
  }

  return (
    <section aria-roledescription="carousel" aria-label="What you can do here" className="relative">
      <ul
        ref={strip}
        className="strip gap-0"
        onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {Children.map(children, (slide, i) => (
          <li aria-roledescription="slide" aria-label={labels[i]} inert={i !== current} className="w-full shrink-0">
            {slide}
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1">
        <button type="button" aria-label="Previous slide" disabled={current === 0} onClick={() => show(current - 1)} className="grid size-11 place-items-center rounded-full hover:bg-white disabled:opacity-30">
          <Icon name="left" />
        </button>
        {labels.map((label, i) => (
          <button key={label} type="button" aria-label={label} aria-current={i === current ? "true" : undefined} onClick={() => show(i)} className="group grid h-11 w-8 place-items-center">
            <span className="h-2 w-2 rounded-full bg-ink/30 group-aria-[current=true]:w-6 group-aria-[current=true]:bg-stamp" />
          </button>
        ))}
        <button type="button" aria-label="Next slide" disabled={current === last} onClick={() => show(current + 1)} className="grid size-11 place-items-center rounded-full hover:bg-white disabled:opacity-30">
          <Icon name="right" />
        </button>
      </div>
    </section>
  );
}
