/**
 * Works out what is left to pass after a failed Class 10 or 12, from the marks on the old marksheet.
 * The rules are the boards' own, read on their websites in December 2026. See boardSources in data/boards.ts.
 */
export type ClassId = "10" | "12";
export type Row = { subject: string; marks: string };
export type PlanInput = { course: ClassId; year: number; age?: number; rows: Row[] };

export const PASS = 33;
const NEEDED = 5;

export type BoardPlan = {
  id: "nios" | "bosse";
  name: string;
  /** Subjects that can carry over, best marks first. */
  keep: string[];
  /** Exams still to sit. */
  exams: number;
  /** Why this board is not open to the student yet. */
  blocked?: string;
  notes: string[];
  cost: { label: string; amount: string }[];
  /** Whole cost, only where the board prints enough to add it up. */
  total?: number;
};

const boards = [
  { id: "nios", name: "NIOS", carry: 2, years: 5, age: { "10": 14, "12": 15 } },
  { id: "bosse", name: "BOSSE", carry: 4, years: 10, age: { "10": 15, "12": 0 } },
] as const;

const score = (row: Row) => (row.marks.trim() === "" ? NaN : Number(row.marks));
export const isPass = (row: Row) => score(row) >= PASS;
export const isFilled = (row: Row) => row.subject.trim() !== "" && score(row) >= 0;

export function planFor(input: PlanInput, thisYear: number): BoardPlan[] {
  const passed = input.rows.filter((r) => isFilled(r) && isPass(r)).sort((a, b) => score(b) - score(a));
  return boards.map((b): BoardPlan => {
    const old = thisYear - input.year > b.years;
    const keep = old ? [] : passed.slice(0, b.carry).map((r) => r.subject.trim());
    const notes: string[] = [];
    if (old && passed.length) notes.push(`${b.name} carries over only subjects passed in the last ${b.years} years.`);
    else if (passed.length > b.carry) notes.push(`You passed ${passed.length}, but ${b.name} carries over ${b.carry} at most. We chose the best marks. You can choose others.`);
    const least = b.age[input.course];
    const blocked = input.age && input.age < least ? `${b.name} asks for age ${least}${b.id === "nios" && input.course === "12" ? " by 31 July" : ""}.` : undefined;
    if (b.id === "nios") {
      if (input.course === "12") notes.push("NIOS needs a two-year gap after Class 10 before you register for the fifth subject.");
      return {
        id: b.id, name: b.name, keep, exams: NEEDED - keep.length, blocked, notes,
        cost: [
          { label: "Board fee, 5 subjects", amount: input.course === "10" ? "About ₹1,560 to ₹2,340" : "About ₹1,690 to ₹2,600" },
          ...(keep.length ? [{ label: `Carrying over ${keep.length}`, amount: `About ₹${230 * keep.length}` }] : []),
          { label: "Exam fee", amount: "Separate, each session" },
        ],
      };
    }
    const fee = input.course === "10" ? 6000 : 7000;
    const total = 1000 + fee + NEEDED * 500 + keep.length * 1000;
    notes.push("Subjects with practicals cost extra, and carry over only if you passed theory and practical separately.");
    return {
      id: b.id, name: b.name, keep, exams: NEEDED - keep.length, blocked, notes, total,
      cost: [
        { label: "Registration", amount: "₹1,000" },
        { label: "Board fee, 5 subjects", amount: `₹${fee.toLocaleString("en-IN")}` },
        { label: "Exam fee, 5 at ₹500", amount: "₹2,500" },
        ...(keep.length ? [{ label: `Carrying over ${keep.length}`, amount: `₹${(1000 * keep.length).toLocaleString("en-IN")}` }] : []),
      ],
    };
  });
}

/** BOSSE closes registration on 31 March and 30 September. NIOS dates change each session. */
export function nextBosseDate(now: Date) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const y = today.getFullYear();
  const date = [new Date(y, 2, 31), new Date(y, 8, 30), new Date(y + 1, 2, 31)].find((d) => d >= today)!;
  return { date, days: Math.round((date.getTime() - today.getTime()) / 864e5) };
}

const plural = (n: number) => `${n} ${n === 1 ? "exam" : "exams"}`;

export function headline(plans: BoardPlan[]) {
  const open = plans.filter((p) => !p.blocked);
  if (!open.length) return "You are not old enough for either board yet";
  if (open.length === 1) return `${plural(open[0].exams)} left through ${open[0].name}`;
  const [nios, bosse] = plans;
  if (nios.exams === bosse.exams) return `${plural(nios.exams)} left through either board`;
  return `${plural(bosse.exams)} left through BOSSE, ${nios.exams} through NIOS`;
}

/** Plain text for WhatsApp, or for sending to a parent. */
export function planText(input: PlanInput, plans: BoardPlan[]) {
  const rows = input.rows.filter(isFilled).map((r) => `${r.subject.trim()}: ${Number(r.marks)}`);
  return [
    `My Class ${input.course} plan (marksheet of ${input.year})`,
    ...rows,
    "",
    ...plans.map((p) => (p.blocked ? `${p.name}: ${p.blocked}` : `${p.name}: ${plural(p.exams)} left. ${p.keep.length ? `Can keep ${p.keep.join(", ")}.` : "No subject carries over."}`)),
  ].join("\n");
}
