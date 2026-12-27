import { feesFor } from "./fees.ts";
import raw from "./universities.json" with { type: "json" };

/** A degree code that joins a course page to the programmes in UGC's list. */
export type DegreeCode =
  | "ba" | "bcom" | "bba" | "bca" | "bsc" | "bsw" | "blis" | "bed"
  | "ma" | "mcom" | "mba" | "mca" | "msc" | "msw" | "mlis" | "other";

export type Mode = "online" | "distance";

export type UniversityProgramme = {
  name: string;
  course: DegreeCode;
  level: "UG" | "PG";
  special: string | null;
  online?: boolean;
  distance?: boolean;
};

export type University = {
  slug: string;
  name: string;
  type: string;
  state: string;
  programmes: UniversityProgramme[];
};

/** Where the list comes from. Shown next to every figure that uses it. */
export const ugcSource = {
  year: raw.year,
  session: `July ${raw.year.slice(0, 4)}`,
  url: "https://deb.ugc.ac.in/Home/HEI_Prog_List",
  checkedOn: "27 December 2026",
};

/** UGC leaves the level of some courses blank. The name of the degree gives it. */
export const universities = (raw.universities as University[]).map((u) => ({
  ...u,
  programmes: u.programmes.map((p) => ({ ...p, level: p.level || (/^master/i.test(p.name) ? "PG" : "UG") })),
})) as University[];

const bySlug = new Map(universities.map((u) => [u.slug, u]));
export const getUniversity = (slug: string) => bySlug.get(slug);

export const programmeCount = universities.reduce((n, u) => n + u.programmes.length, 0);
export const universityTypes = [...new Set(universities.map((u) => u.type))].sort();
export const universityStates = [...new Set(universities.map((u) => u.state))].sort();

export const modesOf = (list: UniversityProgramme[]): Mode[] => [
  ...(list.some((p) => p.online) ? (["online"] as const) : []),
  ...(list.some((p) => p.distance) ? (["distance"] as const) : []),
];

export const programmesFor = (u: University, code?: string) =>
  code ? u.programmes.filter((p) => p.course === code) : u.programmes;

export type Filters = { q?: string; course?: string; mode?: string; state?: string; type?: string; max?: number; sort?: string };

/** One choice that stands for three types. Every open university on the list was set up by a government. */
export const GOVERNMENT = "Government";
const government = new Set(["Central university", "State university", "Open university"]);

/** The lowest full-course fee we have read, or Infinity when we have not read one. */
export const lowestFee = (slug: string, course?: string) => Math.min(...feesFor(slug, course).flatMap((f) => f.total ?? []));
const compareFees = (a: number, b: number) => (a === b ? 0 : a - b);

/** The same filters drive the list page, course pages and "Suggest a university". */
export function findUniversities({ q, course, mode, state, type, max, sort }: Filters) {
  const words = q?.toLowerCase().split(/\s+/).filter(Boolean) ?? [];
  return universities
    .filter((u) => {
      if (state && u.state !== state) return false;
      if (type && (type === GOVERNMENT ? !government.has(u.type) : u.type !== type)) return false;
      if (max && !(lowestFee(u.slug, course) <= max)) return false;
      if (words.length) {
        const text = `${u.name} ${u.state}`.toLowerCase();
        const short = initials(u.name).toLowerCase();
        if (!words.every((w) => text.includes(w) || short === w)) return false;
      }
      return programmesFor(u, course).some((p) => (mode === "online" ? p.online : mode === "distance" ? p.distance : true));
    })
    .sort((a, b) => (sort === "fee" && compareFees(lowestFee(a.slug, course), lowestFee(b.slug, course))) || programmesFor(b, course).length - programmesFor(a, course).length || a.name.localeCompare(b.name));
}

/** UGC's table spells some branches in more than one way. */
const SAME: Record<string, string> = {
  "Human Resource": "Human Resource Management",
  "Human Resources": "Human Resource Management",
  "Marketing Management": "Marketing",
  "Financial Management": "Finance",
  "Finance Management": "Finance",
  "Logistics and Supply Chain": "Logistics and Supply Chain Management",
  "Journalism and Mass Communications": "Journalism and Mass Communication",
};

export function specialisationsFor(code: string) {
  const count = new Map<string, number>();
  for (const u of universities) {
    const names = programmesFor(u, code).map((p) => p.special?.replace(/ & /g, " and ")).filter((n) => n !== undefined && !/list|general/i.test(n));
    for (const name of new Set(names.map((n) => SAME[n!] ?? n!))) count.set(name, (count.get(name) ?? 0) + 1);
  }
  // A branch that one university names is usually a one-off. Keep those only when little else is listed.
  const common = [...count].filter(([name, n]) => n > 1 && name !== "Management Studies");
  return (common.length >= 5 ? common : [...count]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name, n]) => ({ name, universities: n }));
}

/** Short form for the square badge: the university's own short form if its name shows one. */
export function initials(name: string) {
  const own = name.match(/\(([A-Z]{3,6})\)/)?.[1] ?? name.match(/\b[A-Z]{2,5}\b/)?.[0];
  if (own) return own;
  const words = name.replace(/\(.*?\)/g, "").split(/[\s.,-]+/).filter((w) => /^[A-Z]/.test(w) && !/^(The|Dr|Pt|Sri)$/.test(w));
  return words.slice(0, 4).map((w) => w[0]).join("");
}
