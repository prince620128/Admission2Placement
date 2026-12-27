import Link from "next/link";
import { courseFor } from "@/data/catalog/courses";
import { feesFor, rupees } from "@/data/catalog/fees";
import { initials, modesOf, programmesFor, type University } from "@/data/catalog/universities";
import { CompareButton } from "./compare";
import { Icon } from "./icon";

const modeName = { online: "Online", distance: "Distance" };

const badgeSize = { small: "size-12 text-xs", large: "size-18 text-lg md:size-22 md:text-xl" };

/** The badge colour says what kind of university it is. The words beside it say the same. */
const badgeColor: Record<string, string> = {
  "Central university": "bg-ink text-board",
  "Open university": "bg-management text-white",
  "State university": "bg-engineering text-white",
  "Deemed university": "bg-degrees text-white",
  "Private university": "bg-stamp text-white",
};

export function Badge({ name, type, size = "small" }: { name: string; type: string; size?: keyof typeof badgeSize }) {
  const short = initials(name);
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-md font-bold ${badgeColor[type]} ${badgeSize[size]}`}>
      <span className={short.length > 4 ? "text-[0.85em] tracking-tight" : undefined}>{short}</span>
    </span>
  );
}

export function ModeChips({ modes }: { modes: ("online" | "distance")[] }) {
  return modes.map((m) => (
    <span key={m} className="chip">
      {modeName[m]}
    </span>
  ));
}

export function UniversityCard({ university: u, course }: { university: University; course?: string }) {
  const list = programmesFor(u, course);
  const degree = course ? courseFor(list[0].course) : undefined;
  const totals = feesFor(u.slug, course).flatMap((f) => f.total ?? []);
  const levels = [...new Set(list.map((p) => p.level))].sort().reverse();
  const href = degree ? `/university/${u.slug}/${degree.slug}` : `/university/${u.slug}`;
  const facts = [
    [list.length === 1 ? "Course" : "Courses", list.length],
    totals.length ? ["Full fee from", rupees(Math.min(...totals))] : ["Level", levels.join(" and ")],
  ];
  return (
    <li className="card card-link relative flex flex-col p-5">
      <div className="flex gap-3.5">
        <Badge name={u.name} type={u.type} />
        <div className="min-w-0">
          <h3 className="text-[0.9375rem] leading-snug">
            <Link href={href} className="after:absolute after:inset-0 after:rounded-lg hover:text-stamp">
              {u.name}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-ink-soft">
            {u.type}, {u.state}
          </p>
        </div>
      </div>
      <p className="mt-4 mb-4 flex flex-wrap gap-1.5">
        {degree && <span className="chip bg-board-soft text-ink">{degree.name}</span>}
        <ModeChips modes={modesOf(list)} />
      </p>
      <dl className="mt-auto grid grid-cols-2 divide-x divide-rule rounded-md bg-mist py-3">
        {facts.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse px-3.5">
            <dt className="text-xs text-ink-soft">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="relative z-1 mt-4 flex items-center justify-between gap-2">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="flex min-h-11 flex-1 items-center gap-1 text-sm font-semibold text-stamp">
          View details
          <Icon name="right" className="size-4" />
        </Link>
        <CompareButton slug={u.slug} name={u.name} />
      </div>
    </li>
  );
}
