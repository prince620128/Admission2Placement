import type { Metadata } from "next";
import Link from "next/link";
import { BoardTable } from "@/components/board-table";
import { CourseExplorer } from "@/components/course-explorer";
import { HomeSlides } from "@/components/home-slides";
import { Icon, type IconId } from "@/components/icon";
import { LeadForm } from "@/components/lead-form";
import { LogoWall } from "@/components/logo-wall";
import { External, Faqs, SectionHead } from "@/components/page";
import { Photo } from "@/components/photo";
import { Search } from "@/components/search";
import { ToolTabs } from "@/components/tool-tabs";
import { UniversityCard } from "@/components/university-card";
import { courseCards } from "@/data/catalog/cards";
import { fees } from "@/data/catalog/fees";
import { getUniversity, programmeCount, ugcSource, universities } from "@/data/catalog/universities";
import { siteFaqs } from "@/data/faqs";
import { stages } from "@/data/placement";
import { checks, redFlags } from "@/data/verify";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Universities whose fees we have read, with the two public ones first. */
const featured = [
  "indira-gandhi-national-open-university-ignou",
  "university-of-delhi",
  "sikkim-manipal-university",
  "lovely-professional-university",
  "amity-university-uttar-pradesh",
  "manipal-university-jaipur",
  "chandigarh-university",
  "narsee-monjee-institute-of-management-studies-nmims",
].flatMap((slug) => getUniversity(slug) ?? []);

const starts: { href: string; icon: IconId; title: string; text: string }[] = [
  { href: "/pass-planner", icon: "school", title: "10th or 12th not cleared", text: "See which subjects you can keep." },
  { href: "/courses#ug", icon: "certificate", title: "12th done", text: "BBA, BCA, BCom, BTech and more." },
  { href: "/courses#pg", icon: "briefcase", title: "Graduate", text: "MBA, MCA and more, while you work." },
  { href: "/placement", icon: "people", title: "Looking for a job", text: "Training and placement help." },
];

const steps = [
  { title: "Tell us your last exam", text: "And what you want to study next. It takes three minutes." },
  { title: "Get a written shortlist", text: "Recognised options with full fees and official links." },
  { title: "Apply with us", text: "We check your documents and fill the form with you." },
  { title: "Follow each step", text: "Use your application number to see where things stand." },
];

const feesFrom = new Set(fees.map((f) => f.university)).size;

