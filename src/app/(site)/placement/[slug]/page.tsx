import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrochureButton } from "@/components/brochure-button";
import { Icon } from "@/components/icon";
import { Crumbs, Ticks } from "@/components/page";
import { TrainingForm } from "@/components/training-form";
import { formatPhone, site } from "@/config/site";
import { mode, ourPart, payNote, phases, plans, tracks, trainings } from "@/data/trainings";

export const dynamicParams = false;

export function generateStaticParams() {
  return trainings.map((t) => ({ slug: t.slug }));
}

const find = (slug: string) => trainings.find((t) => t.slug === slug);

export async function generateMetadata({ params }: PageProps<"/placement/[slug]">): Promise<Metadata> {
  const t = find((await params).slug);
  if (!t) return {};
  return { title: `${t.name} training and placement`, description: `${t.text} ${t.months} months, online or classroom. See skills, roles, fee plans and what happens after the training.`, alternates: { canonical: `/placement/${t.slug}` } };
}

export default async function TrainingPage({ params }: PageProps<"/placement/[slug]">) {
  const t = find((await params).slug);
  if (!t) notFound();
  const track = tracks.find((x) => x.id === t.track)!;
  const facts = [
    { icon: "clock" as const, label: "Length", value: `${t.months} months` },
    { icon: "laptop" as const, label: "Classes", value: mode },
    { icon: "chart" as const, label: "Usual pay", value: `₹${t.pay} LPA` },
  ];
  const others = trainings.filter((x) => x.slug !== t.slug).sort((a, b) => Number(b.track === t.track) - Number(a.track === t.track)).slice(0, 4);
  return (
    <>
      <div className="bg-platform">
        <div className="wrap pt-5 pb-10 md:pb-14">
          <Crumbs items={[{ href: "/placement", name: "Training and placement" }]} current={t.name} />
          <p className="mt-6 flex items-center gap-2 font-semibold text-stamp">
            <Icon name={track.icon} className="size-5" />
            {track.name}
          </p>
          <h1 className="mt-2 text-hero">{t.name}</h1>
          <p className="mt-3 max-w-[56ch] text-ink-soft md:text-lg">{t.text}</p>
          <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
            {facts.map((f) => (
              <div key={f.label} className="flex gap-3">
                <Icon name={f.icon} className="mt-0.5 size-5 text-stamp" />
                <div>
                  <dt className="text-sm text-ink-soft">{f.label}</dt>
                  <dd className="font-semibold">{f.value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#enquire" className="btn no-print min-h-12 px-6">
              Ask about this training
            </a>
            <BrochureButton />
          </div>
        </div>
      </div>

      <div className="wrap band space-y-14">
        <div className="grid gap-12 md:grid-cols-2">
          <section>
            <h2 className="mb-5 text-2xl">What you learn</h2>
            <Ticks items={t.skills} />
          </section>
          <section>
            <h2 className="mb-5 text-2xl">Roles you can apply for</h2>
            <Ticks items={t.roles.split(", ").map((r) => r.charAt(0).toUpperCase() + r.slice(1))} />
            <p className="mt-5 text-sm text-ink-soft">{payNote}</p>
          </section>
        </div>
        <section>
          <h2 className="mb-6 text-2xl">How the training works</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {phases.map((p, i) => (
              <li key={p.name}>
                <h3 className="text-lg">
                  {i + 1}. {p.name}
                </h3>
                <p className="mt-1 text-ink-soft">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="mb-5 text-2xl">Fee plans</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((p) => (
              <li key={p.name} className="card p-5">
                <h3 className="text-lg">{p.name}</h3>
                <p className="text-sm text-ink-soft">{p.mode}</p>
                <p className="wide mt-3 text-2xl font-bold">{p.fee}</p>
              </li>
            ))}
          </ul>
          <Link href="/placement#fees" className="btn-quiet no-print mt-6">
            See when you pay
          </Link>
        </section>
        <section>
          <h2 className="mb-5 text-2xl">After the training</h2>
          <Ticks items={ourPart.map((o) => o.text)} />
          <p className="mt-6 hidden print:block">
            {site.name}. {site.phones.map(formatPhone).join(", ")}. {site.email}
          </p>
        </section>
        <section className="no-print">
          <h2 className="mb-5 text-2xl">Similar trainings</h2>
          <ul className="flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/placement/${o.slug}`} className="btn-quiet">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="no-print -mb-20 md:-mb-24 bg-ink">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-10 md:py-20">
          <TrainingForm training={t.name} />
        </div>
      </div>
    </>
  );
}
