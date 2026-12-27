import type { SearchItem } from "../lib/search.ts";
import { courses } from "./catalog/courses.ts";
import { initials, universities } from "./catalog/universities.ts";
import { tools } from "./nav.ts";

/** Words people type that are not in the course's own name. */
export const courseWords: Record<string, string> = {
  "class-10": "10th tenth matric secondary failed nios bosse",
  "class-12": "12th twelfth inter intermediate senior secondary failed nios bosse",
  btech: "be engineering jee",
  mtech: "me engineering gate",
  "medical-ug": "mbbs bds bams bhms nursing neet doctor",
  "medical-pg": "md ms mds neet pg doctor",
};
const universityWords: Record<string, string> = {
  "university-of-delhi": "du sol school of open learning",
};
const toolWords: Record<string, string> = {
  "/pass-planner": "marksheet marks failed compartment credit transfer toc keep subjects",
  "/calculator": "emi loan",
  "/placement": "job jobs naukri career work salary package interview internship python java dotnet full stack developer ai devops azure cloud snowflake sap abap fico cpi salesforce servicenow oracle cyber security testing selenium",
  "/fake-universities": "fraud",
  "/track": "track application number",
  "/nios-vs-bosse": "open school board",
};

export const searchIndex: SearchItem[] = [
  ...courses.map((c) => ({ href: `/courses/${c.slug}`, name: c.name, detail: c.fullName, kind: "course" as const, also: courseWords[c.slug] })),
  ...universities.map((u) => {
    const also = [initials(u.name), universityWords[u.slug]].filter(Boolean).join(" ");
    return { href: `/university/${u.slug}`, name: u.name, detail: u.state, kind: "university" as const, also };
  }),
  ...tools.map((t) => ({ href: t.href, name: t.name, detail: t.text, kind: "tool" as const, also: toolWords[t.href] })),
];
