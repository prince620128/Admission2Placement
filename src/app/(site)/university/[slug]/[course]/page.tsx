import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompareButton } from "@/components/compare";
import { FeeTable } from "@/components/fee-table";
import { Icon } from "@/components/icon";
import { LeadForm } from "@/components/lead-form";
import { Crumbs, External, SectionHead, Ticks } from "@/components/page";
import { SectionTabs } from "@/components/section-tabs";
import { Badge, ModeChips, UniversityCard } from "@/components/university-card";
import { courses, getCourse } from "@/data/catalog/courses";
import { feesFor, rupees } from "@/data/catalog/fees";
import { findUniversities, getUniversity, modesOf, programmesFor, ugcSource, universities } from "@/data/catalog/universities";

export const dynamicParams = false;

/** All built ahead: making one on the server goes over the free Cloudflare limit. */
export function generateStaticParams() {
  return universities.flatMap((u) => courses.filter((c) => c.degree && programmesFor(u, c.degree).length).map((c) => ({ slug: u.slug, course: c.slug })));
}

async function load(params: PageProps<"/university/[slug]/[course]">["params"]) {
  const { slug, course } = await params;
  const u = getUniversity(slug);
  const c = getCourse(course);
  const list = u && c?.degree ? programmesFor(u, c.degree) : [];
  return u && c && list.length ? { u, c, list, fees: feesFor(u.slug, c.degree) } : null;
}

export async function generateMetadata({ params }: PageProps<"/university/[slug]/[course]">): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { u, c, fees } = found;
  return {
    title: `${c.name} at ${u.name}`,
    description: `${c.name} at ${u.name}: mode, eligibility, fees and UGC recognition for ${ugcSource.year}.`,
    alternates: { canonical: `/university/${u.slug}/${c.slug}` },
    // Search engines get the page once it says more than the university page does.
    ...(fees.length === 0 && { robots: { index: false, follow: true } }),
  };
}

export default async function UniversityCoursePage({ params }: PageProps<"/university/[slug]/[course]">) {
  const found = await load(params);
  if (!found) notFound();
  const { u, c, list, fees } = found;
  const total = fees.find((f) => f.total)?.total;
  const others = findUniversities({ course: c.degree }).filter((x) => x.slug !== u.slug);
  const nearby = [...others.filter((x) => x.state === u.state), ...others.filter((x) => x.state !== u.state)].slice(0, 4);
  const tabs = [
    { id: "courses", label: "Courses" },
    { id: "eligibility", label: "Eligibility" },
    { id: "fees", label: "Fees" },
    { id: "subjects", label: "Subjects" },
    { id: "careers", label: "After the course" },
  ];

  return (
    <>
      <div className="bg-platform">
        <div className="wrap pt-4 pb-8">
          <Crumbs items={[{ href: "/universities", name: "Universities" }, { href: `/university/${u.slug}`, name: u.name }]} current={c.name} />
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Badge name={u.name} type={u.type} size="large" />
            <div className="min-w-0 flex-1 basis-72">
              <h1 className="text-3xl">
                {c.name} at {u.name}
              </h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-soft [&_.chip]:bg-white">
                <span className="flex items-center gap-1">
                  <Icon name="clock" className="size-4" />
                  {c.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="rupee" className="size-4" />
                  {total ? `${rupees(total)} for the full course` : fees[0] ? `${rupees(fees[0].amount)} for the first year` : "Ask for the current fee"}
                </span>
                <ModeChips modes={modesOf(list)} />
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <CompareButton slug={u.slug} name={u.name} className="bg-white" />
              <Link href={`/apply?course=${c.program}`} className="btn">
                Start application
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SectionTabs items={tabs} />

      <div className="wrap grid gap-x-14 gap-y-12 pt-10 lg:grid-cols-[1fr_23rem]">
        <div className="min-w-0 space-y-14">
          <section id="courses">
            <h2 className="text-2xl">Recognised {c.name} courses</h2>
            <p className="mt-1.5 mb-4 text-sm text-ink-soft">
              Names as UGC lists them for the {ugcSource.session} session. <External href={ugcSource.url}>Source: UGC</External>, read on {ugcSource.checkedOn}.
            </p>
            <ul className="card divide-y divide-rule text-sm">
              {list.map((p) => (
                <li key={p.name} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <span className="min-w-0 flex-1 basis-56 font-medium">{p.name}</span>
                  <span className="flex gap-1.5">
                    <ModeChips modes={modesOf([p])} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section id="eligibility">
            <h2 className="text-2xl">Who can apply</h2>
            <p className="mt-1.5 mb-4 text-sm text-ink-soft">The usual rules for {c.name}. This university&apos;s prospectus has the final word.</p>
            <Ticks items={c.eligibility} />
          </section>
          <section id="fees">
            <h2 className="mb-4 text-2xl">Fees</h2>
            {fees.length > 0 ? (
              <FeeTable fees={fees} by="course" />
            ) : (
              <p className="card max-w-[76ch] p-5 text-sm">
                We have not read this fee on the university&apos;s own site yet, so we do not print a figure. Request a call and we will send you the official
                figure with its link.
              </p>
            )}
          </section>
          <section id="subjects">
            <h2 className="text-2xl">What you study</h2>
            <p className="mt-1.5 mb-4 text-sm text-ink-soft">Typical {c.name} subjects. The university sets its own syllabus.</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {c.subjects.map((s) => (
                <li key={s} className="rounded-md bg-platform px-4 py-3 text-sm font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </section>
          <section id="careers">
            <h2 className="mb-4 text-2xl">After {c.name}</h2>
            <Ticks items={c.after} />
            <Link href={`/courses/${c.slug}`} className="btn-quiet mt-6">
              Read the full {c.name} guide
            </Link>
          </section>
        </div>
        <aside className="self-start lg:sticky lg:top-36">
          <LeadForm topic={`${c.name} at ${u.name}`} title={`Ask about this ${c.name}`} />
        </aside>
      </div>

      {nearby.length > 0 && (
        <section className="wrap mt-16">
          <SectionHead title={`Other universities with ${c.name}`} href={`/universities?course=${c.degree}`} link={`See all ${others.length + 1}`} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map((x) => (
              <UniversityCard key={x.slug} university={x} course={c.degree} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
