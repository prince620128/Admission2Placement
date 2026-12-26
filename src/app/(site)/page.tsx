import type { Metadata } from "next";
import Link from "next/link";
import { Banner } from "@/components/banner";
import { BoardTable } from "@/components/board-table";
import { CourseExplorer } from "@/components/course-explorer";
import { Icon } from "@/components/icon";
import { LeadForm } from "@/components/lead-form";
import { External, Faqs, SectionHead } from "@/components/page";
import { ToolTabs } from "@/components/tool-tabs";
import { UniversityCard } from "@/components/university-card";
import { courseCards } from "@/data/catalog/cards";
import { getUniversity, programmeCount, ugcSource, universities } from "@/data/catalog/universities";
import { siteFaqs } from "@/data/faqs";
import { checks, redFlags } from "@/data/verify";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Public open universities first: the lowest fees, and open to most students. */
const featured = [
  "indira-gandhi-national-open-university-ignou",
  "nalanda-open-university",
  "university-of-delhi",
  "jamia-millia-islamia",
  "aligarh-muslim-university",
  "lovely-professional-university",
  "amity-university-uttar-pradesh",
  "gla-university",
].flatMap((slug) => getUniversity(slug) ?? []);

const steps = [
  { title: "Tell us your last exam", text: "And what you want to study next. It takes three minutes." },
  { title: "Get a written shortlist", text: "Recognised options with full fees and official links." },
  { title: "Apply with us", text: "We check your documents and fill the form with you." },
  { title: "Follow each step", text: "Use your application number to see where things stand." },
];

const boardRows = ["mba", "bba", "mca", "bcom", "ma"].map((slug) => courseCards.flatMap((c) => c.courses).find((c) => c.slug === slug)!);

