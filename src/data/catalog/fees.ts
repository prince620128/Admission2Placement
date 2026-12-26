import type { DegreeCode } from "./universities.ts";

/**
 * Fees copied from the university's own website. Add one only after reading it there,
 * and update `checkedOn`. A university without an entry shows "Ask for the current fee".
 */
export type Fee = {
  university: string;
  course: DegreeCode;
  /** Set when the figure covers only some subjects. */
  only?: string;
  amount: number;
  per: "semester" | "year" | "programme";
  /** Whole programme, when the page gives it or it is a plain multiple. */
  total?: number;
  note?: string;
  source: string;
  checkedOn: string;
};

const on = "27 December 2026";
const lpu = { university: "lovely-professional-university", per: "semester", checkedOn: on, note: "Online mode. Offer price shown on the page." } as const;
const lpuUg = "https://www.lpuonline.com/under-graduate-admissions";
const lpuPg = "https://www.lpuonline.com/post-graduate-admissions";
const gla = { university: "gla-university", per: "programme", source: "https://glaonline.com/", checkedOn: on, note: "Online mode. Includes ₹2,000 registration." } as const;
const ignou = {
  university: "indira-gandhi-national-open-university-ignou",
  source: "https://www.ignou.ac.in/viewFile/services/Common_Prospectus/common-prospectus-july-2026-V-L-1-1.pdf",
  checkedOn: on,
} as const;
const extra = "Registration, exam and other charges are separate.";

export const fees: Fee[] = [
  { ...lpu, course: "bba", amount: 20400, total: 122400, source: lpuUg },
  { ...lpu, course: "bca", amount: 20400, total: 122400, source: lpuUg },
  { ...lpu, course: "ba", amount: 16400, total: 98400, source: lpuUg },
  { ...lpu, course: "mba", amount: 40400, total: 161600, source: lpuPg },
  { ...lpu, course: "mca", amount: 32400, total: 129600, source: lpuPg },
  { ...lpu, course: "mcom", amount: 20400, total: 81600, source: lpuPg },
  { ...lpu, course: "msc", only: "Mathematics, Economics", amount: 20400, total: 81600, source: lpuPg },
  { ...lpu, course: "msc", only: "Data Science", amount: 32400, total: 129600, source: lpuPg },
  { ...lpu, course: "ma", only: "English, History, Political Science", amount: 16400, total: 65600, source: lpuPg },
  { ...gla, course: "mba", amount: 105000, total: 105000 },
  { ...gla, course: "mca", amount: 94000, total: 94000 },
  { ...gla, course: "bba", amount: 99500, total: 99500 },
  { ...gla, course: "bca", amount: 99500, total: 99500 },
  { ...gla, course: "bcom", amount: 71000, total: 71000 },
  {
    university: "amity-university-uttar-pradesh", course: "mba", amount: 56300, per: "semester", total: 225000,
    note: "Online mode. ₹2,07,000 if paid at once.", source: "https://amityonline.com/master-of-business-administration-online", checkedOn: on,
  },
  { ...ignou, course: "mba", amount: 16000, per: "semester", total: 66000, note: "Third semester is ₹18,000. Other charges are separate." },
  { ...ignou, course: "mca", amount: 13000, per: "semester", total: 52000, note: "₹2,000 more if you need the two bridge courses." },
  { ...ignou, course: "mcom", amount: 10200, per: "year", total: 20400, note: extra },
  { ...ignou, course: "ma", only: "English, Hindi, History, Political Science, Sociology", amount: 8200, per: "year", total: 16400, note: extra },
  { ...ignou, course: "ma", only: "Economics", amount: 9500, per: "year", total: 19000, note: extra },
  { ...ignou, course: "msw", amount: 18500, per: "year", total: 37000, note: extra },
  { ...ignou, course: "mlis", amount: 12000, per: "programme", total: 12000, note: extra },
  { ...ignou, course: "bba", amount: 10500, per: "year", total: 31500, note: extra },
  { ...ignou, course: "bca", amount: 8300, per: "semester", total: 49800, note: extra },
  { ...ignou, course: "ba", amount: 5000, per: "year", total: 15000, note: extra },
  { ...ignou, course: "bcom", amount: 5000, per: "year", total: 15000, note: extra },
  { ...ignou, course: "bsc", amount: 6500, per: "year", total: 19500, note: extra },
  { ...ignou, course: "blis", amount: 9000, per: "programme", total: 9000, note: extra },
];

export const feesFor = (university: string, course?: string) =>
  fees.filter((f) => f.university === university && (!course || f.course === course));

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Lowest and highest whole-programme fee we have read for a course. */
export function feeRange(course: string) {
  const totals = fees.filter((f) => f.course === course && f.total).map((f) => f.total!);
  return totals.length ? { min: Math.min(...totals), max: Math.max(...totals), universities: new Set(fees.filter((f) => f.course === course).map((f) => f.university)).size } : null;
}
