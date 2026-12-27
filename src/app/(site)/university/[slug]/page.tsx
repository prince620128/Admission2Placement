import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompareButton } from "@/components/compare";
import { FeeTable } from "@/components/fee-table";
import { Icon } from "@/components/icon";
import { LeadForm } from "@/components/lead-form";
import { Crumbs, External, Faqs, JsonLd, SectionHead } from "@/components/page";
import { ShareButton } from "@/components/share-button";
import { SectionTabs } from "@/components/section-tabs";
import { Badge, ModeChips, UniversityCard } from "@/components/university-card";
import { courseFor } from "@/data/catalog/courses";
import { feesFor } from "@/data/catalog/fees";
import { getUniversity, modesOf, ugcSource, universities, type DegreeCode, type University } from "@/data/catalog/universities";

export const dynamicParams = false;

export function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/university/[slug]">): Promise<Metadata> {
  const u = getUniversity((await params).slug);
  if (!u) return {};
  return {
    title: `${u.name}: online and distance courses ${ugcSource.year}`,
    description: `${u.programmes.length} online and distance courses at ${u.name}, ${u.state}, recognised by UGC for ${ugcSource.year}. Courses, modes, fees and how to apply.`,
    alternates: { canonical: `/university/${u.slug}` },
  };
}

const modeText = (u: University) => {
  const modes = modesOf(u.programmes);
  return modes.length === 2 ? "online and distance" : modes[0];
};

const documents = ["Class 10 and 12 marksheets", "Graduation marksheets, for PG courses", "Photo, signature and ID proof", "ABC ID and DEB-ID"];

