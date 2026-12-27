import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { LeadForm } from "@/components/lead-form";
import { Crumbs, Faqs, SectionHead, Ticks } from "@/components/page";
import { Panels } from "@/components/panels";
import { whatsappLink } from "@/config/site";
import { courses } from "@/data/catalog/courses";
import { fields, inWriting, packageParts, placementFaqs, stages } from "@/data/placement";

export const metadata: Metadata = {
  title: "Training and placement",
  description: "Training for the work you want and help to get placed, with admission, training and placement in one place. See what to get in writing before you pay.",
  alternates: { canonical: "/placement" },
};

export default function PlacementPage() {
  const [, training, placement] = stages;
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
            <p className="mt-4 max-w-[46ch] text-white/85 md:text-lg">Admission is the first half. We also train you for work and help you get the job.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#enquire" className="btn-board md:min-h-12 md:px-7 md:text-base">
                Ask about training
              </a>
              <a href={whatsappLink("Hello, I want to know about training and placement.")} className="btn-light md:min-h-12 md:px-7 md:text-base">
                Message on WhatsApp
              </a>
            </div>
          </div>
          <Panels wide items={stages} />
        </div>
      </div>

      <div className="wrap band grid items-start gap-12 lg:grid-cols-[1fr_24rem] lg:gap-14">
        <div className="space-y-14 *:min-w-0">
          <section id="training">
            <h2 className="text-section">{training.name}</h2>
            <p className="mt-2 max-w-[64ch] text-ink-soft">{training.text} Find your field here, then ask us which training is open for it.</p>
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
    </>
  );
}
