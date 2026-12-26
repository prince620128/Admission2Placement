import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BoardTable } from "@/components/board-table";
import { External, JsonLd } from "@/components/page";
import { site } from "@/config/site";
import { getProgram, programs } from "@/data/programs";
import { lines } from "@/data/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const program = getProgram((await params).slug);
  if (!program) return {};
  return {
    title: program.title,
    description: program.summary,
    alternates: { canonical: `/programs/${program.slug}` },
  };
}

export default async function ProgramPage({ params }: PageProps<"/programs/[slug]">) {
  const p = getProgram((await params).slug);
  if (!p) notFound();
  const color = lines[p.line].color;

  return (
    <>
      <div className="h-2.5" style={{ background: color }} />
      <div className="wrap pt-10 pb-14 md:pt-14">
        <p className="board inline-flex flex-col px-5 py-2 text-center leading-tight">
          <span lang="hi" className="font-medium">
            {p.hi}
          </span>
          <span className="text-lg font-bold">{p.name}</span>
        </p>
        <h1 className="mt-6 max-w-[22ch] text-3xl">{p.title}</h1>
        <p className="mt-5 max-w-[62ch] text-lg text-ink-soft">{p.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/apply?course=${p.slug}`} className="btn">
            Start application
          </Link>
          <Link href="/contact" className="btn-quiet">
            Request a call
          </Link>
        </div>
      </div>

      <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-14">
          <section>
            <h2 className="text-xl">Who can apply</h2>
            <List items={p.eligibility} color={color} />
          </section>
          <section>
            <h2 className="text-xl">How admission works</h2>
            <ol className="mt-5">
              {p.steps.map((s, i) => (
                <li key={s.title} className="relative pb-7 pl-12 last:pb-0">
                  {i < p.steps.length - 1 && (
                    <span aria-hidden="true" className="absolute top-2 -bottom-2 left-[0.8125rem] w-1.5" style={{ background: color }} />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 grid size-8 place-items-center rounded-full border-4 bg-white text-sm leading-none font-bold"
                    style={{ borderColor: color }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-base">{s.title}</h3>
                  <p className="max-w-prose text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="text-xl">What it costs</h2>
            <dl className="mt-4 divide-y divide-rule border-y border-rule">
              {p.costs.map((c) => (
                <div key={c.label} className="grid gap-x-6 py-3 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-semibold">{c.label}</dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>
          </section>
          {p.faqs.length > 0 && (
            <section>
              <h2 className="text-xl">Common questions</h2>
              <div className="mt-4 divide-y divide-rule border-y border-rule">
                {p.faqs.map((f) => (
                  <details key={f.q} className="py-3">
                    <summary className="py-1 font-semibold">{f.q}</summary>
                    <p className="mt-1 max-w-prose pb-2">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-10 lg:pt-1">
          <section className="rounded-md border-2 border-error p-5">
            <h2 className="text-lg">Be careful</h2>
            <ul className="mt-3 space-y-3">
              {p.careful.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg">Documents to keep ready</h2>
            <List items={p.documents} color={color} />
          </section>
          <section>
            <h2 className="text-lg">Check it officially</h2>
            <ul className="mt-3 space-y-2">
              {p.links.map((l) => (
                <li key={l.url}>
                  <External href={l.url}>{l.label}</External>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {p.compareBoards && (
        <section className="wrap mt-20">
          <h2 className="mb-6 text-2xl">NIOS or BOSSE?</h2>
          <BoardTable />
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: p.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Courses", item: `${site.url}/programs` },
            { "@type": "ListItem", position: 2, name: p.name, item: `${site.url}/programs/${p.slug}` },
          ],
        }}
      />
    </>
  );
}

function List({ items, color }: { items: string[]; color: string }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="relative max-w-prose pl-6">
          <span aria-hidden="true" className="absolute top-[0.5em] left-0 size-3 rounded-full border-[3px]" style={{ borderColor: color }} />
          {item}
        </li>
      ))}
    </ul>
  );
}
