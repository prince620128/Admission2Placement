import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { Icon } from "./icon";
import { Photo, type PhotoId } from "./photo";

export type Crumb = { href: string; name: string };

export function Crumbs({ items, current }: { items: Crumb[]; current: string }) {
  const all = [{ href: "/", name: "Home" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="no-print text-xs text-ink-soft">
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((c) => (
          <li key={c.href} className="flex items-center gap-1">
            <Link href={c.href} className="py-1 hover:text-stamp hover:underline">
              {c.name}
            </Link>
            <Icon name="right" className="size-3" />
          </li>
        ))}
        <li aria-current="page" className="py-1 text-ink">
          {current}
        </li>
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [...items.map((c) => ({ name: c.name, item: `${site.url}${c.href}` })), { name: current }].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
        }}
      />
    </nav>
  );
}

export function PageHead({ title, crumbs, crumb, photo, children }: { title: string; crumbs?: Crumb[]; crumb?: string; photo?: PhotoId; children?: ReactNode }) {
  return (
    <div className="mb-10 bg-platform">
      <div className="wrap pt-5 pb-9 md:pb-12">
        <Crumbs items={crumbs ?? []} current={crumb ?? title} />
        <div className={photo && "grid items-center gap-x-14 gap-y-6 md:grid-cols-[1fr_20rem] lg:grid-cols-[1fr_26rem]"}>
          <div>
            <h1 className="mt-4 max-w-[34ch] text-3xl">{title}</h1>
            {children && <div className="mt-3 max-w-[72ch] text-ink-soft">{children}</div>}
          </div>
          {photo && <Photo id={photo} first sizes="(min-width: 64rem) 26rem, (min-width: 48rem) 20rem, 100vw" className="h-44 w-full rounded-lg md:h-52 lg:h-60" />}
        </div>
      </div>
    </div>
  );
}

/** A section heading with an optional link on the right. */
export function SectionHead({ title, text, href, link, id }: { title: string; text?: ReactNode; href?: string; link?: string; id?: string }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-9">
      <div>
        <h2 id={id} className="text-section">
          {title}
        </h2>
        {text && <p className="mt-2 max-w-[64ch] text-ink-soft">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="btn-quiet">
          {link}
        </Link>
      )}
    </div>
  );
}

export function Faqs({ items, schema = true }: { items: { q: string; a: string }[]; schema?: boolean }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="group card shadow-none open:border-stamp">
          <summary className="flex min-h-14 list-none items-center justify-between gap-4 px-5 py-3.5 font-medium [&::-webkit-details-marker]:hidden">
            {f.q}
            <Icon name="down" className="size-5 text-stamp group-open:rotate-180" />
          </summary>
          <p className="max-w-[80ch] px-5 pb-5 text-sm text-ink-soft">{f.a}</p>
        </details>
      ))}
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </div>
  );
}

export function Ticks({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Icon name="check" className="mt-0.5 size-5 text-done" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="wrap [&_h2]:mt-10 [&_h2]:text-xl [&_li]:mt-1.5 [&_p]:mt-3 [&_p]:max-w-prose [&_ul]:mt-3 [&_ul]:max-w-prose [&_ul]:list-disc [&_ul]:pl-5">
      {children}
    </div>
  );
}
