import type { IconId } from "../components/icon.tsx";

export const tools: { href: string; name: string; text: string; icon: IconId; group: "before" | "after"; /** The home page already has a section for it. */ ownSection?: boolean }[] = [
  { href: "/placement", name: "Training and placement", text: "Get trained for work, then placed.", icon: "people", group: "after", ownSection: true },
  { href: "/pass-planner", name: "Pass planner", text: "Failed 10th or 12th? See which subjects you can keep.", icon: "certificate", group: "before" },
  { href: "/suggest", name: "Find my university", text: "Answer five questions and get a list that fits.", icon: "spark", group: "before" },
  { href: "/compare", name: "Compare universities", text: "Put up to three side by side.", icon: "compare", group: "before" },
  { href: "/route-map", name: "Route map", text: "See what is open to you after your last exam.", icon: "route", group: "before" },
  { href: "/calculator", name: "Fee calculator", text: "Work out the EMI and how soon the fee pays back.", icon: "rupee", group: "before" },
  { href: "/fake-universities", name: "Fake universities", text: "UGC's list, state by state.", icon: "block", group: "before" },
  { href: "/checklist", name: "Checklist", text: "12 checks before you pay. Print it.", icon: "checklist", group: "before" },
  { href: "/nios-vs-bosse", name: "NIOS or BOSSE", text: "Compare fees, dates and rules.", icon: "school", group: "before", ownSection: true },
  { href: "/verify", name: "Verify a college", text: "The official site for each check.", icon: "shield", group: "before" },
  { href: "/track", name: "Check status", text: "See each step with your application number.", icon: "ticket", group: "after" },
  { href: "/proof", name: "Our proof", text: "What we give you in writing, and when.", icon: "certificate", group: "after" },
  { href: "/faqs", name: "Questions and answers", text: "Fees, validity, exams and more.", icon: "question", group: "after" },
  { href: "/contact", name: "Request a call", text: "Choose the time that suits you.", icon: "phone", group: "after" },
];