export default async function UniversityPage({ params }: PageProps<"/university/[slug]">) {
  const u = getUniversity((await params).slug);
  if (!u) notFound();
  const groups = [...Map.groupBy(u.programmes, (p) => p.course)].sort(([a], [b]) => Number(a === "other") - Number(b === "other"));
  const fees = feesFor(u.slug);
  const similar = universities
    .filter((x) => x.slug !== u.slug && x.state === u.state)
    .concat(universities.filter((x) => x.slug !== u.slug && x.state !== u.state && x.type === u.type))
    .slice(0, 4);
  const faqs = [
    {
      q: `Is ${u.name} recognised for online or distance courses?`,
      a: `UGC lists ${u.programmes.length} ${modeText(u)} ${u.programmes.length === 1 ? "course" : "courses"} for the ${ugcSource.session} session. We read the list on ${ugcSource.checkedOn}. Check your exact course and session on the UGC site before you pay.`,
    },
    {
      q: "Can I apply from another state?",
      a: "For online courses, yes. Some state universities limit distance courses to their own state, so ask before you apply.",
    },
    { q: "Do you have a tie-up with this university?", a: "No. This page is information from UGC's list. If you apply with our help, you still pay the university directly." },
  ];
  const tabs = [
    { id: "about", label: "About" },
    { id: "courses", label: "Courses" },
    { id: "fees", label: "Fees" },
    { id: "approval", label: "Approval" },
    { id: "admission", label: "Admission" },
    { id: "faqs", label: "FAQs" },
  ];

  return (
    <>
      <div className="bg-platform">
        <div className="wrap pt-4 pb-8">
          <Crumbs items={[{ href: "/universities", name: "Universities" }]} current={u.name} />
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Badge university={u} size="large" />
            <div className="min-w-0 flex-1 basis-72">
              <h1 className="text-3xl">{u.name}</h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-soft [&_.chip]:bg-white">
                <span className="flex items-center gap-1">
                  <Icon name="pin" className="size-4" />
                  {u.state}
                </span>
                <span>{u.type}</span>
                <ModeChips modes={modesOf(u.programmes)} />
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <CompareButton slug={u.slug} name={u.name} className="bg-white" />
              <ShareButton title={u.name} text={`${u.name}: courses, fees and UGC approval`} path={`/university/${u.slug}`} className="bg-white" />
              <a href="#enquire" className="btn">
                Ask about admission
              </a>
            </div>
          </div>
        </div>
      </div>

      <SectionTabs items={tabs} />

      <div className="wrap grid gap-x-14 gap-y-12 pt-10 lg:grid-cols-[1fr_23rem]">
        <div className="min-w-0 space-y-14">
          <section id="about">
            <h2 className="text-2xl">About {u.name}</h2>
            <p className="mt-3 max-w-[76ch]">
              {u.name} is {/^[aeiou]/i.test(u.type) ? "an" : "a"} {u.type.toLowerCase()} in {u.state}. For {ugcSource.year}, UGC lists{" "}
              {u.programmes.length} of its courses in {modeText(u)} mode.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Courses", u.programmes.length],
                ["UG", u.programmes.filter((p) => p.level === "UG").length],
                ["PG", u.programmes.filter((p) => p.level === "PG").length],
                ["Session", ugcSource.session],
              ].map(([label, value]) => (
                <div key={label} className="card p-4 shadow-none">
                  <dt className="text-xs text-ink-soft">{label}</dt>
                  <dd className="text-lg font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="courses">
            <h2 className="mb-4 text-2xl">Courses</h2>
            <div className="space-y-3">
              {groups.map(([code, list], i) => (
                <CourseGroup key={code} university={u} code={code} list={list} open={i === 0} />
              ))}
            </div>
          </section>

          <section id="fees">
            <h2 className="mb-4 text-2xl">Fees</h2>
            {fees.length > 0 ? (
              <FeeTable fees={fees} by="course" />
            ) : (
              <p className="card max-w-[76ch] p-5 text-sm">
                We have not read this university&apos;s fee page yet, so we do not print a figure. Ask for the full fee in writing: every semester,
                exam, registration and convocation charge.
              </p>
            )}
            <Link href="/calculator" className="btn-quiet mt-5">
              <Icon name="rupee" className="size-4" />
              Work out the EMI
            </Link>
          </section>

          <section id="approval">
            <h2 className="mb-4 text-2xl">Approval</h2>
            <div className="card flex gap-4 border-done/50 p-5">
              <Icon name="shield" className="size-8 text-done" />
              <div className="text-sm">
                <p className="text-base font-semibold">On UGC&apos;s list for {ugcSource.year}</p>
                <p className="mt-1 text-ink-soft">
                  Read on {ugcSource.checkedOn}. Recognition is given for each course and session, not for the whole university. <External href={ugcSource.url}>Open the UGC list</External> and
                  find your course by name.
                </p>
              </div>
            </div>
          </section>

          <section id="admission">
            <h2 className="mb-4 text-2xl">How to apply</h2>
            <ol className="grid gap-3 sm:grid-cols-2">
              {[
                ["Make your ABC ID and DEB-ID", "Both are free, on official sites."],
                ["Confirm the course and session", "On the UGC list and in the university's prospectus."],
                ["Fill the university's form", "On its own portal. We can go through it with you."],
                ["Pay the university and keep the receipt", "Then check your enrolment number on its portal."],
              ].map(([title, text], i) => (
                <li key={title} className="card flex gap-3 p-4 shadow-none">
                  <span aria-hidden="true" className="board grid size-8 shrink-0 place-items-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-sm">{title}</h3>
                    <p className="text-xs text-ink-soft">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="mt-6 mb-3 text-base">Documents to keep ready</h3>
            <ul className="flex flex-wrap gap-2">
              {documents.map((d) => (
                <li key={d} className="chip px-3 py-1.5">
                  {d}
                </li>
              ))}
            </ul>
          </section>

          <section id="faqs">
            <h2 className="mb-4 text-2xl">Questions about {u.name}</h2>
            <Faqs items={faqs} />
          </section>
        </div>
        <aside className="self-start lg:sticky lg:top-36">
          <LeadForm topic={u.name} title="Ask about admission" />
        </aside>
      </div>

      <section className="wrap mt-16">
        <SectionHead title="Similar universities" href="/universities" link="See all" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {similar.map((x) => (
            <UniversityCard key={x.slug} university={x} />
          ))}
        </ul>
      </section>

      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: u.name, address: { "@type": "PostalAddress", addressRegion: u.state, addressCountry: "IN" } }} />
    </>
  );
}

function CourseGroup({ university, code, list, open }: { university: University; code: DegreeCode; list: University["programmes"]; open: boolean }) {
  const course = courseFor(code);
  const href = course && `/university/${university.slug}/${course.slug}`;
  return (
    <details open={open} className="group card shadow-none">
      <summary className="flex min-h-14 list-none items-center gap-3 px-4 [&::-webkit-details-marker]:hidden">
        <Icon name={course?.icon ?? "certificate"} className="size-5 text-stamp" />
        <span className="flex-1 font-semibold">
          {course?.name ?? "Other courses"}
          <span className="ml-2 text-xs font-normal text-ink-soft">
            {list.length} {list.length === 1 ? "course" : "courses"}
          </span>
        </span>
        <Icon name="down" className="size-5 text-stamp group-open:rotate-180" />
      </summary>
      <div className="border-t border-rule px-4 pb-4">
        <ul className="divide-y divide-rule text-sm">
          {list.map((p) => (
            <li key={p.name} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className="min-w-0 flex-1 basis-56">{p.name}</span>
              <span className="flex gap-1.5">
                <ModeChips modes={modesOf([p])} />
              </span>
            </li>
          ))}
        </ul>
        {href && (
          <Link href={href} className="btn-quiet mt-2">
            {course.name} details
          </Link>
        )}
      </div>
    </details>
  );
}