export default function Home() {
  return (
    <>
      <HomeSlides />

      <section className="wrap pt-5 md:pt-8">
        <div className="flex items-center justify-between gap-10">
          <div>
            <h1 className="text-section text-stamp">Find a university that UGC recognises</h1>
            <p className="mt-2 max-w-[70ch]">
              {universities.length} universities and {programmeCount.toLocaleString("en-IN")} online and distance courses, all on UGC&apos;s official list for <span className="whitespace-nowrap">{ugcSource.year}</span>.
            </p>
          </div>
          <Link href="/universities" className="btn min-h-12 shrink-0 px-7 max-lg:hidden md:text-base">
            See all universities
          </Link>
        </div>
        <div className="mt-6">
          <Search large />
          <ul aria-label="Examples" className="mt-4 flex flex-wrap gap-2">
            {[["/universities?course=mba&mode=online&max=200000", "Online MBA under 2 lakh"], ["/pass-planner?class=12", "Failed 12th"], ["/universities?course=bca&sort=fee", "BCA, lowest fee first"], ["/fake-universities", "Fake universities"]].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-10 items-center rounded-full border border-panel bg-white px-4 text-sm font-medium hover:border-stamp hover:text-stamp">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <h2 className="sr-only">Start from where you are</h2>
        <ul className="mt-9 grid gap-x-6 gap-y-5 sm:grid-cols-2 md:mt-12 xl:grid-cols-4">
          {starts.map((s) => (
            <li key={s.href} className="group relative flex items-center gap-4">
              <span className="grid size-15 shrink-0 place-items-center rounded-full border-2 border-board bg-platform text-stamp group-hover:border-stamp group-hover:bg-stamp group-hover:text-white">
                <Icon name={s.icon} className="size-7" />
              </span>
              <span className="min-w-0">
                <Link href={s.href} className="font-semibold after:absolute after:inset-0 after:rounded-lg group-hover:text-stamp">
                  {s.title}
                </Link>
                <span className="block text-sm text-ink-soft">{s.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap band">
        <SectionHead title="Explore courses" text="From Class 10 to MBA, MTech and medical." href="/courses" link="All courses" />
        <CourseExplorer categories={courseCards} start="ug" />
      </section>

      <JobPath />

      <section className="wrap band">
        <SectionHead title="Boards and universities you can choose" text="Open one to see its courses, rules and fees. A logo here helps you find the name. It does not mean a tie-up." />
        <LogoWall />
      </section>

      <section className="band bg-mist">
        <div className="wrap">
          <SectionHead
            title="Universities with checked fees"
            text={
              <>
                We read {fees.length} fees on the official sites of {feesFrom} universities. All {universities.length} are on the{" "}
                <External href={ugcSource.url}>UGC list</External>, read on {ugcSource.checkedOn}.
              </>
            }
            href="/universities"
            link="See all universities"
          />
          <ul className="grid gap-4 max-sm:[&>:nth-child(n+5)]:hidden sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((u) => (
              <UniversityCard key={u.slug} university={u} />
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap band">
        <SectionHead title="How it works" text="Four stops from your last exam to your admission. Training and placement come next." />
        <ol className="grid gap-y-8 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="group relative flex gap-5 lg:block lg:pr-8">
              <span aria-hidden="true" className="absolute top-11 -bottom-8 left-5 w-1 bg-done group-last:hidden lg:top-5 lg:right-0 lg:bottom-auto lg:left-11 lg:h-1 lg:w-auto" />
              <span aria-hidden="true" className="relative grid size-11 shrink-0 place-items-center rounded-full border-4 border-done bg-white font-bold group-last:border-board group-last:bg-board">
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <h3 className="text-lg">{s.title}</h3>
                <p className="mt-1 text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap">
        <div className="grid gap-8 rounded-xl bg-board-soft *:min-w-0 p-5 md:p-10 lg:grid-cols-[1fr_1.7fr] lg:gap-12 lg:p-12">
          <div>
            <h2 className="text-section">Did not clear 10th or 12th?</h2>
            <p className="mt-3 text-ink-soft">
              You do not have to start over. NIOS and BOSSE are both on the October 2026 member list of COBSE, the council of Indian school boards.
            </p>
            <Photo id="exam" sizes="(min-width: 64rem) 24rem, 100vw" className="mt-6 h-52 w-full rounded-lg" />
            <Marksheet />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pass-planner" className="btn">
                Check my marks
              </Link>
              <Link href="/nios-vs-bosse" className="btn-quiet bg-white">
                Compare the boards
              </Link>
            </div>
          </div>
          <div className="card p-4 md:p-7">
            <BoardTable rows={7} />
          </div>
        </div>
      </section>

      <section className="wrap band">
        <SectionHead title="Free tools" text="Use them without giving your number." />
        <ToolTabs />
      </section>

      <section className="band bg-mist">
        <div className="wrap grid gap-5 lg:grid-cols-2">
          <div className="card p-6 md:p-9">
            <h2 className="text-2xl">Check everything we tell you</h2>
            <ul className="mt-5 divide-y divide-rule text-sm">
              {checks.map((c) => (
                <li key={c.url} className="grid gap-x-6 py-3.5 sm:grid-cols-[1fr_12rem]">
                  <span>{c.question}</span>
                  <External href={c.url}>{c.where}</External>
                </li>
              ))}
            </ul>
            <Link href="/verify" className="btn-quiet mt-5">
              See how to check each one
            </Link>
          </div>
          <div className="card p-6 md:p-9">
            <h2 className="text-2xl">Say no if anyone offers this</h2>
            <ul className="mt-6 space-y-4 text-sm">
              {redFlags.map((flag) => (
                <li key={flag} className="flex gap-3">
                  <Icon name="block" className="mt-0.5 size-5 text-error" />
                  {flag}
                </li>
              ))}
            </ul>
            <Link href="/fake-universities" className="btn-quiet mt-7">
              See UGC&apos;s fake list
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap band grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-14">
        <div>
          <SectionHead title="Common questions" href="/faqs" link="All questions" />
          <Faqs items={[siteFaqs[0].items[0], siteFaqs[0].items[4], siteFaqs[0].items[1], siteFaqs[1].items[2], siteFaqs[2].items[0], siteFaqs[3].items[1], siteFaqs[0].items[3]]} />
        </div>
        <LeadForm topic="an admission" />
      </section>

      <section className="wrap">
        <div className="grid items-center gap-8 rounded-xl bg-ink p-6 text-white md:p-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <h2 className="max-w-[20ch] text-section">Follow your admission like a train ticket</h2>
            <p className="mt-3 max-w-[52ch] text-white/85">Apply in about three minutes. You get a number that shows each step and its date, without calling anyone.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/apply" className="btn-board">
                Start an application
              </Link>
              <Link href="/track" className="btn-light">
                Check status
              </Link>
            </div>
          </div>
          <Ticket />
        </div>
      </section>
    </>
  );
}

/** What happens after admission, as the next stations on the same line. */
function JobPath() {
  return (
    <section className="bg-stamp text-white">
      <div className="wrap band grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="max-w-[18ch] text-section">From admission to your first job</h2>
          <p className="mt-3 max-w-[50ch] md:text-lg">A degree alone does not get you hired. After admission we train you for work and help you get placed.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/placement" className="btn-board">
              Training and placement
            </Link>
            <Link href="/placement#enquire" className="btn-light">
              Request a call
            </Link>
          </div>
        </div>
        <ol>
          {stages.map((s, i) => (
            <li key={s.id} className="group relative flex gap-5 pb-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-11 bottom-0 left-5 w-1 bg-white/40 group-last:hidden" />
              <span aria-hidden="true" className="relative grid size-11 shrink-0 place-items-center rounded-full border-4 border-white bg-stamp font-bold group-last:border-board group-last:bg-board group-last:text-ink">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl">
                  <Link href={s.href} className="hover:underline">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-0.5 max-w-[48ch]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Marksheet() {
  return (
    <div className="mt-5 rounded-lg bg-white p-4 shadow-card max-[22rem]:p-3">
      <p className="text-sm font-semibold">Class 12 marksheet</p>
      <p className="text-xs text-ink-soft">An example, not a real student</p>
      <ul className="mt-3 text-sm">
        {[
          ["English", "62", true],
          ["Economics", "48", true],
          ["Accountancy", "21", false],
        ].map(([subject, marks, keep]) => (
          <li key={String(subject)} className="flex items-center gap-2 border-t border-rule py-2.5 sm:gap-3">
            <span className="flex-1">{subject}</span>
            <span className="tabular-nums">{marks}</span>
            <span className={`chip w-24 justify-center ${keep ? "bg-done text-white" : "bg-board text-ink"}`}>{keep ? "Keep marks" : "Take again"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Ticket() {
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-lg bg-white text-ink">
      <div className="border-b-2 border-dashed border-field bg-board p-4">
        <p className="text-xs">Application number (example)</p>
        <p className="text-xl font-bold tracking-wider">A2P-0000EXAM</p>
      </div>
      <ol className="space-y-3 p-5 text-sm">
        {["Received", "Counselling done", "Documents checked", "Form submitted"].map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className={`grid size-6 place-items-center rounded-full ${i < 3 ? "bg-done text-white" : "border-2 border-field"}`}>{i < 3 && <Icon name="check" className="size-4" />}</span>
            <span className={i < 3 ? "font-medium" : "text-ink-soft"}>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
