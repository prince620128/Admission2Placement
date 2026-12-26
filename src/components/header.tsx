"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Logo } from "./logo";

const nav = [
  { href: "/programs", label: "Courses" },
  { href: "/nios-vs-bosse", label: "10th and 12th" },
  { href: "/verify", label: "Verify a college" },
  { href: "/proof", label: "Our proof" },
  { href: "/track", label: "Check status" },
];

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  const items = nav.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname.startsWith(item.href) ? "page" : undefined}
      className="py-2 font-medium decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Admission2Placement home" className="rounded-sm">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {items}
          <Link href="/apply" className="btn min-h-11">
            Start application
          </Link>
        </nav>
        <details ref={menu} className="group lg:hidden">
          <summary className="flex min-h-11 list-none items-center rounded-md px-3 font-semibold [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <nav
            aria-label="Main"
            className="absolute inset-x-0 top-16 flex flex-col gap-1 border-b border-rule bg-white px-5 pt-3 pb-6 text-lg"
          >
            {items}
            <Link href="/apply" className="btn mt-3">
              Start application
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
