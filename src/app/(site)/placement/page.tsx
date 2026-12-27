import type { Metadata } from "next";
import { DM_Sans, Sora } from "next/font/google";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { LeadForm } from "@/components/lead-form";
import { Crumbs, Faqs, SectionHead, Ticks } from "@/components/page";
import { Panels } from "@/components/panels";
import { TrainingExplorer } from "@/components/training-explorer";
import { whatsappLink } from "@/config/site";
import { courses } from "@/data/catalog/courses";
import { fields, inWriting, packageParts, placementFaqs, stages } from "@/data/placement";
import { journey, phases, startingPoints, trainings, yourPart } from "@/data/trainings";

// This page has its own pair: a wide face for headings and a plain one for reading.
const heading = Sora({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const reading = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-reading", display: "swap" });

export const metadata: Metadata = {
  title: "Training and placement",
  description: "Training for the work you want and help to get placed, with admission, training and placement in one place. See what to get in writing before you pay.",
  alternates: { canonical: "/placement" },
};

export default function PlacementPage() {
  const [, , placement] = stages;
  return (
    <div className={`${heading.variable} ${reading.variable} font-[family-name:var(--font-reading)] [&_:is(h1,h2,h3)]:font-[family-name:var(--font-heading)] [&_:is(h1,h2)]:tracking-tight`}>
      <div className="overflow-hidden bg-ink text-white">
        <div className="wrap grid gap-x-12 gap-y-7 *:min-w-0 pt-5 max-lg:pb-8 lg:min-h-[26rem] lg:grid-cols-[1fr_1.1fr] lg:pt-0">
          <div className="lg:self-center lg:py-10">
            <div className="[&_*]:text-white/85!">
              <Crumbs items={[]} current="Training and placement" />
            </div>
            <h1 className="mt-4 max-w-[17ch] text-hero">
              Get trained. Get <span className="text-board">placed</span>.
            </h1>
            <p className="mt-4 max-w-[46ch] text-white/85 md:text-lg">{trainings.length} job trainings, a project you can show, and help with interviews. Start from any degree.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#training" className="btn-board md:min-h-12 md:px-7 md:text-base">
                See the trainings
              </a>
              <a href={whatsappLink("Hello, I want to know about training and placement.")} className="btn-light md:min-h-12 md:px-7 md:text-base">
                Message on WhatsApp
              </a>
            </div>
          </div>
          <Panels wide items={stages} />
        </div>
      </div>

      <section className="wrap band">
        <SectionHead title="Where are you starting from?" text="The right training depends on what you have done so far." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {startingPoints.map((p) => (
            <li key={p.name} className="card flex flex-col p-6">
              <span className="tile">
                <Icon name={p.icon} className="size-6" />
              </span>
              <h3 className="mt-5 text-lg leading-snug">{p.name}</h3>
              <p className="mt-2 mb-5 text-sm text-ink-soft">{p.text}</p>
              <p className="mt-auto border-t border-rule pt-4 text-sm">
                Look at <span className="font-semibold">{p.hint}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="wrap band">
          <SectionHead title="How the training works" text="Every training goes through the same three parts." />
          <ol className="grid gap-8 md:grid-cols-3">
            {phases.map((p, i) => (
              <li key={p.name} className="group relative">
                <span aria-hidden="true" className="absolute top-7 right-0 left-18 h-px bg-panel group-last:hidden max-md:hidden" />
                <span aria-hidden="true" className="grid size-14 place-items-center rounded-full border border-rule bg-white text-lg font-bold shadow-card">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg">{p.name}</h3>
                <p className="mt-1.5 max-w-[40ch] text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex items-start gap-4 rounded-xl bg-ink p-6 text-white md:items-center md:p-8">
            <Icon name="mic" className="size-8 shrink-0 text-board" />
            <div>
              <h3 className="text-lg">Speaking and interview practice</h3>
              <p className="mt-1 text-white/85">Skill gets you the interview. How you explain it gets you the job, so you practise that too.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="training" className="wrap band">
        <SectionHead title="Choose a training" text="Ask us for the length, fee and next batch of the one you like." />
        <TrainingExplorer />
      </section>

      <section className="bg-stamp text-white">
        <div className="wrap band">
          <h2 className="text-section">From the first call to the job</h2>
          <ol className="mt-9 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
            {journey.map((j, i) => (
              <li key={j.name}>
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-white font-bold text-stamp">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg">{j.name}</h3>
                <p className="mt-1">{j.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-xl bg-white p-6 text-ink md:p-8">
            <h3 className="text-xl">Your part in it</h3>
            <ul className="mt-5 grid gap-6 md:grid-cols-3">
              {yourPart.map((y) => (
                <li key={y.name}>
                  <p className="font-semibold">{y.name}</p>
                  <p className="mt-1 text-sm text-ink-soft">{y.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="wrap band grid items-start gap-12 lg:grid-cols-[1fr_24rem] lg:gap-14">
        <div className="space-y-14 *:min-w-0">
          <section id="fields">
            <h2 className="text-section">Which degree leads to which work</h2>
            <p className="mt-2 max-w-[64ch] text-ink-soft">Still choosing a course? Start from the job.</p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <li key={f.name} className="card flex gap-4 p-5">
                  <span className="tile">
                    <Icon name={f.icon} className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg leading-snug">{f.name}</h3>
                    <p className="mt-0.5 text-sm text-ink-soft">{f.roles}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {f.courses.map((slug) => (
                        <li key={slug}>
                          <Link href={`/courses/${slug}`} className="chip min-h-9 px-3 hover:bg-panel">
                            {courses.find((c) => c.slug === slug)!.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="placement">
            <h2 className="text-section">{placement.name}</h2>
            <p className="mt-2 max-w-[64ch] text-ink-soft">{placement.text}</p>
            <h3 className="mt-7 text-lg">What a yearly package is made of</h3>
            <p className="mt-1 max-w-[64ch] text-ink-soft">A package, or CTC, is what you cost the company in a year. It is more than what reaches your bank.</p>
            <dl className="mt-5 grid gap-x-8 border-t border-rule sm:grid-cols-2">
              {packageParts.map((p) => (
                <div key={p.name} className="border-b border-rule py-4">
                  <dt className="font-semibold">{p.name}</dt>
                  <dd className="text-sm text-ink-soft">{p.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-[64ch]">
              We publish a placement on{" "}
              <Link href="/proof" className="link">
                our proof page
              </Link>{" "}
              only after we have seen the joining letter and the student has agreed in writing.
            </p>
          </section>

          <section id="in-writing" className="rounded-xl bg-board-soft p-5 md:p-9">
            <h2 className="text-2xl">Get this in writing before you pay</h2>
            <p className="mt-2 mb-6 max-w-[60ch] text-ink-soft">Ask it of every training centre, and of us.</p>
            <Ticks items={inWriting} />
          </section>
        </div>
        <aside className="lg:sticky lg:top-24">
          <LeadForm topic="training and placement" title="Ask about training" />
        </aside>
      </div>

      <section id="faqs" className="wrap">
        <SectionHead title="Questions about training and jobs" />
        <Faqs items={placementFaqs} />
      </section>
    </div>
  );
}
