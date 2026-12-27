import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { courseCards } from "@/data/catalog/cards";
import { fakeSource, fakeUniversities } from "@/data/catalog/fake-universities";
import { feeRange, fees, rupees } from "@/data/catalog/fees";
import { logoFor } from "@/data/catalog/logos";
import { stages } from "@/data/placement";
import { Carousel } from "./carousel";
import { Icon } from "./icon";
import { Panels, type Panel } from "./panels";

const fakeCount = fakeUniversities.reduce((n, s) => n + s.names.length, 0);
/** Names that sound real, one from each of these states. */
const fakeExamples = ["Uttar Pradesh", "Delhi", "Andhra Pradesh", "Karnataka"].flatMap((state) => {
  const names = fakeUniversities.find((s) => s.state === state)?.names ?? [];
  const [name] = [...names].sort((a, b) => a.length - b.length);
  return name ? [{ state, name: name.split(",")[0] }] : [];
});

const boardRows = ["mba", "mca", "bba", "bca", "bcom"].map((slug) => ({ ...courseCards.flatMap((c) => c.courses).find((c) => c.slug === slug)!, fee: feeRange(slug)?.min }));
const feesFrom = new Set(fees.map((f) => f.university)).size;

/** Stages of study, each a photo that opens its courses. */
const studies: Panel[] = [
  { photo: "exam", name: "Class 10", href: "/courses/class-10", at: "45% 50%" },
  { photo: "classroom", name: "Class 12", href: "/courses/class-12", at: "50% 20%" },
  { photo: "library", name: "Graduation", href: "/courses#ug", at: "50% 30%" },
  { photo: "laptop", name: "MBA and MCA", href: "/courses#pg", at: "50% 40%" },
  { photo: "counselling", name: "Not sure yet", href: "/suggest", at: "30% 85%" },
];

const accent = "text-board";

export function HomeSlides() {
  return (
    <Carousel
      label="Start here"
      slides={[
        {
          title: "Admission, training and placement",
          body: (
            <Slide
              title={
                <>
                  Admission, training and <span className={accent}>placement</span>.
                </>
              }
              text="All three in one place. Join the right course, get trained for the work you want, and get placed with our help."
              href="/placement"
              link="Training and placement"
            >
              <Panels wide items={stages} />
            </Slide>
          ),
        },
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
              <Panels items={studies} />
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

/** On wide screens every slide is a banner of 1920 by 420, and the words grow with it. Below that the slide is as tall as its content. */
function Slide({ title, text, href, link, children }: { title: ReactNode; text: string; href: string; link: string; children: ReactNode }) {
  return (
    <div className="mx-auto grid h-full w-full gap-x-10 gap-y-6 px-5 *:min-w-0 max-lg:grid-rows-[auto_1fr] max-lg:py-7 sm:px-10 lg:aspect-[1920/420] lg:grid-cols-[1fr_1.05fr] lg:px-[6vw]">
      <div className="lg:self-center">
        <p className="max-w-[27ch] text-hero font-bold text-balance lg:text-[2.75vw] lg:leading-[1.2]">{title}</p>
        <p className="mt-3 max-w-[52ch] text-white/85 max-sm:text-sm lg:mt-[0.8vw] lg:text-[max(0.875rem,1.2vw)] lg:leading-normal">{text}</p>
        <Link href={href} className="btn-board mt-5 lg:mt-[1.4vw] lg:px-6 2xl:min-h-13 2xl:px-8 2xl:text-lg">
          {link}
        </Link>
      </div>
      {children}
    </div>
  );
}

function Boards() {
  return (
    <ul className="grid grid-cols-2 gap-3 self-center sm:gap-5">
      {[
        { id: "nios", name: "NIOS", keep: 2, note: "Set up by the Government of India" },
        { id: "bosse", name: "BOSSE", keep: 4, note: "Set up by a Sikkim state law" },
      ].map((b) => (
        <li key={b.id} className="flex flex-col items-center rounded-lg bg-white p-4 text-center text-ink sm:p-7 lg:grid lg:grid-cols-[auto_1fr] lg:items-center lg:gap-x-4 lg:p-4 lg:text-left xl:p-5">
          <img src={logoFor(b.id)} alt="" width={96} height={96} decoding="async" className="size-16 object-contain sm:size-24 lg:row-span-2 lg:size-14 xl:size-16" />
          <span className="mt-3 text-lg font-semibold sm:text-xl lg:mt-0 lg:self-end">{b.name}</span>
          <span className="text-ink-soft max-sm:hidden sm:text-sm lg:self-start lg:text-xs lg:leading-snug">{b.note}</span>
          <span className="mt-3 w-full rounded-md bg-board-soft px-2 py-2 sm:mt-4 sm:py-3 lg:col-span-2 lg:mt-3 lg:flex lg:items-center lg:gap-3 lg:px-3 lg:py-1.5">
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
    <div className="self-center rounded-xl border border-white/15 bg-white/8 p-4 sm:p-6 lg:px-5 lg:py-3">
      <p aria-hidden="true" className={`${columns} border-b-2 border-board/70 pb-2.5 lg:pb-1.5 text-xs text-white/85`}>
        <span>Course</span>
        <span className="text-right">Universities</span>
        <span className="text-right">Full fee from</span>
      </p>
      <ul>
        {boardRows.map((c, i) => (
          <li key={c.slug} style={{ "--row": i } as CSSProperties} className="border-b border-white/12 max-sm:nth-[n+4]:hidden lg:max-[96rem]:nth-[n+4]:hidden">
            <Link href={`/universities?course=${c.code}`} className={`${columns} -mx-2 rounded-sm px-2 py-2.5 lg:py-1.5 hover:bg-white/10 focus-visible:outline-board`}>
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
      <p className="mt-3 text-xs text-white/80 lg:mt-2">Lowest full-course fee we read. Exam charges can be extra.</p>
    </div>
  );
}

function FakeNames() {
  return (
    <div className="self-center rounded-xl bg-white p-4 text-ink sm:p-6 lg:p-4 xl:p-5">
      <p className="text-sm font-semibold">On UGC&apos;s fake list</p>
      <ul className="mt-2 divide-y divide-rule lg:grid lg:grid-cols-2 lg:gap-x-5 lg:divide-y-0">
        {fakeExamples.map((f) => (
          <li key={f.name} className="flex items-center gap-3 py-3 lg:py-2 max-sm:nth-3:border-0 max-sm:nth-[n+4]:hidden">
            <Icon name="block" className="size-5 text-error" />
            <span className="min-w-0">
              <span className="block text-sm leading-snug font-medium sm:text-base lg:text-sm">{f.name}</span>
              <span className="block text-xs text-ink-soft">{f.state}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
