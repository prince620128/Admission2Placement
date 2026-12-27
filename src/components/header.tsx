"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { tools } from "@/data/nav";
import { Icon, type IconId } from "./icon";
import { InstallButton } from "./install";
import { Logo } from "./logo";
import { Search } from "./search";

export type MenuCategory = { id: string; name: string; tagLine: string; courses: { slug: string; name: string; fullName: string; icon: IconId }[] };

export function Header({ menu }: { menu: MenuCategory[] }) {
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const finder = useRef<HTMLDialogElement>(null);

  function closeMenus(except?: EventTarget | null) {
    for (const d of bar.current?.querySelectorAll("details") ?? []) if (d !== except) d.open = false;
  }

  useEffect(() => {
    closeMenus();
    drawer.current?.close();
    finder.current?.close();
  }, [pathname]);

  useEffect(() => {
    const outside = (e: MouseEvent) => {
      if (!(e.target as Element).closest("header details")) closeMenus();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const open = bar.current?.querySelector<HTMLDetailsElement>("details[open]");
      if (open) {
        open.open = false;
        open.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const top = (href: string) => (pathname.startsWith(href) ? "page" : undefined);
  const item = "flex min-h-11 items-center gap-1 rounded-md px-3 text-sm font-medium whitespace-nowrap hover:bg-platform aria-[current=page]:text-stamp";

  return (
    <header ref={bar} className="sticky top-0 z-30 border-b border-rule bg-white">
      <div className="wrap flex h-16 items-center gap-2 lg:h-18 lg:gap-3">
        <Link href="/" aria-label="Admission2Placement home" className="mr-auto rounded-sm lg:mr-2">
          <Logo />
        </Link>

        <nav aria-label="Main" className="mr-auto hidden items-center lg:flex">
          <details className="group" onToggle={(e) => e.currentTarget.open && closeMenus(e.currentTarget)}>
            <summary className={`${item} list-none [&::-webkit-details-marker]:hidden`}>
              Explore courses
              <Icon name="down" className="size-4 group-open:rotate-180" />
            </summary>
            <CourseMenu menu={menu} onPick={() => closeMenus()} />
          </details>
          <Link href="/universities" aria-current={top("/universit")} className={item}>
            Universities
          </Link>
          <Link href="/placement" aria-current={top("/placement")} className={item}>
            Placement
          </Link>
          <details className="group relative" onToggle={(e) => e.currentTarget.open && closeMenus(e.currentTarget)}>
            <summary className={`${item} list-none [&::-webkit-details-marker]:hidden`}>
              Tools
              <Icon name="down" className="size-4 group-open:rotate-180" />
            </summary>
            <ul className="absolute top-full left-0 z-10 mt-2 grid w-[36rem] grid-cols-2 gap-1 rounded-lg border border-rule bg-white p-3 shadow-pop">
              {tools.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} onClick={() => closeMenus()} className="flex gap-3 rounded-md p-2.5 hover:bg-platform">
                    <Icon name={t.icon} className="mt-0.5 size-5 text-stamp" />
                    <span>
                      <span className="block text-sm font-semibold">{t.name}</span>
                      <span className="block text-xs text-ink-soft">{t.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          <Link href="/nios-vs-bosse" aria-current={top("/nios-vs-bosse")} className={item}>
            10th and 12th
          </Link>
        </nav>

        <button type="button" aria-label="Search" onClick={() => finder.current?.showModal()} className="grid size-11 place-items-center rounded-md hover:bg-platform">
          <Icon name="search" className="size-5.5" />
        </button>
        <Link href="/track" className="hidden min-h-11 items-center rounded-md px-3 text-sm font-medium whitespace-nowrap hover:bg-platform min-[84rem]:flex">
          Check status
        </Link>
        <Link href="/suggest" className="btn-quiet hidden whitespace-nowrap md:inline-flex lg:max-xl:hidden">
          <Icon name="spark" className="size-4" />
          Find my university
        </Link>
        <Link href="/apply" className="btn hidden whitespace-nowrap sm:inline-flex">
          Apply now
        </Link>
        <button type="button" aria-label="Open menu" onClick={() => drawer.current?.showModal()} className="-mr-2 grid size-11 place-items-center rounded-md hover:bg-platform lg:hidden">
          <Icon name="menu" className="size-6" />
        </button>
      </div>

      <dialog ref={finder} aria-label="Search" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} className="mx-auto mt-3 mb-0 w-[min(42rem,calc(100vw-1.5rem))] max-w-none overflow-visible rounded-xl bg-white p-3 shadow-pop backdrop:bg-ink/50 md:mt-20 md:p-4">
        <Search onDone={() => finder.current?.close()} />
      </dialog>

      <dialog ref={drawer} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} className="my-0 mr-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none overflow-y-auto bg-white p-0 backdrop:bg-ink/50">
        <div className="flex h-16 items-center justify-between border-b border-rule px-5">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={() => drawer.current?.close()} className="-mr-2 grid size-11 place-items-center rounded-md hover:bg-platform">
            <Icon name="close" className="size-6" />
          </button>
        </div>
        <nav aria-label="Main" className="px-5 pt-3 pb-10">
          {menu.map((c) => (
            <details key={c.id} name="drawer" className="group border-b border-rule">
              <summary className="flex min-h-13 list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                <span className="font-medium">{c.name}</span>
                <Icon name="down" className="size-4 group-open:rotate-180" />
              </summary>
              <ul className="pb-3">
                {c.courses.map((course) => (
                  <li key={course.slug}>
                    <Link href={`/courses/${course.slug}`} className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm hover:bg-platform">
                      <Icon name={course.icon} className="size-5 text-stamp" />
                      {course.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <ul className="pt-2">
            {[{ href: "/universities", name: "Universities", icon: "library" as IconId }, ...tools].map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="flex min-h-11 items-center gap-3 rounded-md px-2 text-sm font-medium hover:bg-platform">
                  <Icon name={t.icon} className="size-5 text-stamp" />
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
          <InstallButton className="mt-5" />
        </nav>
      </dialog>
    </header>
  );
}

function CourseMenu({ menu, onPick }: { menu: MenuCategory[]; onPick: () => void }) {
  const [active, setActive] = useState(menu[1]?.id ?? menu[0].id);
  const shown = menu.find((c) => c.id === active)!;
  return (
    <div className="absolute inset-x-0 top-full z-10">
      <div className="wrap">
        <div className="mt-2 grid grid-cols-[15rem_1fr] overflow-hidden rounded-lg border border-rule bg-white shadow-pop">
          <ul className="bg-platform p-3">
            {menu.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={c.id === active}
                  onClick={() => setActive(c.id)}
                  onMouseEnter={() => setActive(c.id)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left aria-pressed:bg-white aria-pressed:shadow-card"
                >
                  <span>
                    <span className="block text-sm font-semibold">{c.name}</span>
                    <span className="block text-xs text-ink-soft">{c.tagLine}</span>
                  </span>
                  <Icon name="right" className="size-4 text-ink-soft" />
                </button>
              </li>
            ))}
          </ul>
          <ul className="grid auto-rows-min grid-cols-3 gap-1 p-4">
            {shown.courses.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} onClick={onPick} className="flex gap-3 rounded-md p-3 hover:bg-platform">
                  <Icon name={c.icon} className="mt-0.5 size-5 text-stamp" />
                  <span>
                    <span className="block text-sm font-semibold">{c.name}</span>
                    <span className="block text-xs text-ink-soft">{c.fullName}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
