export type ChecklistItem = { check: string; how: string; href?: string; link?: string };

/** Printed by students before they pay. Keep each line something they can do themselves. */
export const checklist: { group: string; items: ChecklistItem[] }[] = [
  {
    group: "The university",
    items: [
      { check: "It is not on UGC's fake list", how: "Search the name exactly as written on the offer.", href: "/fake-universities", link: "See the fake list" },
      { check: "It is recognised for your course and session", how: "For online and distance courses, find the exact course on the UGC list.", href: "/universities", link: "Search the UGC list" },
      { check: "A technical course has AICTE approval", how: "Check the course and the number of seats for this year." },
      { check: "You reached the university's own website", how: "Type the address yourself. Do not use a link from a message." },
    ],
  },
  {
    group: "The course",
    items: [
      { check: "You meet the written eligibility", how: "Compare your marks and subjects with the university's own page." },
      { check: "You know how exams are held", how: "Ask if they are online or at a centre, and how far the centre is." },
      { check: "You know the last date and the maximum years allowed", how: "Get both from the prospectus, not from a call." },
      { check: "Your next step accepts this degree", how: "Read the job notice or ask the next college in writing." },
    ],
  },
  {
    group: "The money",
    items: [
      { check: "You have the full fee in writing", how: "Ask for every semester, exam, registration and convocation charge." },
      { check: "You pay the university's own account", how: "Never a person's UPI or bank account, including ours." },
      { check: "You have read the refund rule", how: "Note the last date for a full refund before you pay." },
      { check: "You keep the receipt and enrolment number", how: "Check the enrolment number on the university's portal." },
    ],
  },
];
