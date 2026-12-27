import type { Metadata } from "next";
import Link from "next/link";
import { External, PageHead } from "@/components/page";
import { StatusHistory } from "@/components/status-history";
import { logoFor } from "@/data/catalog/logos";
import { getPublicStore } from "@/lib/store";
import type { StoryRow } from "@/lib/store/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our proof: what you get in writing",
  description: "What we give you in writing at each step, and confirmed admissions and placements published only with the student's consent.",
  alternates: { canonical: "/proof" },
};

const promises = [
  { step: "When you apply", gives: "An application number that you can check at any time" },
  { step: "After counselling", gives: "A written shortlist with full fees and official links for each option" },
  { step: "Before you decide", gives: "Our service fee and refund terms in writing" },
  { step: "When you pay a board or college", gives: "The payment goes to it directly, and it gives you the receipt" },
  { step: "When the form is submitted", gives: "A copy of the form and the board's or college's reference number" },
  { step: "Before you join a training", gives: "Its length, full fee, refund rule and placement terms in writing" },
  { step: "When admission is confirmed", gives: "The official confirmation, which you can check with the institution" },
];

const sources = [
  { slug: "nios", name: "NIOS", url: "https://www.nios.ac.in/", where: "NIOS website" },
  { slug: "bosse", name: "BOSSE", url: "https://bosse.ac.in/", where: "BOSSE website" },
  { slug: "indira-gandhi-national-open-university-ignou", name: "IGNOU", url: "https://www.ignou.ac.in/", where: "IGNOU website" },
];

async function loadStories(): Promise<StoryRow[]> {
  try {
    return await (await getPublicStore()).publishedStories();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function ProofPage() {
  const stories = await loadStories();
  return (
    <>
      <PageHead title="Proof you can hold on to">
        <p>Big numbers are easy to print. We would rather give you a paper trail for your own application.</p>
      </PageHead>

      <section className="wrap">
        <h2 className="text-2xl">What you get, and when</h2>
        <dl className="mt-6 divide-y divide-rule border-y border-rule">
          {promises.map((p) => (
            <div key={p.step} className="grid gap-x-8 py-4 md:grid-cols-[18rem_1fr]">
              <dt className="font-semibold">{p.step}</dt>
              <dd>{p.gives}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap mt-16">
        <h2 className="text-2xl">Check it with the institution, not with us</h2>
        <p className="mt-3 max-w-prose">Keep the reference number from your form. Use it on the official website or ask the institution directly.</p>
        <ul className="mt-7 grid gap-4 md:grid-cols-3">
          {sources.map((s) => (
            <li key={s.slug} className="card flex items-center gap-4 p-5">
              <img src={logoFor(s.slug)} alt="" width={72} height={72} loading="lazy" decoding="async" className="size-18 shrink-0 object-contain" />
              <div>
                <h3 className="text-lg">{s.name}</h3>
                <External href={s.url}>{s.where}</External>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-soft">We are not part of any of these institutions and have no tie-up with them.</p>
      </section>

      <section className="mt-20 bg-platform py-16">
        <div className="wrap">
          <h2 className="text-2xl">What your status page looks like</h2>
          <p className="mt-3 mb-10 max-w-prose">This is an example, not a real student.</p>
          <div className="max-w-3xl">
            <StatusHistory
              status="documents"
              events={[
                { status: "documents", note: "Class 12 marksheet checked. Two subjects can carry over. Please send your address proof.", createdAt: "2026-12-12T06:30:00Z" },
                { status: "counselling", note: "Compared NIOS and BOSSE by phone. Written shortlist sent by email.", createdAt: "2026-12-09T09:00:00Z" },
                { status: "received", note: null, createdAt: "2026-12-08T05:10:00Z" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="wrap mt-20">
        <h2 className="text-2xl">Confirmed admissions and placements</h2>
        {stories.length > 0 ? (
          <ul className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {stories.map((s) => (
              <li key={s.id} className="border-t-2 border-ink pt-4">
                <h3 className="text-lg">{s.studentName}</h3>
                <p>
                  From {s.fromPoint} to <b>{s.outcome}</b>, {s.year}
                </p>
                {s.quote && <blockquote className="mt-2 max-w-prose text-ink-soft">“{s.quote}”</blockquote>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 max-w-prose">
            We list an admission or a job here only after it is confirmed and the student agrees in writing. None are listed yet. We
            will not fill this space with stock photos or made-up reviews.
          </p>
        )}
        <p className="mt-10">
          <Link href="/verify" className="btn-quiet">
            See how to verify a college
          </Link>
        </p>
      </section>
    </>
  );
}