export default function Home() {
  return (
    <>
      <Banner labels={["Find a recognised university", "Finish Class 10 or 12", "Follow your admission"]}>
        <Slide
          main
          title="Compare universities that UGC recognises"
          text={`${universities.length} universities with online and distance courses for ${ugcSource.year}, taken from UGC's own list.`}
          actions={[["/suggest", "Find my university"], ["/universities", "Browse all"]]}
          tone="bg-platform"
        >
          <div className="rounded-lg bg-ink p-4 text-white shadow-pop md:p-5">
            <p className="flex justify-between border-b border-white/25 pb-2 text-xs text-board">
              <span>Course</span>
              <span>Universities</span>
            </p>
            <ul>
              {boardRows.map((c) => (
                <li key={c.slug} className="flex items-baseline justify-between gap-4 border-b border-white/15 py-2 last:border-0 md:py-2.5">
                  <span className="text-lg font-semibold md:text-xl">
                    {c.name} <span className="text-xs font-normal text-white/75 max-sm:hidden">{c.duration}</span>
                  </span>
                  <span className="text-lg font-bold text-board tabular-nums md:text-xl">{c.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </Slide>
        <Slide
          title="Failed 10th or 12th? Finish without starting over"
          text="NIOS and BOSSE can keep some of the subjects you already passed. See which board suits you."
          actions={[["/nios-vs-bosse", "Compare the boards"], ["/courses/class-12", "How Class 12 works"]]}
          tone="bg-board-soft"
        >
          <div className="card p-4 shadow-pop md:p-5">
            <p className="text-sm font-semibold">Class 12 marksheet</p>
            <p className="text-xs text-ink-soft">An example, not a real student</p>
            <ul className="mt-3 text-sm">
              {[
                ["English", "62", true],
                ["Economics", "48", true],
                ["Accountancy", "21", false],
                ["Business Studies", "24", false],
              ].map(([subject, marks, keep]) => (
                <li key={String(subject)} className="flex items-center gap-3 border-t border-rule py-2.5">
                  <span className="flex-1">{subject}</span>
                  <span className="tabular-nums">{marks}</span>
                  <span className={`chip w-24 justify-center ${keep ? "bg-done text-white" : "bg-board text-ink"}`}>{keep ? "Can carry" : "Take again"}</span>
                </li>
              ))}
            </ul>
          </div>
        </Slide>
        <Slide
          title="Check your admission like a train ticket"
          text="Every application gets a number. Enter it to see each step and its date, without calling anyone."
          actions={[["/track", "Check status"], ["/apply", "Start an application"]]}
          tone="bg-panel"
        >
          <div className="card overflow-hidden shadow-pop">
            <div className="border-b-2 border-dashed border-rule bg-board p-4">
              <p className="text-xs">Application number (example)</p>
              <p className="text-xl font-bold tracking-wider">A2P-0000EXAM</p>
            </div>
            <ol className="space-y-3 p-4 text-sm">
              {["Received", "Counselling done", "Documents checked", "Form submitted"].map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={`grid size-6 place-items-center rounded-full ${i < 3 ? "bg-done text-white" : "border-2 border-field"}`}>
                    {i < 3 && <Icon name="check" className="size-4" />}
                  </span>
                  <span className={i < 3 ? "font-medium" : "text-ink-soft"}>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </Slide>
      </Banner>

      <section className="wrap pt-12 md:pt-16">
        <SectionHead title="Explore courses" text="From Class 10 to MBA, MTech and medical." href="/courses" link="All courses" />
        <CourseExplorer categories={courseCards} start="ug" />
      </section>

      <section className="wrap pt-16 md:pt-20">
        <SectionHead title="How it works" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card p-5">
              <span aria-hidden="true" className="board inline-grid size-10 place-items-center text-lg font-bold">
                {i + 1}
              </span>
              <h3 className="mt-3">{s.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 bg-platform py-12 md:mt-20 md:py-16">
        <div className="wrap">
          <SectionHead title="Free tools" text="Use them without giving your number." />
          <ToolTabs />
        </div>
      </section>

      <section className="wrap pt-16 md:pt-20">
        <SectionHead
          title="Universities on the UGC list"
          text={
            <>
              {universities.length} universities and {programmeCount.toLocaleString("en-IN")} courses for the {ugcSource.session} session.{" "}
              <External href={ugcSource.url}>Source: UGC</External>, read on {ugcSource.checkedOn}.
            </>
          }
          href="/universities"
          link="See all universities"
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((u) => (
            <UniversityCard key={u.slug} university={u} />
          ))}
        </ul>
      </section>

      <section className="wrap pt-16 md:pt-20">
        <SectionHead
          title="Did not clear 10th or 12th?"
          text="NIOS and BOSSE are both on the October 2026 member list of COBSE, the council of Indian school boards."
          href="/nios-vs-bosse"
          link="Compare fees and dates"
        />
        <div className="card p-4 md:p-6">
          <BoardTable rows={5} />
        </div>
      </section>

      <section className="wrap grid gap-6 pt-16 md:pt-20 lg:grid-cols-2">
        <div className="card p-5 md:p-7">
          <h2 className="text-2xl">Check everything we tell you</h2>
          <ul className="mt-4 divide-y divide-rule text-sm">
            {checks.map((c) => (
              <li key={c.url} className="grid gap-x-6 py-3 sm:grid-cols-[1fr_12rem]">
                <span>{c.question}</span>
                <External href={c.url}>{c.where}</External>
              </li>
            ))}
          </ul>
          <Link href="/verify" className="btn-quiet mt-4">
            See how to check each one
          </Link>
        </div>
        <div className="rounded-md border border-error/40 bg-error/5 p-5 md:p-7">
          <h2 className="text-2xl">Walk away if anyone offers this</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {redFlags.map((flag) => (
              <li key={flag} className="flex gap-3">
                <Icon name="block" className="mt-0.5 size-5 text-error" />
                {flag}
              </li>
            ))}
          </ul>
          <Link href="/fake-universities" className="btn-quiet mt-5 bg-white">
            See UGC&apos;s fake list
          </Link>
        </div>
      </section>

      <section className="wrap grid gap-8 pt-16 md:pt-20 lg:grid-cols-[1fr_23rem] lg:gap-12">
        <div>
          <SectionHead title="Common questions" href="/faqs" link="All questions" />
          <Faqs items={[siteFaqs[0].items[0], siteFaqs[0].items[1], siteFaqs[1].items[2], siteFaqs[2].items[0], siteFaqs[3].items[1], siteFaqs[0].items[3]]} />
        </div>
        <LeadForm topic="an admission" />
      </section>
    </>
  );
}

function Slide({ title, text, actions, tone, main, children }: { title: string; text: string; actions: [string, string][]; tone: string; main?: boolean; children: React.ReactNode }) {
  const Heading = main ? "h1" : "h2";
  return (
    <div className={`h-full ${tone}`}>
      <div className="wrap grid items-center gap-7 pt-8 pb-18 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pt-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Heading className="max-w-[20ch] text-[1.75rem] leading-[1.18] font-bold sm:text-4xl lg:text-[2.75rem]">{title}</Heading>
          <p className="mt-4 max-w-[52ch] text-ink-soft md:text-lg">{text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {actions.map(([href, label], i) => (
              <Link key={href} href={href} className={`${i ? "btn-quiet bg-white" : "btn"} min-h-12 px-6`}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
