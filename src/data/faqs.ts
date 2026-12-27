export type Faq = { q: string; a: string };

export const siteFaqs: { group: string; items: Faq[] }[] = [
  {
    group: "About us",
    items: [
      { q: "Is Admission2Placement a university or a board?", a: "No. We guide students, help with applications, and offer training and placement. The board or university gives admission, holds exams and issues the certificate." },
      { q: "Do you charge for counselling?", a: "Sending an application is free. If you want us to handle the admission work, we give you our fee and refund terms in writing before you decide." },
      { q: "Are the universities on this site your partners?", a: "No. They are here because UGC lists them for the 2026-27 session. A listing here is not a tie-up and not an advertisement." },
      { q: "Can you guarantee admission or a job?", a: "The board or university decides admission, so nobody can promise it. For training and placement, we give you our terms in writing before you pay. Read them and keep them." },
      { q: "Do you help with jobs too?", a: "Yes. Besides admission, we run training and help students get placed. Tell us the work you want on the training and placement page, and we will call you." },
    ],
  },
  {
    group: "Online and distance courses",
    items: [
      { q: "What is the difference between online and distance?", a: "Online courses run on the internet, and many hold exams online with a camera. Distance courses use printed or digital books, with exams at a centre." },
      { q: "What are ABC ID and DEB-ID?", a: "ABC ID stores your credits. DEB-ID is UGC's number for students of online and distance courses. Both are free, and you make them yourself on official sites." },
      { q: "Which courses can never be done online or by distance?", a: "BTech, MBBS, BDS, nursing, pharmacy, law and some others. If someone offers one, do not pay." },
      { q: "How do I check that a course is recognised?", a: "Search it on our universities page, which uses UGC's own list. Then open the official link on that page and confirm it for your session." },
    ],
  },
  {
    group: "If you failed or left school",
    items: [
      { q: "I failed Class 10 or 12. Can I still study further?", a: "Yes. NIOS and BOSSE let you finish through open schooling. Some passed subjects can carry over, so you may not repeat everything." },
      { q: "Will colleges accept an open board certificate?", a: "NIOS and BOSSE are both on the COBSE member list. Each college still sets its own rules, so ask your target college in writing first." },
    ],
  },
  {
    group: "Applications and fees",
    items: [
      { q: "How do I check my application?", a: "You get a number when you apply. Enter it with your mobile number on the status page to see every step and its date." },
      { q: "Who do I pay the course fee to?", a: "Only the board, university or counselling authority, and you get its receipt. Course fees never pass through us." },
      { q: "Why do some universities show no fee?", a: "We print a fee only after reading it on the university's own site, with the date. If it is missing, ask us or the university for the current figure." },
    ],
  },
];
