/** Our own introduction to each course: what it is, then who it suits. */
export const overviews: Record<string, { about: string; suits: string[] }> = {
  "class-10": {
    about: "An open board lets you finish Class 10 without going back to a regular school. You get books and assignments, study at home, and sit a public exam. The certificate comes from the board and shows the subjects you passed.",
    suits: ["Students who failed one or more subjects", "People who left school early to work or for family reasons", "Adults who need a Class 10 pass for a job, ITI or licence"],
  },
  "class-12": {
    about: "Open schooling covers Science, Commerce and Arts subjects at Class 12 level. If you failed before, some subjects you passed can carry over, so you study only what is left. Choose subjects with your next course in mind, because colleges check them.",
    suits: ["Students who failed or missed the Class 12 exam", "Students who passed Class 10 and cannot attend school daily", "Working people who need Class 12 for a degree or a promotion"],
  },
  bba: {
    about: "BBA teaches how a business runs: money, people, selling and law. It gives you a head start on an MBA and on junior office roles. Pick a campus BBA for internships and daily classes, or an online one if you already work.",
    suits: ["Class 12 students who want a business career", "Students planning an MBA later", "People who help run a family business"],
  },
  bca: {
    about: "BCA is a computer degree built around programming, not engineering. You write code from the first year and finish with a project. Employers look at what you have built, so keep every project you make.",
    suits: ["Students who like computers but did not take BTech", "Commerce and Arts students, where the university allows it", "People who want to move into IT while working"],
  },
  bcom: {
    about: "BCom covers accounts, tax, company law and economics. It is the usual base for CA, CS and CMA, and for bank and office jobs. The honours version goes deeper into one area.",
    suits: ["Commerce students after Class 12", "Students preparing for CA, CS or CMA", "People working in accounts without a degree"],
  },
  ba: {
    about: "A BA lets you study subjects such as History, Political Science, English or Economics in depth. It leaves time for exam preparation and is accepted wherever a job asks for any degree.",
    suits: ["Students preparing for UPSC, SSC, banking or state exams", "Future teachers, lawyers and journalists", "People who need a degree alongside work"],
  },
  bsc: {
    about: "A BSc builds a base in one or more sciences, with lab work in most subjects. Mathematics, Statistics and Computer Science are easier to study online. Physics, Chemistry and Biology need a lab, so check the centre first.",
    suits: ["Class 12 science students", "Students planning an MSc, research or teaching", "Students who want data or computer work through Maths"],
  },
  mba: {
    about: "An MBA teaches you to manage people, money and projects. Full-time campus programmes come with placement support and a higher fee. Online and distance MBAs cost less and let you keep your job, but you do more of the career work yourself.",
    suits: ["Working people who want a manager's role", "Graduates from any stream changing their field", "Business owners who want a formal base"],
  },
  mca: {
    about: "MCA takes you from basic programming to building full systems, with newer subjects such as cloud, data and machine learning. It is a two-year course now, not three.",
    suits: ["BCA and BSc Computer Science graduates", "Other graduates who studied Mathematics", "IT staff who need a master's degree to move up"],
  },
  ma: {
    about: "An MA goes deep into one subject. English, Economics, Political Science and History have the most choice in online and distance mode. For a teaching career, pair it with UGC-NET or a BEd.",
    suits: ["Graduates who want to teach or research", "Government exam students who want a master's in their optional subject", "Working people who need a postgraduate degree"],
  },
  mcom: {
    about: "MCom builds on BCom with advanced accounting, finance and research. It is the route to teaching commerce in colleges, and it helps in senior accounts roles.",
    suits: ["BCom graduates", "People preparing for UGC-NET in Commerce", "Accounts staff who want a postgraduate degree"],
  },
  msc: {
    about: "An MSc prepares you for research, teaching or specialist work. Mathematics has the widest choice in online and distance mode, followed by Physics, Zoology, Chemistry and Computer Science.",
    suits: ["BSc graduates in a related subject", "People preparing for CSIR-NET", "Maths graduates moving into data work"],
  },
  msw: {
    about: "MSW trains you to work with people and communities, in the field and not only in class. You spend part of every semester with an organisation, and that experience is what employers ask about.",
    suits: ["Graduates who want to work with NGOs or government schemes", "Staff in hospitals, schools and CSR teams", "People already doing social work without a degree"],
  },
  blis: {
    about: "BLIS teaches you to organise, find and share information, on shelves and on computers. It is the basic degree for school and public library jobs.",
    suits: ["Graduates who want library jobs", "Library staff without a professional degree"],
  },
  mlis: {
    about: "MLIS covers digital libraries, information systems and research. College and university librarian posts usually ask for it.",
    suits: ["BLIS graduates", "Librarians aiming for college or university posts"],
  },
  btech: {
    about: "BTech is a four-year engineering degree with labs, workshops and projects, so it must be done on campus. Diploma holders can join directly in the second year. The branch and the college's approval matter more than the city.",
    suits: ["Class 12 students with Physics and Mathematics", "Polytechnic diploma holders", "Students ready for JEE Main or a state entrance exam"],
  },
  mtech: {
    about: "MTech takes you deeper into one branch and ends with a thesis. A GATE score opens government institutes and stipends. Many private universities admit without it.",
    suits: ["BTech and BE graduates", "Engineers who want research or design work", "People who want to teach engineering"],
  },
  "medical-ug": {
    about: "Every MBBS, BDS and AYUSH seat in India is filled through NEET-UG and official counselling. Your rank, category and home state decide what is open to you. There is no other door, whatever anyone offers.",
    suits: ["Class 12 students with Physics, Chemistry and Biology", "Students with a NEET-UG score who need help with counselling", "Repeaters planning the next attempt"],
  },
  "medical-pg": {
    about: "MD and MS seats are filled through NEET-PG, with all-India and state rounds. Branch, bond, stipend and deposit rules differ from state to state, so the order of your choices matters.",
    suits: ["MBBS graduates with a NEET-PG score", "Doctors in government service", "Doctors comparing all-India and state rounds"],
  },
};

/** Applies to every degree that can be studied in all three ways. */
export const modeFacts: { label: string; campus: string; online: string; distance: string }[] = [
  { label: "Classes", campus: "In person, most weekdays", online: "Live and recorded, on the internet", distance: "Books at home, with some contact classes" },
  { label: "Exams", campus: "On campus", online: "Online with a camera, or at a centre", distance: "At an exam centre" },
  { label: "Can you work full-time?", campus: "Rarely", online: "Yes", distance: "Yes" },
  { label: "Fee", campus: "Usually the highest", online: "In between", distance: "Usually the lowest" },
  { label: "What to check", campus: "UGC, and AICTE where it applies", online: "UGC list for your course and session", distance: "UGC list for your course and session" },
];
