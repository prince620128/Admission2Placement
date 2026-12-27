import { DM_Sans, Sora } from "next/font/google";
import type { ReactNode } from "react";

// These pages have their own pair: a wide face for headings and a plain one for reading.
const heading = Sora({ subsets: ["latin", "latin-ext"], variable: "--font-heading", display: "swap" });
const reading = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-reading", display: "swap" });

export default function PlacementLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${heading.variable} ${reading.variable} font-[family-name:var(--font-reading)] [&_.wide]:font-[family-name:var(--font-heading)] [&_:is(h1,h2,h3)]:font-[family-name:var(--font-heading)] [&_:is(h1,h2)]:tracking-tight md:[&_.band]:py-16`}>
      {children}
    </div>
  );
}
