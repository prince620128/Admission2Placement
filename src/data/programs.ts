import type { LineId } from "./routes.ts";

export type ProgramSlug =
  | "class-10"
  | "class-12"
  | "btech"
  | "mtech"
  | "bba"
  | "mba"
  | "medical-ug"
  | "medical-pg"
  | "ug-degrees"
  | "pg-degrees";

export type Program = {
  slug: ProgramSlug;
  name: string;
  hi: string;
  line: LineId;
  title: string;
  summary: string;
  eligibility: string[];
  steps: { title: string; text: string }[];
  documents: string[];
  costs: { label: string; text: string }[];
  careful: string[];
  links: { label: string; url: string }[];
  faqs: { q: string; a: string }[];
  compareBoards?: boolean;
};

const idDocs = ["Photo ID", "Proof of date of birth", "Proof of address", "Passport-size photo and signature"];

const ourFee = {
  label: "Our service fee",
  text: "Told to you in writing before you decide. It is separate from every fee above.",
};

export const programs: Program[] = [
  {
    slug: "class-10",
    name: "Class 10",
    hi: "दसवीं",
    line: "school",
    title: "Complete Class 10 through an open board",
    summary:
      "Failed, left school, or missed the exam? You can still earn a Class 10 certificate from NIOS or BOSSE, and continue to Class 12 and a degree.",
    eligibility: [
      "NIOS: 14 years or older",
      "BOSSE: 15 years or older by the block's cut-off date",
      "Class 8 pass, or a signed statement that you can read and write",
      "No upper age limit at NIOS",
    ],
    steps: [
      { title: "Pick the board", text: "We compare dates, fees and subjects for your case." },
      { title: "Check old marks", text: "Subjects you passed earlier may carry over. We check your marksheet first." },
      { title: "Register", text: "We fill the form with you. The board's fee goes to the board." },
      { title: "Study and submit assignments", text: "The board gives the study material and assignments." },
      { title: "Take the public exam", text: "You sit the exam at the centre the board gives you." },
      { title: "Get your certificate", text: "The board issues it, not us. You can check it with the board." },
    ],
    documents: [...idDocs, "Class 8 marksheet or self-certificate", "Class 10 marksheet, original, if you want to carry over subjects"],
    costs: [
      { label: "NIOS", text: "About ₹1,560 to ₹2,340 for five subjects by category. Exam fee is separate." },
      { label: "BOSSE", text: "₹1,000 registration, ₹6,000 for five subjects, ₹500 exam fee per subject." },
      ourFee,
    ],
    careful: [
      "Nobody can give you a pass without the exam.",
      "Some colleges and employers have their own rules about open boards. Ask yours in writing first.",
    ],
    links: [
      { label: "NIOS", url: "https://www.nios.ac.in/" },
      { label: "BOSSE", url: "https://bosse.ac.in/" },
    ],
    faqs: [
      {
        q: "I failed in only two subjects. Do I repeat all five?",
        a: "Maybe not. NIOS can carry over up to 2 passed subjects from another recognised board, and BOSSE up to 4. The subject must also be offered by the new board.",
      },
      {
        q: "Can I do Class 12 after this?",
        a: "Yes. A Class 10 pass from a recognised board lets you apply for Class 12.",
      },
    ],
    compareBoards: true,
  },
  {
    slug: "class-12",
    name: "Class 12",
    hi: "बारहवीं",
    line: "school",
    title: "Clear Class 12 without starting over",
    summary:
      "If you failed Class 12 or stopped after Class 10, an open board lets you finish. Subjects you already passed may carry over.",
    eligibility: [
      "Class 10 pass from a recognised board",
      "NIOS: 15 years or older by 31 July of the admission year",
      "Failed at another recognised board? You can apply and ask for credit transfer",
    ],
    steps: [
      { title: "Read your marksheet with us", text: "We list which subjects can carry over and which you must take again." },
      { title: "Choose board and subjects", text: "Pick subjects your next course needs, such as Physics and Maths for BTech." },
      { title: "Register", text: "We fill the form with you. The board's fee goes to the board." },
      { title: "Study, practicals and assignments", text: "Science subjects have practicals. Do not skip them." },
      { title: "Take the public exam", text: "You sit the exam at the centre the board gives you." },
      { title: "Move to your degree", text: "Come back to the map and choose your next line." },
    ],
    documents: [...idDocs, "Class 10 marksheet and certificate", "Class 12 marksheet, original, if you want to carry over subjects", "Migration certificate, if you changed boards"],
    costs: [
      { label: "NIOS", text: "About ₹1,690 to ₹2,600 for five subjects by category. Exam fee is separate." },
      { label: "BOSSE", text: "₹1,000 registration, ₹7,000 for five subjects, ₹500 exam fee per subject." },
      { label: "Credit transfer", text: "About ₹230 per subject at NIOS, ₹1,000 per subject at BOSSE." },
      ourFee,
    ],
    careful: [
      "NIOS needs a two-year gap after Class 10 before you register for the fifth subject. \"12th in six months\" is not true for everyone.",
      "Planning for NEET or JEE? Check that exam's rules for your board before you register.",
    ],
    links: [
      { label: "NIOS", url: "https://www.nios.ac.in/" },
      { label: "BOSSE", url: "https://bosse.ac.in/" },
    ],
    faqs: [
      {
        q: "Will my certificate say I failed before?",
        a: "The new board issues its own certificate. We never help hide or change old records.",
      },
      {
        q: "Can I get into BTech or a medical course after an open board?",
        a: "Many universities accept recognised open boards, if you have the right subjects and marks. Rules differ, so confirm with the college and the entrance exam first.",
      },
    ],
    compareBoards: true,
  },
  {
    slug: "btech",
    name: "BTech",
    hi: "बीटेक",
    line: "engineering",
    title: "BTech admission after Class 12 or a diploma",
    summary:
      "We match your marks, entrance score and budget to AICTE-approved colleges, then help you through counselling and forms.",
    eligibility: [
      "Class 12 with the subjects the college asks for, usually Physics and Maths",
      "At least 45% in those subjects, or 40% in reserved categories, under AICTE norms",
      "Lateral entry to second year: three-year diploma with 45%, or 40% in reserved categories",
      "Working diploma holders: AICTE-permitted evening programmes, usually with one year of work",
    ],
    steps: [
      { title: "List your scores", text: "Class 12 marks, JEE Main, state exam or diploma marks." },
      { title: "Get a written shortlist", text: "Colleges you can really get, with fees and approval links." },
      { title: "Apply and join counselling", text: "National, state or college counselling, by its dates." },
      { title: "Verify before paying", text: "Check the college and branch on the AICTE site with us." },
      { title: "Pay the college and join", text: "Fees go to the college's own account, with its receipt." },
    ],
    documents: [...idDocs, "Class 10 and 12 marksheets", "Entrance exam scorecard", "Diploma marksheets, for lateral entry", "Category and income certificates, if used"],
    costs: [
      { label: "College fee", text: "Differs widely between government and private colleges. You get the full four-year figure in your shortlist." },
      { label: "Counselling fee", text: "Set by the counselling authority and paid to it." },
      ourFee,
    ],
    careful: ["BTech by distance or online is not allowed. UGC lists engineering as barred from both modes."],
    links: [
      { label: "AICTE", url: "https://www.aicte.gov.in/" },
      { label: "UGC notice on barred courses", url: "https://www.ugc.gov.in/pdfnews/7348051_Public-Notice-DEB.pdf" },
    ],
    faqs: [
      {
        q: "Can I get BTech admission without JEE?",
        a: "Often yes. Many states and private universities use their own test or Class 12 marks. The college must still be AICTE-approved.",
      },
    ],
  },
  {
    slug: "mtech",
    name: "MTech",
    hi: "एमटेक",
    line: "engineering",
    title: "MTech admission with or without GATE",
    summary: "For BTech and BE graduates who want to specialise. We help you compare GATE and non-GATE seats honestly.",
    eligibility: [
      "BTech, BE or an equivalent degree in a related branch",
      "Minimum marks set by the institute",
      "GATE score for most government seats and stipends",
    ],
    steps: [
      { title: "Choose the specialisation", text: "We check which branches your degree allows." },
      { title: "Decide GATE or not", text: "GATE seats can carry a stipend. Others may not." },
      { title: "Apply", text: "Central counselling, state counselling or the university's own form." },
      { title: "Verify and join", text: "Check approval, then pay the institute directly." },
    ],
    documents: [...idDocs, "Class 10 and 12 marksheets", "All BTech marksheets and degree", "GATE scorecard, if you have one"],
    costs: [
      { label: "Institute fee", text: "Set by the institute. You get the full figure in your shortlist." },
      ourFee,
    ],
    careful: ["MTech by distance or online is not allowed, because engineering is barred from both modes."],
    links: [{ label: "AICTE", url: "https://www.aicte.gov.in/" }],
    faqs: [
      { q: "Can I do MTech while working?", a: "Some institutes run evening or part-time programmes. Check the exact programme's approval before you apply." },
    ],
  },
  {
    slug: "bba",
    name: "BBA",
    hi: "बीबीए",
    line: "management",
    title: "BBA admission, regular or online",
    summary: "Open to every Class 12 stream. Study on campus, or online from a UGC-entitled university while you work.",
    eligibility: ["Class 12 pass in any stream", "Minimum marks set by the university", "CUET score for many central and some other universities"],
    steps: [
      { title: "Choose the mode", text: "Campus gives daily classes. Online suits working students." },
      { title: "Get a written shortlist", text: "Universities with full fees and recognition links." },
      { title: "Create ABC ID and DEB-ID", text: "Needed for online and distance courses. Both are free." },
      { title: "Apply and pay the university", text: "On its own portal, with its own receipt." },
    ],
    documents: [...idDocs, "Class 10 and 12 marksheets", "CUET scorecard, if used", "ABC ID and DEB-ID, for online courses"],
    costs: [
      { label: "University fee", text: "Set by the university. You get the full three-year figure, not only the first semester." },
      ourFee,
    ],
    careful: ["Check that the university is entitled for BBA in your session. Being entitled for another course is not enough."],
    links: [
      { label: "UGC Distance Education Bureau", url: "https://deb.ugc.ac.in/" },
      { label: "AICTE", url: "https://www.aicte.gov.in/" },
    ],
    faqs: [
      { q: "Can I do an MBA after an online BBA?", a: "Generally yes, if the university was entitled for the course when you enrolled. Confirm with the MBA institute." },
    ],
  },
  {
    slug: "mba",
    name: "MBA",
    hi: "एमबीए",
    line: "management",
    title: "MBA admission for graduates and working people",
    summary: "Any bachelor's degree can lead here. Compare full-time, executive and online MBAs by total cost, not by advertisement.",
    eligibility: [
      "Bachelor's degree in any subject",
      "Minimum marks set by the institute, often about 50%",
      "CAT, MAT, CMAT or a state test for many full-time programmes",
      "Many online MBAs admit without a national test",
    ],
    steps: [
      { title: "Fix your goal and budget", text: "Job change, promotion or business each suit a different MBA." },
      { title: "Get a written shortlist", text: "Total fee, mode, recognition and exam pattern side by side." },
      { title: "Create ABC ID and DEB-ID", text: "Needed for online and distance courses. Both are free." },
      { title: "Apply and pay the university", text: "On its own portal, with its own receipt." },
    ],
    documents: [...idDocs, "Class 10 and 12 marksheets", "Graduation marksheets and degree", "Entrance scorecard, if used", "Work experience letter, for executive programmes"],
    costs: [
      { label: "Online MBA", text: "Well-known universities are listed at about ₹1.5 lakh to ₹3 lakh in total for 2026. Confirm on the university's site." },
      { label: "Full-time MBA", text: "Differs widely. You get the full figure in your shortlist." },
      ourFee,
    ],
    careful: ["No university can guarantee you a job after an MBA. Ask for its placement report and read how many students it counts."],
    links: [
      { label: "UGC Distance Education Bureau", url: "https://deb.ugc.ac.in/" },
      { label: "AICTE", url: "https://www.aicte.gov.in/" },
    ],
    faqs: [
      { q: "Is an online MBA valid?", a: "Yes, if the university is UGC-entitled for that MBA in your session. Check it on the Distance Education Bureau site and keep a screenshot." },
    ],
  },
  {
    slug: "medical-ug",
    name: "Medical UG",
    hi: "मेडिकल यूजी",
    line: "medical",
    title: "MBBS and BDS admission through NEET-UG",
    summary: "We guide you through NEET-UG counselling: registration, choice filling, documents and dates. The seat itself comes only from official counselling.",
    eligibility: [
      "17 years or older by 31 December of the admission year",
      "Class 12 with Physics, Chemistry, Biology or Biotechnology, and English",
      "50% in Physics, Chemistry and Biology; 40% in reserved categories; 45% for candidates with disabilities",
      "A qualifying NEET-UG score",
    ],
    steps: [
      { title: "Read your NEET result", text: "We look at rank, category and home state together." },
      { title: "Register for counselling", text: "MCC for all-India seats, your state authority for state seats." },
      { title: "Fill choices", text: "We help you order colleges by real past cut-offs and fees." },
      { title: "Check the allotment", text: "Only on the official site, never from a PDF someone sent you." },
      { title: "Report to the college", text: "With original documents, by the last date." },
    ],
    documents: [...idDocs, "NEET-UG admit card and scorecard", "Class 10 and 12 marksheets", "Category, domicile and disability certificates, if used"],
    costs: [
      { label: "Counselling fee", text: "Set by MCC or your state authority and paid to it." },
      { label: "College fee", text: "Set by the college or state fee committee. Paid only after an official allotment." },
      ourFee,
    ],
    careful: [
      "Nobody can sell or guarantee an MBBS seat. This includes management and NRI seats.",
      "We do not take money for a seat. If someone does so in our name, call us.",
    ],
    links: [
      { label: "Medical Counselling Committee", url: "https://mcc.nic.in/" },
      { label: "National Medical Commission", url: "https://www.nmc.org.in/" },
      { label: "NEET-UG", url: "https://neet.nta.nic.in/" },
    ],
    faqs: [
      { q: "My NEET score is low. Can you still get me a seat?", a: "We can show which options your rank allows. We cannot create a seat, and neither can anyone else." },
    ],
  },
  {
    slug: "medical-pg",
    name: "Medical PG",
    hi: "मेडिकल पीजी",
    line: "medical",
    title: "MD and MS admission through NEET-PG",
    summary: "For MBBS doctors. We help with counselling strategy, choice filling and paperwork for all-India and state rounds.",
    eligibility: [
      "MBBS from a college recognised by the National Medical Commission",
      "Registration with the National Medical Commission or a State Medical Council",
      "Internship finished by the cut-off date in that year's NEET-PG brochure",
      "A qualifying NEET-PG score",
    ],
    steps: [
      { title: "Read your NEET-PG rank", text: "By category, state and in-service status." },
      { title: "Plan rounds", text: "All-India and state counselling have separate dates and rules." },
      { title: "Fill choices", text: "Branch first or college first: we go through both." },
      { title: "Check bond and stipend", text: "States have different service bonds. Read them before you lock choices." },
      { title: "Report to the college", text: "With original documents, by the last date." },
    ],
    documents: [...idDocs, "NEET-PG admit card and scorecard", "MBBS marksheets and degree", "Internship completion certificate", "Medical council registration"],
    costs: [
      { label: "Counselling fee and deposit", text: "Set by the counselling authority. Read when the deposit is lost." },
      { label: "College fee", text: "Paid only after an official allotment." },
      ourFee,
    ],
    careful: ["Nobody can sell or guarantee an MD or MS seat."],
    links: [
      { label: "Medical Counselling Committee", url: "https://mcc.nic.in/" },
      { label: "National Board of Examinations", url: "https://natboard.edu.in/" },
    ],
    faqs: [
      { q: "Can I join both all-India and state counselling?", a: "Usually yes, but once you hold a seat in some rounds you must leave the other. Rules change each year, so we check the current notice with you." },
    ],
  },
  {
    slug: "ug-degrees",
    name: "BA, BCom, BSc, BCA",
    hi: "अन्य स्नातक",
    line: "degrees",
    title: "BA, BCom, BSc and BCA admission",
    summary: "A recognised degree you can study on campus, online or by distance, and use later for an MBA, a master's or government exams.",
    eligibility: ["Class 12 pass", "Science subjects for most BSc courses", "CUET score for central and some other universities"],
    steps: [
      { title: "Choose course and mode", text: "We look at what you want to do after the degree." },
      { title: "Get a written shortlist", text: "Universities with full fees and recognition links." },
      { title: "Apply", text: "On the university's portal. Online and distance courses need a DEB-ID." },
      { title: "Pay the university", text: "To its own account, with its own receipt." },
    ],
    documents: [...idDocs, "Class 10 and 12 marksheets", "CUET scorecard, if used", "ABC ID and DEB-ID, for online and distance courses"],
    costs: [{ label: "University fee", text: "Set by the university. You get the full figure for all three or four years." }, ourFee],
    careful: ["Distance and online courses must be on the UGC list for your session, or the degree may not be recognised."],
    links: [
      { label: "UGC Distance Education Bureau", url: "https://deb.ugc.ac.in/" },
      { label: "UGC", url: "https://www.ugc.gov.in/" },
    ],
    faqs: [{ q: "Can I work while I study?", a: "Yes, with an online or distance degree. Exams still have fixed dates." }],
  },
  {
    slug: "pg-degrees",
    name: "MA, MCom, MSc, MCA",
    hi: "अन्य स्नातकोत्तर",
    line: "degrees",
    title: "MA, MCom, MSc and MCA admission",
    summary: "A master's degree for teaching, research or a better role. Study on campus, online or by distance where UGC allows it.",
    eligibility: ["Bachelor's degree, usually in a related subject", "Minimum marks set by the university", "CUET-PG or a university test for many campus seats"],
    steps: [
      { title: "Match your degree", text: "We check which subjects your bachelor's degree allows." },
      { title: "Get a written shortlist", text: "Universities with full fees and recognition links." },
      { title: "Apply", text: "On the university's portal. Online and distance courses need a DEB-ID." },
      { title: "Pay the university", text: "To its own account, with its own receipt." },
    ],
    documents: [...idDocs, "Class 10 and 12 marksheets", "Graduation marksheets and degree", "Entrance scorecard, if used"],
    costs: [{ label: "University fee", text: "Set by the university. You get the full two-year figure." }, ourFee],
    careful: ["Some subjects cannot be studied online or by distance. Check your exact course on the UGC site."],
    links: [
      { label: "UGC Distance Education Bureau", url: "https://deb.ugc.ac.in/" },
      { label: "UGC", url: "https://www.ugc.gov.in/" },
    ],
    faqs: [{ q: "Can I change my subject for a master's?", a: "Sometimes. MA courses are often flexible, MSc courses usually are not. The university decides." }],
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}
