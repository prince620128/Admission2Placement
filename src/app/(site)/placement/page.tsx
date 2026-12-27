import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { FeePlans } from "@/components/fee-plans";
import { Crumbs, JsonLd, SectionHead, Ticks } from "@/components/page";
import { Panels } from "@/components/panels";
import { TrainingForm } from "@/components/training-form";
import { TrainingExplorer } from "@/components/training-explorer";
import { formatPhone, site, whatsappLink } from "@/config/site";
import { courses } from "@/data/catalog/courses";
import { fields, inWriting, packageParts, stages } from "@/data/placement";
import { joiningFaqs, journey, ourPart, phases, startingPoints, trainings, yourPart } from "@/data/trainings";

export const metadata: Metadata = {
  title: "Training and placement",
  description: "Training for the work you want and help to get placed, with admission, training and placement in one place. See what to get in writing before you pay.",
  alternates: { canonical: "/placement" },
};

export default function PlacementPage() {
  const [, , placement] = stages;
  return (
    <>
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
        <SectionHead title="Choose a training" text={`${trainings.length} trainings in 6 fields. Each runs for 3 to 4 months, online or in a classroom.`} />
        <TrainingExplorer />
      </section>

      <section className="bg-mist">
        <div className="wrap band">
          <SectionHead title="From first call to offer letter" />
          <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {journey.map((j, i) => (
              <li key={j.name} className="group relative">
                <span aria-hidden="true" className="absolute top-6 right-0 left-16 h-px bg-panel group-last:hidden max-lg:hidden" />
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-full border border-rule bg-white font-bold group-last:border-stamp group-last:bg-stamp group-last:text-white group-last:shadow-lift">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg">{j.name}</h3>
                <p className="mt-1.5 text-ink-soft">{j.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <section className="rounded-xl bg-board-soft p-6 md:p-9">
              <h2 className="text-2xl">A promise from both sides</h2>
              <p className="mt-2 text-ink-soft">We stay with you until you are placed. You do three things.</p>
              <ul className="mt-6 space-y-5">
                {yourPart.map((y) => (
                  <li key={y.name} className="flex gap-4">
                    <Icon name={y.icon} className="mt-0.5 size-6 text-done" />
                    <div>
                      <h3 className="text-base">{y.name}</h3>
                      <p className="text-ink-soft">{y.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-xl border border-board bg-white p-6 md:p-9">
              <h2 className="text-2xl">What if I am not placed?</h2>
              <p className="mt-2 text-ink-soft">You get this in writing before you pay.</p>
              <ul className="mt-6 space-y-5">
                {ourPart.map((o) => (
                  <li key={o.name} className="flex gap-4">
                    <Icon name="shield" className="mt-0.5 size-6 text-stamp" />
                    <div>
                      <h3 className="text-base">{o.name}</h3>
                      <p className="text-ink-soft">{o.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/refunds" className="mt-6 inline-flex min-h-11 items-center gap-1 font-semibold text-stamp hover:underline">
                Read the refund policy
                <Icon name="right" className="size-4" />
              </Link>
            </section>
          </div>
        </div>
      </section>

      <section id="fees" className="wrap band">
        <SectionHead title="Choose how you study and pay" text="The training is the same in every plan. The way you attend and the way you pay are different." />
        <FeePlans />
        <p className="mt-6 max-w-[80ch] text-ink-soft">These fees are for the training. Any other charge, including one for placement, must be written in your agreement before you pay.</p>
      </section>

      <section className="bg-mist">
        <div className="wrap band">
          <SectionHead title="Next batches and a free demo class" text="Sit in on a real class online first. We send the date, time and link on WhatsApp." />
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="card flex flex-col p-6 md:p-8">
              <div className="flex gap-5">
                <span className="tile">
                  <Icon name="clock" className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl">New batches every month</h3>
                  <p className="mt-1.5 text-ink-soft">Weekday and weekend batches, online and in a classroom. Ask us for this month&apos;s dates.</p>
                </div>
              </div>
              <div className="mt-6">
                <a href={whatsappLink("Hello, please send me the dates of the next training batches.")} className="btn min-h-12 px-6">
                  Get batch dates
                </a>
              </div>
            </div>
            <div className="rounded-lg bg-ink p-6 text-white md:p-8">
              <h3 className="text-xl">Free live demo class</h3>
              <p className="mt-1.5 text-white/85">See how we teach before you decide.</p>
              <a href={whatsappLink("Hello, I want a seat in the free demo class.")} className="btn-board mt-6 min-h-12 px-6">
                Save my free seat
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap band space-y-14 *:min-w-0">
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

      <section id="faqs" className="bg-board-soft">
        <div className="wrap band">
          <h2 className="mb-8 text-center text-section">Questions people ask before joining</h2>
          <div className="mx-auto max-w-4xl space-y-4">
            {joiningFaqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group card">
                <summary className="flex min-h-16 list-none items-center justify-between gap-4 px-5 py-4 font-semibold md:px-8 md:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-mist group-open:rotate-45 group-open:bg-stamp group-open:text-white">
                    <Icon name="plus" className="size-5" />
                  </span>
                </summary>
                <p className="px-5 pb-6 text-ink-soft md:px-8">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: joiningFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      </section>

      <section className="-mb-20 md:-mb-24 bg-ink text-white">
        <div className="wrap band grid items-start gap-10 *:min-w-0 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="max-w-[14ch] text-hero">Speak with a career counsellor</h2>
            <p className="mt-4 max-w-[40ch] text-white/85 md:text-lg">Leave your number and we will call at the time you choose. The call is free.</p>
            <ul className="mt-7 space-y-2 text-lg font-medium">
              {site.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:+91${p}`} className="flex min-h-11 items-center gap-3 hover:underline">
                    <Icon name="phone" className="size-6 text-board" />
                    {formatPhone(p)}
                  </a>
                </li>
              ))}
              <li>
                <a href={whatsappLink("Hello, I want to know about training and placement.")} className="flex min-h-11 items-center gap-3 hover:underline">
                  <Icon name="chat" className="size-6 text-board" />
                  WhatsApp a counsellor
                </a>
              </li>
            </ul>
          </div>
          <TrainingForm />
        </div>
      </section>
    </>
  );
}
