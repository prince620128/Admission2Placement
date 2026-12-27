import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { courseCards } from "@/data/catalog/cards";
import { fakeSource, fakeUniversities } from "@/data/catalog/fake-universities";
import { feeRange, fees, rupees } from "@/data/catalog/fees";
import { logoFor } from "@/data/catalog/logos";
import { Carousel } from "./carousel";
import { Icon } from "./icon";

const fakeCount = fakeUniversities.reduce((n, s) => n + s.names.length, 0);
/** Names that sound real, one from each of these states. */
const fakeExamples = ["Uttar Pradesh", "Delhi", "Andhra Pradesh", "Karnataka"].flatMap((state) => {
  const names = fakeUniversities.find((s) => s.state === state)?.names ?? [];
  const [name] = [...names].sort((a, b) => a.length - b.length);
  return name ? [{ state, name: name.split(",")[0] }] : [];
});

const boardRows = ["mba", "mca", "bba", "bca", "bcom"].map((slug) => ({ ...courseCards.flatMap((c) => c.courses).find((c) => c.slug === slug)!, fee: feeRange(slug)?.min }));
const feesFrom = new Set(fees.map((f) => f.university)).size;

/** Stages of study, each a photo that opens its courses. The people are from free photos, so the names on them are stages, never people. */
const stages = [
  { photo: "exam", name: "Class 10", href: "/courses/class-10", at: "45% 50%" },
  { photo: "classroom", name: "Class 12", href: "/courses/class-12", at: "50% 20%" },
  { photo: "library", name: "Graduation", href: "/courses#ug", at: "50% 30%" },
  { photo: "laptop", name: "MBA and MCA", href: "/courses#pg", at: "50% 40%" },
  { photo: "counselling", name: "Not sure yet", href: "/suggest", at: "60% 50%" },
];

const accent = "text-board";

export function HomeSlides() {
  return (
    <Carousel
      label="Start here"
      slides={[
        {
          title: "From Class 10 to MBA, see every step first",
          body: (
            <Slide
              title={
                <>
                  From <span className={accent}>Class 10</span> to <span className={accent}>MBA</span>, see every step first.
                </>
              }
              text="Pick your last exam. You see which courses are open to you, how long they take and what comes after."
              href="/route-map"
              link="See my route"
            >
              <Stages />
            </Slide>
          ),
        },
        {
          title: "Failed 10th or 12th? Keep the subjects you passed",
          body: (
            <Slide
              title={
                <>
                  Failed 10th or 12th? <span className={accent}>Keep the subjects</span> you passed.
                </>
              }
              text="Two open boards let you carry passed subjects over, so you sit only the rest. Enter your marks and see your plan."
              href="/pass-planner"
              link="Check my marks"
            >
              <Boards />
            </Slide>
          ),
        },
        {
          title: "Know the full fee before you choose",
          body: (
            <Slide
              title={
                <>
                  Know the <span className={accent}>full fee</span> before you choose.
                </>
              }
              text={`We read course fees on the official pages of ${feesFrom} universities and put them side by side.`}
              href="/universities?sort=fee"
              link="Compare universities"
            >
              <StationBoard />
            </Slide>
          ),
        },
        {
          title: "Never pay a fake university",
          body: (
            <Slide
              title={
                <>
                  Never pay a <span className={accent}>fake university</span>.
                </>
              }
              text={`UGC names ${fakeCount} of them, as on ${fakeSource.asOn}. Many sound real, so check the name before you send money.`}
              href="/fake-universities"
              link="See the full list"
            >
              <FakeNames />
            </Slide>
          ),
        },
      ]}
    />
  );
}

function Slide({ title, text, href, link, children }: { title: ReactNode; text: string; href: string; link: string; children: ReactNode }) {
  return (
    <div className="wrap grid h-full gap-x-12 gap-y-6 *:min-w-0 pt-7 max-lg:grid-rows-[auto_1fr] max-lg:pb-7 lg:min-h-[27rem] lg:grid-cols-[1fr_1.1fr] lg:pt-0">
      <div className="lg:self-center lg:py-12">
        <p className="max-w-[19ch] text-hero font-bold text-balance">{title}</p>
        <p className="mt-3 max-w-[46ch] text-white/85 max-sm:text-sm md:mt-4 md:text-lg">{text}</p>
        <Link href={href} className="btn-board mt-5 md:mt-6 md:min-h-12 md:px-7 md:text-base">
          {link}
        </Link>
      </div>
      {children}
    </div>
  );
}

