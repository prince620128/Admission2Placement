import Link from "next/link";
import { courseFor } from "@/data/catalog/courses";
import { feesFor, rupees } from "@/data/catalog/fees";
import { initials, modesOf, programmesFor, type University } from "@/data/catalog/universities";
import { CompareButton } from "./compare";
import { Icon } from "./icon";

const modeName = { online: "Online", distance: "Distance" };

const badgeSize = { small: "size-12 text-xs", large: "size-18 text-lg md:size-22 md:text-xl" };

export function Badge({ name, size = "small" }: { name: string; size?: keyof typeof badgeSize }) {
  const short = initials(name);
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-md bg-ink font-bold text-board ${badgeSize[size]}`}>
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
  const fee = degree && feesFor(u.slug, course).find((f) => f.total);
  const href = degree ? `/university/${u.slug}/${degree.slug}` : `/university/${u.slug}`;
  return (
    <li className="card relative flex flex-col p-4 hover:border-stamp">
      <div className="flex gap-3">
        <Badge name={u.name} />
        <div className="min-w-0">
          <h3 className="text-sm leading-snug">
            <Link href={href} className="after:absolute after:inset-0 after:rounded-md hover:text-stamp">
              {u.name}
            </Link>
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-ink-soft">
            <Icon name="pin" className="size-3.5" />
            {u.state}
          </p>
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-1.5">
        <span className="chip bg-board-soft text-ink">
          {list.length} {degree ? degree.name : ""} {list.length === 1 ? "course" : "courses"}
        </span>
        <ModeChips modes={modesOf(list)} />
      </p>
      <p className="mt-2 text-xs text-ink-soft">
        {u.type}
        {fee && (
          <>
            {". "}
            <b className="font-semibold text-ink">{rupees(fee.total!)}</b> in total
          </>
        )}
      </p>
      <div className="relative z-1 mt-auto flex gap-2 pt-4">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="btn min-h-11 flex-1 px-3 text-xs">
          View details
        </Link>
        <CompareButton slug={u.slug} name={u.name} />
      </div>
    </li>
  );
}
