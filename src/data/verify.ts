import { COBSE_LIST } from "./boards.ts";

export type Check = { question: string; where: string; url: string; how: string };

export const checks: Check[] = [
  {
    question: "Is this school board recognised?",
    where: "COBSE member list",
    url: COBSE_LIST,
    how: "Search the list for the board's full name. Several websites use the COBSE name, so use this file. Then ask your target college in writing if it accepts the board.",
  },
  {
    question: "Can this university run online or distance courses?",
    where: "UGC Distance Education Bureau",
    url: "https://deb.ugc.ac.in/",
    how: "Find the university, then check that your exact course and session are listed. Create your free DEB-ID on the same site.",
  },
  {
    question: "Is this university genuine?",
    where: "University Grants Commission",
    url: "https://www.ugc.gov.in/",
    how: "Look for it in the list of universities, then check the list of fake universities.",
  },
  {
    question: "Is this engineering or management college approved?",
    where: "AICTE",
    url: "https://www.aicte.gov.in/",
    how: "Search approved institutes for this year. Check the course and number of seats, not only the college name.",
  },
  {
    question: "Is this medical college approved?",
    where: "National Medical Commission",
    url: "https://www.nmc.org.in/",
    how: "Find the college and course in the official college list.",
  },
  {
    question: "Is this medical seat offer real?",
    where: "Medical Counselling Committee",
    url: "https://mcc.nic.in/",
    how: "All-India seats are allotted here. State seats are allotted by your state's counselling authority. Nobody else can allot one.",
  },
];

export const redFlags = [
  "A guaranteed MBBS seat, or admission without NEET",
  "BTech, nursing, pharmacy or law by distance or online",
  "A certificate without an exam, or with an old date",
  "Fees sent to a person's own account or UPI",
  "No receipt, or a promise to \"send it later\"",
  "A job or salary promised by word of mouth, with nothing in writing",
  "Pressure to pay today to hold a seat",
];
