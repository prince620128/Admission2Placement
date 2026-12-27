"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";

/**
 * One wide slide at a time. It moves by swipe, arrows or dots, and by itself every seven seconds
 * until someone points at it, tabs into it or presses Pause. It never moves by itself for people who ask for less motion.
 */
export function Carousel({ label, slides }: { label: string; slides: { title: string; body: ReactNode }[] }) {
  const track = useRef<HTMLDivElement>(null);
  const settled = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const moving = playing && !held;

  function go(to: number) {
    const el = track.current;
    if (!el) return;
    const next = (to + slides.length) % slides.length;
    setActive(next);
    el.scrollTo({ left: next * el.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    return () => clearTimeout(settled.current);
  }, []);

  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => go(active + 1), 7000);
    return () => clearTimeout(timer);
  });

  const arrow =
    "grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-platform min-[88rem]:absolute min-[88rem]:top-[calc(50%-1.75rem)] min-[88rem]:size-12 min-[88rem]:-translate-y-1/2 min-[88rem]:bg-white/12 min-[88rem]:text-white min-[88rem]:hover:bg-white min-[88rem]:hover:text-ink min-[88rem]:focus-visible:outline-board";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <div
        ref={track}
        aria-live={moving ? "off" : "polite"}
        onScroll={() => {
          // After a swipe, once the track has come to rest.
          clearTimeout(settled.current);
          settled.current = setTimeout(() => track.current && setActive(Math.round(track.current.scrollLeft / track.current.clientWidth)), 140);
        }}
        className="relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-ink text-white [scrollbar-width:none]"
      >
        {slides.map((s, i) => (
          <div key={s.title} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}: ${s.title}`} inert={i !== active} data-active={i === active || undefined} className="w-full shrink-0 snap-center snap-always overflow-hidden">
            {s.body}
          </div>
        ))}
      </div>
      <div className="flex h-14 items-center justify-center gap-1">
        <button type="button" aria-label="Previous slide" onClick={() => go(active - 1)} className={`${arrow} min-[88rem]:left-5`}>
          <Icon name="left" className="size-6" />
        </button>
        {slides.map((s, i) => (
          <button key={s.title} type="button" aria-label={`Slide ${i + 1}: ${s.title}`} aria-current={i === active || undefined} onClick={() => go(i)} className="group grid size-7 place-items-center rounded-full">
            <span className="size-2.5 rounded-full bg-field/55 group-hover:bg-stamp group-aria-[current=true]:bg-stamp" />
          </button>
        ))}
        <button type="button" aria-label={playing ? "Pause the slides" : "Play the slides"} onClick={() => setPlaying(!playing)} className="grid size-9 place-items-center rounded-full text-ink-soft hover:bg-platform hover:text-ink">
          <Icon name={playing ? "pause" : "play"} className="size-4.5" />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => go(active + 1)} className={`${arrow} min-[88rem]:right-5`}>
          <Icon name="right" className="size-6" />
        </button>
      </div>
    </section>
  );
}
