import Link from "next/link";
import { courseFor } from "@/data/catalog/courses";
import { feesFor, rupees } from "@/data/catalog/fees";
import { logoFor, wideLogoFor } from "@/data/catalog/logos";
import { initials, modesOf, programmesFor, type University } from "@/data/catalog/universities";
import { CompareButton } from "./compare";
import { Icon } from "./icon";

const modeName = { online: "Online", distance: "Distance" };

const badgeSize = { small: "size-14 text-sm", large: "size-22 text-xl md:size-26 md:text-2xl" };

const logoSize = { small: "size-14", large: "size-22 md:size-26" };

/** The badge colour says what kind of university it is. The words beside it say the same. */
const badgeColor: Record<string, string> = {
  "Central university": "bg-board text-ink",
  "Open university": "bg-management text-white",
  "State university": "bg-engineering text-white",
  "Deemed university": "bg-school text-white",
  "Private university": "bg-stamp text-white",
};

/** The university's own logo, or its initials when we do not have the logo. The name always stands beside it. */
export function Badge({ university: { slug, name, type }, size = "small" }: { university: Pick<University, "slug" | "name" | "type">; size?: keyof typeof badgeSize }) {
  const wide = size === "large" ? wideLogoFor(slug) : undefined;
  const logo = wide ?? logoFor(slug);
  if (logo)
    return (
      <span className={`flex shrink-0 items-center justify-center rounded-md border border-panel bg-white ${wide ? "h-22 max-w-72 px-4 md:h-26" : `p-1.5 ${logoSize[size]}`}`}>
        <img src={logo} alt="" loading={size === "large" ? "eager" : "lazy"} decoding="async" className={wide ? "max-h-14 max-w-full object-contain md:max-h-18" : "size-full min-h-0 object-contain"} />
      </span>
    );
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
        <Badge university={u} />
        <div className="min-w-0">
          <h3 className="text-base leading-snug">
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
      <dl className="mt-auto grid grid-cols-2 divide-x divide-rule rounded-md bg-mist py-3 lg:max-xl:grid-cols-[auto_1fr] lg:max-xl:*:px-2.5">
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