function Stages() {
  return (
    <ul className="flex h-full min-h-52 gap-1.5 px-3 sm:min-h-72 lg:px-7">
      {stages.map((s, i) => (
        <li key={s.photo} className={`relative min-w-0 flex-1 -skew-x-6 overflow-hidden bg-stamp-dark transition-[flex-grow] duration-300 focus-within:grow-[1.9] hover:grow-[1.9] motion-reduce:transition-none ${i % 2 ? "max-sm:hidden" : ""}`}>
          <img
            src={`/photos/${s.photo}-panel.webp`}
            alt=""
            width={560}
            height={853}
            loading={i % 2 ? "lazy" : "eager"}
            decoding="async"
            style={{ objectPosition: s.at }}
            className="absolute inset-y-0 -left-8 h-full w-[calc(100%+4rem)] max-w-none skew-x-6 object-cover"
          />
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-ink/90 to-transparent" />
          <Link href={s.href} className="absolute inset-0 flex justify-end pt-4 pr-2 text-sm font-semibold tracking-wide focus-visible:-outline-offset-4 focus-visible:outline-board sm:text-base">
            <span className="rotate-180 text-right [writing-mode:vertical-rl]">{s.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Boards() {
  return (
    <ul className="grid grid-cols-2 gap-3 self-center sm:gap-5 lg:py-12">
      {[
        { id: "nios", name: "NIOS", keep: 2, note: "Set up by the Government of India" },
        { id: "bosse", name: "BOSSE", keep: 4, note: "Set up by a Sikkim state law" },
      ].map((b) => (
        <li key={b.id} className="flex flex-col items-center rounded-lg bg-white p-4 text-center text-ink sm:p-7">
          <img src={logoFor(b.id)} alt="" width={96} height={96} decoding="async" className="size-16 object-contain sm:size-24" />
          <span className="mt-3 text-lg font-semibold sm:text-xl">{b.name}</span>
          <span className="text-ink-soft max-sm:hidden sm:text-sm">{b.note}</span>
          <span className="mt-3 w-full rounded-md bg-board-soft px-2 py-2 sm:mt-4 sm:py-3">
            <span className="block text-3xl font-bold text-stamp">{b.keep}</span>
            <span className="block text-xs text-balance sm:text-sm">passed subjects at most</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The courses people ask for most, laid out like the board at a railway station. */
function StationBoard() {
  const columns = "grid grid-cols-[1fr_5.75rem_6rem] items-baseline gap-x-2 sm:grid-cols-[1fr_7rem_8rem]";
  return (
    <div className="self-center rounded-xl border border-white/15 bg-white/8 p-4 sm:p-6 lg:my-10">
      <p aria-hidden="true" className={`${columns} border-b-2 border-board/70 pb-2.5 text-xs text-white/85`}>
        <span>Course</span>
        <span className="text-right">Universities</span>
        <span className="text-right">Full fee from</span>
      </p>
      <ul>
        {boardRows.map((c, i) => (
          <li key={c.slug} style={{ "--row": i } as CSSProperties} className="border-b border-white/12 max-sm:nth-[n+4]:hidden">
            <Link href={`/universities?course=${c.code}`} className={`${columns} -mx-2 rounded-sm px-2 py-2.5 hover:bg-white/10 focus-visible:outline-board`}>
              <span className="text-lg font-semibold">{c.name}</span>
              <span className="flap text-right text-lg font-semibold text-board tabular-nums">
                {c.count}
                <span className="sr-only"> universities</span>
              </span>
              <span className="flap text-right font-medium tabular-nums">
                {c.fee ? (
                  <>
                    <span className="sr-only">, full fee from </span>
                    {rupees(c.fee)}
                  </>
                ) : (
                  "Ask"
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-white/80">The lowest full-course fee we read. Exam and registration charges can be extra.</p>
    </div>
  );
}

function FakeNames() {
  return (
    <div className="self-center rounded-xl bg-white p-4 text-ink sm:p-6 lg:my-10">
      <p className="text-sm font-semibold">On UGC&apos;s fake list</p>
      <ul className="mt-2 divide-y divide-rule">
        {fakeExamples.map((f) => (
          <li key={f.name} className="flex items-center gap-3 py-3 max-sm:nth-3:border-0 max-sm:nth-[n+4]:hidden">
            <Icon name="block" className="size-5 text-error" />
            <span className="min-w-0">
              <span className="block text-sm leading-snug font-medium sm:text-base">{f.name}</span>
              <span className="block text-xs text-ink-soft">{f.state}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
