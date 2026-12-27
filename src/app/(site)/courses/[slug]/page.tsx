import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BoardTable } from "@/components/board-table";
import { CourseCards } from "@/components/course-explorer";
import { FeeTable } from "@/components/fee-table";
import { Icon, type IconId } from "@/components/icon";
import { LeadForm } from "@/components/lead-form";
import { Crumbs, External, Faqs, JsonLd, SectionHead, Ticks } from "@/components/page";
import { Photo } from "@/components/photo";
import { SectionTabs } from "@/components/section-tabs";
import { UniversityCard } from "@/components/university-card";
import { site } from "@/config/site";
import { courseCards } from "@/data/catalog/cards";
import { categories, courses, getCourse } from "@/data/catalog/courses";
import { feeRange, fees, rupees } from "@/data/catalog/fees";
import { modeFacts, overviews } from "@/data/catalog/overviews";
import { findUniversities, specialisationsFor, ugcSource } from "@/data/catalog/universities";
import { photoFor } from "@/data/photos";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  return { title: course.title, description: course.summary, alternates: { canonical: `/courses/${course.slug}` } };
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  const category = categories.find((x) => x.id === c.category)!;
  const listed = c.degree ? findUniversities({ course: c.degree }) : [];
  // Universities with a checked fee come first, because they answer more questions.
  const withFee = new Set(fees.filter((f) => f.course === c.degree).map((f) => f.university));
  const shown = [...listed].sort((a, b) => Number(withFee.has(b.slug)) - Number(withFee.has(a.slug))).slice(0, 9);
  const courseFees = fees.filter((f) => f.course === c.degree);
  const range = c.degree ? feeRange(c.degree) : null;
  const branches = c.degree ? specialisationsFor(c.degree).slice(0, 24) : [];
  const others = courseCards.find((x) => x.id === c.category)!.courses.filter((x) => x.slug !== c.slug).slice(0, 4);

  const facts: { icon: IconId; label: string; value: string }[] = [
    { icon: "clock", label: "Duration", value: c.duration },
    { icon: "laptop", label: "How you study", value: c.mode },
    ...(listed.length ? [{ icon: "library" as const, label: "On the UGC list", value: `${listed.length} universities` }] : []),
    ...(range ? [{ icon: "rupee" as const, label: "Full fees we checked", value: range.min === range.max ? rupees(range.min) : `${rupees(range.min)} to ${rupees(range.max)}` }] : []),
  ];

  const tabs = [
    { id: "overview", label: "Overview" },
    ...(c.degree ? [{ id: "modes", label: "Online or campus" }] : []),
    { id: "eligibility", label: "Eligibility" },
    { id: "subjects", label: "Subjects" },
    ...(branches.length || c.branches ? [{ id: "specialisations", label: "Specialisations" }] : []),
    { id: "fees", label: "Fees" },
    { id: "admission", label: "Admission" },
    { id: "careers", label: "After the course" },
    ...(listed.length ? [{ id: "universities", label: "Universities" }] : []),
    { id: "faqs", label: "FAQs" },
  ];

  return (
    <>
      <div className="bg-platform">
        <div className="wrap grid gap-8 pt-4 pb-10 lg:grid-cols-[1fr_23rem] lg:gap-14">
          <div>
            <Crumbs items={[{ href: "/courses", name: "Courses" }, { href: `/courses#${category.id}`, name: category.name }]} current={c.name} />
            <p className="board mt-6 inline-flex items-baseline gap-2 px-4 py-1.5">
              <span className="text-lg font-bold">{c.name}</span>
              <span className="text-sm font-medium">{c.fullName}</span>
            </p>
            <h1 className="mt-4 max-w-[26ch] text-3xl">{c.title}</h1>
            <p className="mt-3 max-w-[64ch] text-ink-soft md:text-lg">{c.summary}</p>
            <dl className="mt-6 grid max-w-2xl gap-3 xs:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="flex gap-3 rounded-md bg-white p-3">
                  <Icon name={f.icon} className="mt-0.5 size-5 text-stamp" />
                  <div>
                    <dt className="text-xs text-ink-soft">{f.label}</dt>
                    <dd className="text-sm font-semibold">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/apply?course=${c.program}`} className="btn min-h-12 px-6">
                Start application
              </Link>
              {c.degree && (
                <Link href={`/universities?course=${c.degree}`} className="btn-quiet min-h-12 bg-white px-6">
                  See {listed.length} universities
                </Link>
              )}
            </div>
          </div>
          <LeadForm topic={`${c.name} admission`} title={`Ask about ${c.name}`} />
        </div>
      </div>

      <SectionTabs items={tabs} />

      <div className="wrap grid gap-x-14 gap-y-12 pt-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-14">
          <section id="overview">
            <Photo id={photoFor[c.category]} sizes="(min-width: 64rem) 50rem, 100vw" className="mb-7 h-48 w-full rounded-lg md:h-72" />
            <h2 className="text-2xl">About {c.name}</h2>
            <p className="mt-3 max-w-[76ch]">{overviews[c.slug].about}</p>
            <h3 className="mt-6 mb-3 text-base">Who it suits</h3>
            <Ticks items={overviews[c.slug].suits} />
          </section>
          {c.degree && (
            <section id="modes">
              <h2 className="mb-4 text-2xl">Campus, online or distance?</h2>
              <div className="card relative overflow-x-auto">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="bg-platform text-xs">
                    <tr>
                      {["", "Campus", "Online", "Distance"].map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold">
                          {h || <span className="sr-only">Question</span>}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {modeFacts.map((m) => (
                      <tr key={m.label} className="border-t border-rule align-top">
                        <th scope="row" className="px-4 py-3 font-medium">
                          {m.label}
                        </th>
                        <td className="px-4 py-3">{m.campus}</td>
                        <td className="px-4 py-3">{m.online}</td>
                        <td className="px-4 py-3">{m.distance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          <section id="eligibility">
            <h2 className="mb-4 text-2xl">Who can apply</h2>
            <Ticks items={c.eligibility} />
          </section>
          <section id="subjects">
            <h2 className="text-2xl">What you study</h2>
            <p className="mt-1.5 mb-4 text-sm text-ink-soft">Typical subjects. Each university or board sets its own list.</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {c.subjects.map((s) => (
                <li key={s} className="rounded-md bg-platform px-4 py-3 text-sm font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </section>
          {(branches.length > 0 || c.branches) && (
            <section id="specialisations">
              <h2 className="text-2xl">Specialisations</h2>
              {branches.length > 0 ? (
                <>
                  <p className="mt-1.5 mb-4 text-sm text-ink-soft">
                    Named in UGC&apos;s list, with the number of universities. Many universities list a general {c.name} and offer branches inside it.
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {branches.map((b) => (
                      <li key={b.name} className="card flex items-center gap-2 px-3 py-2 text-sm shadow-none">
                        {b.name}
                        <span className="text-xs text-ink-soft">{b.universities}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.branches!.map((b) => (
                    <li key={b} className="card px-3 py-2 text-sm shadow-none">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
          <section id="fees">
            <h2 className="text-2xl">Fees</h2>
            {courseFees.length > 0 && (
              <>
                <p className="mt-1.5 mb-4 text-sm text-ink-soft">Read on each university&apos;s own site. Offers change, so confirm before you pay.</p>
                <FeeTable fees={courseFees} by="university" />
              </>
            )}
            <dl className="mt-5 divide-y divide-rule border-y border-rule text-sm">
              {c.costs.map((x) => (
                <div key={x.label} className="grid gap-x-6 py-3 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-semibold">{x.label}</dt>
                  <dd>{x.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/calculator" className="btn-quiet mt-5">
              <Icon name="rupee" className="size-4" />
              Work out the EMI
            </Link>
          </section>
          <section id="admission">
            <h2 className="mb-5 text-2xl">How admission works</h2>
            <ol className="space-y-3">
              {c.steps.map((s, i) => (
                <li key={s.title} className="card flex gap-4 p-4 shadow-none">
                  <span aria-hidden="true" className="board grid size-8 shrink-0 place-items-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base">{s.title}</h3>
                    <p className="text-sm text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section id="careers">
            <h2 className="mb-4 text-2xl">After {c.name}</h2>
            <Ticks items={c.after} />
            {c.category !== "school" && (
              <Link href="/placement" className="btn-quiet mt-6">
                Training and placement help
              </Link>
            )}
          </section>
        </div>

        <aside className="space-y-6 self-start lg:sticky lg:top-36">
          <section className="rounded-md border border-error/40 bg-error/5 p-5">
            <h2 className="flex items-center gap-2 text-lg">
              <Icon name="block" className="size-5 text-error" />
              Be careful
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              {c.careful.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
          <section className="card p-5">
            <h2 className="mb-3 text-lg">Documents to keep ready</h2>
            <Ticks items={c.documents} className="text-sm" />
          </section>
          <section className="card p-5">
            <h2 className="text-lg">Check it officially</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l.url}>
                  <External href={l.url}>{l.label}</External>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {listed.length > 0 && (
        <section id="universities" className="wrap mt-16">
          <SectionHead
            title={`Universities with ${c.name}`}
            text={
              <>
                Online and distance courses recognised for {ugcSource.year}. <External href={ugcSource.url}>Source: UGC</External>, read on {ugcSource.checkedOn}.
              </>
            }
            href={`/universities?course=${c.degree}`}
            link={`See all ${listed.length}`}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((u) => (
              <UniversityCard key={u.slug} university={u} course={c.degree} />
            ))}
          </ul>
        </section>
      )}

      {c.compareBoards && (
        <section className="wrap mt-16">
          <SectionHead title="NIOS or BOSSE?" />
          <div className="card p-4 md:p-6">
            <BoardTable />
          </div>
        </section>
      )}

      <section id="faqs" className="wrap mt-16">
        <SectionHead title={`Questions about ${c.name}`} />
        <Faqs items={c.faqs} />
      </section>

      {others.length > 0 && (
        <section className="wrap mt-16">
          <SectionHead title="Similar courses" />
          <CourseCards courses={others} />
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: `${c.name} (${c.fullName})`,
          description: c.summary,
          url: `${site.url}/courses/${c.slug}`,
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </>
  );
}
