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
  /** "first-year" when the university prints only that year. */
  per: "semester" | "year" | "first-year" | "programme";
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

type Row = Pick<Fee, "course" | "amount" | "source"> & Partial<Fee>;
const at = (university: string, common: Partial<Fee>, rows: Row[]): Fee[] => rows.map((r) => ({ university, per: "semester", checkedOn: on, ...common, ...r }));

const om = "https://www.onlinemanipal.com";
const amity = "https://amityonline.com";
const sol = "https://sol.du.ac.in/assets/2026-27";
const solUg = `${sol}/UG%20Prospectus%202026-27-with%204%20year_nw_2.pdf`;
const solPg = `${sol}/PG%20Prospectus%20-%20Final_PG%20wking%2004-06-2026_nw.pdf`;
const solLib = `${sol}/Prospectus-Library%20Science-2026-2027_A_nw.pdf`;
const jainOnTop = "Registration of ₹2,500 and exams at ₹3,000 a year are separate.";
const early = (n: string) => `List price. ${n} with the early bird scholarship.`;

/** Read in the second round. List prices are used, and time-limited offers go in the note. */
const more: Fee[] = [
  ...at("amity-university-uttar-pradesh", {}, [
    { course: "bba", amount: 33200, total: 199000, note: "Online mode. ₹1,75,120 if paid at once.", source: `${amity}/bachelor-of-business-administration-online` },
    { course: "bca", amount: 29200, total: 175000, note: "Online mode. ₹1,54,000 if paid at once.", source: `${amity}/bachelor-of-computer-applications-online` },
    { course: "mca", amount: 49800, total: 199000, note: "Online mode. ₹1,83,080 if paid at once.", source: `${amity}/master-of-computer-applications-online` },
    { course: "bcom", amount: 19200, total: 115000, note: "Online mode. ₹1,01,200 if paid at once. BCom Honours is ₹1,75,000.", source: `${amity}/bachelor-of-commerce-online` },
    { course: "ba", amount: 19200, total: 115000, note: "Online mode. ₹1,01,200 if paid at once.", source: `${amity}/bachelor-of-arts-online` },
  ]),
  ...at("manipal-university-jaipur", {}, [
    { course: "mba", amount: 46000, total: 184000, note: early("₹1,56,400"), source: `${om}/online-mba` },
    { course: "mca", amount: 41000, total: 164000, note: early("₹1,47,600"), source: `${om}/online-mca` },
    { course: "bba", amount: 24000, total: 144000, source: `${om}/online-bba` },
    { course: "bca", amount: 24000, total: 144000, source: `${om}/online-bca` },
    { course: "bcom", amount: 17500, total: 105000, source: `${om}/online-bcom` },
    { course: "mcom", amount: 27000, total: 108000, source: `${om}/online-mcom` },
    { course: "ma", only: "Economics", amount: 20000, total: 80000, source: `${om}/online-ma-economics` },
    { course: "ma", only: "Journalism and Mass Communication", amount: 20000, total: 80000, source: `${om}/online-ma-journalism-and-mass-communication` },
    { course: "msc", only: "Mathematics", amount: 21000, total: 84000, source: `${om}/online-msc-mathematics` },
  ]),
  ...at("sikkim-manipal-university", {}, [
    { course: "mba", amount: 30000, total: 120000, note: early("₹1,08,000"), source: `${om}/online-mba-smu` },
    { course: "mca", amount: 27500, total: 110000, note: early("₹99,000"), source: `${om}/online-mca-smu` },
    { course: "bba", amount: 15000, total: 90000, source: `${om}/online-bba-smu` },
    { course: "bcom", amount: 12500, total: 75000, source: `${om}/online-bcom-smu` },
    { course: "mcom", amount: 18750, total: 75000, source: `${om}/online-mcom-smu` },
    { course: "ba", amount: 12500, total: 75000, note: "₹67,500 if paid at once.", source: `${om}/online-ba-degree-smu` },
    { course: "ma", only: "English", amount: 18750, total: 75000, note: "₹67,500 if paid at once.", source: `${om}/online-ma-english-degree` },
    { course: "ma", only: "Sociology", amount: 18750, total: 75000, note: "₹67,500 if paid at once.", source: `${om}/online-ma-sociology-degree` },
    { course: "ma", only: "Political Science", amount: 18750, total: 75000, note: "₹67,500 if paid at once.", source: `${om}/online-ma-political-science-degree` },
  ]),
  ...at("manipal-academy-of-higher-education", { note: "5% less if paid at once." }, [
    { course: "mba", amount: 73000, total: 292000, source: `${om}/online-mba-mahe` },
    { course: "mca", amount: 55000, total: 220000, source: `${om}/online-mahe-mca` },
    { course: "bba", amount: 30000, total: 180000, note: "Three years. ₹2,40,000 for the four-year Honours.", source: `${om}/online-bba-mahe` },
    { course: "bcom", only: "Professional", amount: 49000, total: 294000, source: `${om}/online-bcom-mahe` },
    { course: "bsc", only: "Information Systems and Management", amount: 30000, total: 180000, source: `${om}/online-bsc-information-systems-management-mahe` },
    { course: "msc", only: "Data Science", amount: 70000, total: 280000, source: `${om}/online-msc-data-science` },
    { course: "msc", only: "Business Analytics", amount: 70000, total: 280000, source: `${om}/online-msc-business-analytics` },
    { course: "msc", only: "Biostatistics", amount: 40000, total: 160000, source: `${om}/online-msc-biostatistics-mahe` },
    { course: "msc", only: "Financial Economics", amount: 40000, total: 160000, source: `${om}/online-msc-financial-economics-mahe` },
  ]),
  ...at("jain", { per: "programme" }, [
    { course: "mba", amount: 160000, total: 160000, note: `Online mode. Some specialisations cost up to ₹2,99,000. ${jainOnTop}`, source: "https://onlinejain.com/fees" },
    { course: "bba", amount: 135000, total: 135000, note: `Online mode. Some specialisations cost ₹1,50,000. ${jainOnTop}`, source: "https://onlinejain.com/online-bba" },
    { course: "bca", amount: 120000, total: 120000, note: `Online mode. Some specialisations cost ₹1,50,000. ${jainOnTop}`, source: "https://onlinejain.com/online-bca" },
    { course: "bcom", amount: 120000, total: 120000, note: `Online mode. ₹2,28,000 with ACCA. ${jainOnTop}`, source: "https://onlinejain.com/online-bcom" },
    { course: "mca", amount: 130000, total: 130000, note: `Online mode. Some specialisations cost ₹1,60,000. ${jainOnTop}`, source: "https://onlinejain.com/online-mca" },
    { course: "mcom", only: "Accounting and Finance", amount: 125000, total: 125000, note: `Online mode. ${jainOnTop}`, source: "https://onlinejain.com/online-mcom" },
  ]),
  ...at("chandigarh-university", { per: "programme" }, [
    { course: "mba", amount: 233500, total: 233500, note: early("₹1,75,125"), source: "https://www.onlinecu.in/online-mba.php" },
    { course: "bba", amount: 184998, total: 184998, note: early("₹1,38,749"), source: "https://www.onlinecu.in/online-bba.php" },
    { course: "bca", amount: 186000, total: 186000, note: early("₹1,39,500"), source: "https://www.onlinecu.in/online-bca.php" },
    { course: "mca", amount: 175000, total: 175000, note: early("₹1,31,250"), source: "https://www.onlinecu.in/online-mca.php" },
  ]),
  ...at("uttaranchal-university", {}, [
    { course: "mba", amount: 37000, total: 148000, note: `${early("₹1,03,600")} Exam fee included.`, source: "https://onlineuu.in/mba.php" },
    { course: "mca", amount: 30000, total: 120000, note: `${early("₹1,02,000")} Exam fee included.`, source: "https://onlineuu.in/mca.php" },
    { course: "bba", amount: 20000, total: 120000, note: `${early("₹1,08,000")} Exam fee included.`, source: "https://onlineuu.in/bba.php" },
    { course: "bca", amount: 20000, total: 120000, note: `${early("₹1,08,000")} Exam fee included.`, source: "https://onlineuu.in/bca.php" },
  ]),
  ...at("alliance-university", { note: "Registration of ₹1,000 is separate." }, [
    { course: "mba", amount: 43500, total: 174000, source: "https://allianceonline.edu.in/mba/" },
    { course: "bba", amount: 23167, total: 139000, source: "https://allianceonline.edu.in/bba/" },
    { course: "bcom", amount: 14833, total: 89000, source: "https://allianceonline.edu.in/bcom/" },
  ]),
  ...at("bharati-vidyapeeth", { per: "programme", note: "Online mode, exam fee included. Registration and admission add ₹2,000." }, [
    { course: "mba", amount: 176000, total: 176000, source: "https://bharatividyapeethonline.com/courses/mba/" },
    { course: "mca", amount: 146000, total: 146000, source: "https://bharatividyapeethonline.com/courses/mca/" },
    { course: "bba", amount: 129000, total: 129000, source: "https://bharatividyapeethonline.com/courses/bba/" },
    { course: "bca", amount: 129000, total: 129000, source: "https://bharatividyapeethonline.com/courses/bca/" },
  ]),
  ...at("dr-dy-patil-vidyapeeth", { per: "programme", note: "Paid by semester. The first ones cost more.", source: "https://www.dypatilonline.com/fee-structure.aspx" }, (
    [["mba", 189400], ["mca", 140000], ["bba", 145400], ["bca", 125000], ["bcom", 75000]] as const
  ).map(([course, amount]) => ({ course, amount, total: amount, source: "https://www.dypatilonline.com/fee-structure.aspx" }))),
  ...at("amrita-vishwa-vidyapeetham", { note: "Tuition. Registration of ₹700 and exams at ₹2,750 a semester are separate." }, [
    { course: "mba", amount: 44000, total: 176000, source: "https://onlineamrita.com/program/online-mba/" },
    { course: "mca", amount: 35000, total: 140000, source: "https://onlineamrita.com/program/master-of-computer-applications/" },
    { course: "bba", amount: 23500, total: 141000, source: "https://onlineamrita.com/program/bachelor-of-business-administration/" },
    { course: "bca", amount: 23500, total: 141000, source: "https://onlineamrita.com/program/online-bca-course-bachelor-of-computer-applications/" },
    { course: "bcom", amount: 20000, total: 120000, source: "https://onlineamrita.com/program/bachelor-of-commerce-bcom-online/" },
    { course: "mcom", amount: 22500, total: 90000, source: "https://onlineamrita.com/program/master-of-commerce-mcom-online/" },
  ]),
  ...at("vivekananda-global-university", { note: "Online mode. Registration of ₹1,000 is separate." }, [
    { course: "mba", amount: 37500, total: 150000, source: "https://onlinevgu.com/programs/online-mba" },
    { course: "mca", amount: 37500, total: 150000, source: "https://onlinevgu.com/programs/online-mca" },
    { course: "bba", amount: 22000, total: 132000, source: "https://onlinevgu.com/programs/online-bba" },
    { course: "bca", amount: 22000, total: 132000, source: "https://onlinevgu.com/programs/online-bca" },
    { course: "ba", amount: 12000, total: 72000, source: "https://onlinevgu.com/programs/online-ba" },
    { course: "ma", only: "English", amount: 18000, total: 72000, source: "https://onlinevgu.com/programs/online-ma" },
    { course: "msc", only: "Mathematics", amount: 18000, total: 72000, source: "https://onlinevgu.com/programs/online-msc" },
  ]),
  ...at("narsee-monjee-institute-of-management-studies-nmims", {}, [
    { course: "mba", amount: 55000, total: 220000, note: "₹1,96,000 if paid at once. Exam fees are separate.", source: "https://online.nmims.edu/programs/hub/mba-online" },
    { course: "bba", amount: 25000, total: 150000, note: "₹47,000 if paid by the year. Exam fees are separate.", source: "https://online.nmims.edu/programs/hub/bachelors-program" },
    { course: "bcom", amount: 18000, total: 108000, note: "₹94,000 if paid at once. Exam fees are separate.", source: "https://online.nmims.edu/programs/hub/bachelors-program" },
  ]),
  ...at("srm-institute-of-science-and-technology", { note: "Online mode. Exam fees are separate." }, [
    { course: "mba", amount: 52500, total: 210000, note: "Online mode. ₹1,89,000 if paid at once. Exam fees are separate.", source: "https://www.srmonline.in/course/master-of-business-administration" },
    { course: "mca", amount: 40000, total: 160000, note: "Online mode. ₹1,50,000 if paid at once. Exam fees are separate.", source: "https://www.srmonline.in/course/master-of-computer-applications" },
    { course: "bba", amount: 21500, total: 129000, source: "https://www.srmonline.in/course/bachelor-of-business-administration" },
    { course: "bca", amount: 21500, total: 129000, source: "https://www.srmonline.in/course/bachelor-of-computer-applications" },
    { course: "mcom", amount: 25000, total: 100000, source: "https://www.srmonline.in/course/master-of-commerce" },
  ]),
  ...at("sharda-university", { note: "Registration of ₹500 and exams at ₹3,500 a year are separate." }, [
    { course: "mba", amount: 37500, total: 150000, source: "https://www.shardaonline.ai/programs/sharda/mba/" },
    { course: "mca", amount: 32500, total: 130000, source: "https://www.shardaonline.ai/programs/sharda/mca/" },
    { course: "bba", amount: 22500, total: 135000, source: "https://www.shardaonline.ai/programs/sharda/bba/" },
    { course: "bca", amount: 22500, total: 135000, source: "https://www.shardaonline.ai/programs/sharda/bca/" },
    { course: "mcom", amount: 20000, total: 80000, source: "https://www.shardaonline.ai/programs/sharda/mcom/" },
  ]),
  // Christ and most Delhi University prospectuses print the first year only, so there is no total.
  ...at("christ", { per: "first-year", note: "Admission of ₹5,000 and exams at ₹3,000 a year are separate." }, [
    { course: "bba", amount: 100000, source: "https://online.christuniversity.in/courses/MTA=" },
    { course: "bcom", amount: 50635, source: "https://online.christuniversity.in/courses/MQ==" },
    { course: "bca", amount: 55485, source: "https://online.christuniversity.in/courses/Mg==" },
    { course: "mcom", amount: 50000, source: "https://online.christuniversity.in/courses/OQ==" },
    { course: "mca", amount: 109250, source: "https://online.christuniversity.in/courses/Ng==" },
    { course: "ma", only: "Applied Economics", amount: 45000, source: "https://online.christuniversity.in/courses/Mw==" },
    { course: "ma", only: "English with Communication Studies", amount: 35625, source: "https://online.christuniversity.in/courses/Nw==" },
    { course: "msc", only: "Data Science", amount: 118750, source: "https://online.christuniversity.in/courses/NA==" },
    { course: "msc", only: "AI and Machine Learning", amount: 130625, source: "https://online.christuniversity.in/courses/NQ==" },
  ]),
  ...at("university-of-delhi", { per: "first-year", note: "Exam fee included." }, [
    { course: "ba", amount: 12070, note: "Exam fee included. BA Honours is ₹12,570.", source: solUg },
    { course: "bcom", amount: 12070, note: "Exam fee included. BCom Honours is ₹12,570.", source: solUg },
    { course: "bba", amount: 23570, source: solUg },
    { course: "ma", only: "History, Political Science, Sanskrit", amount: 12820, source: solPg },
    { course: "ma", only: "Hindi", amount: 13120, source: solPg },
    { course: "mcom", amount: 13120, source: solPg },
    { course: "mba", only: "General MBA", per: "year", amount: 57920, total: 115840, source: `${sol}/MBA%20prospectus%2004-06-2026%201_nw.pdf` },
    { course: "blis", per: "programme", amount: 13770, total: 13770, source: solLib },
    { course: "mlis", per: "programme", amount: 14770, total: 14770, source: solLib },
  ]),
];

export const fees: Fee[] = [
  ...more,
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
