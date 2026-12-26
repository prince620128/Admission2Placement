import { getProgram, type Program, type ProgramSlug } from "../programs.ts";
import type { LineId } from "../routes.ts";
import type { DegreeCode } from "./universities.ts";

export type CategoryId = "pg" | "ug" | "school" | "engineering" | "medical";

export type Category = { id: CategoryId; name: string; hi: string; tagLine: string };

export const categories: Category[] = [
  { id: "school", name: "10th and 12th", hi: "दसवीं और बारहवीं", tagLine: "Also if you failed" },
  { id: "ug", name: "UG courses", hi: "स्नातक", tagLine: "After 12th" },
  { id: "pg", name: "PG courses", hi: "स्नातकोत्तर", tagLine: "After graduation" },
  { id: "engineering", name: "Engineering", hi: "इंजीनियरिंग", tagLine: "Campus only" },
  { id: "medical", name: "Medical", hi: "मेडिकल", tagLine: "Through NEET" },
];

export type IconName =
  | "school" | "certificate" | "briefcase" | "chart" | "laptop" | "code" | "pen" | "calculator" | "flask"
  | "library" | "people" | "gear" | "chip" | "stethoscope" | "hospital";

export type Course = {
  slug: string;
  name: string;
  fullName: string;
  hi: string;
  category: CategoryId;
  line: LineId;
  icon: IconName;
  duration: string;
  /** How it can be studied, in a few words. */
  mode: string;
  /** The course type saved with an application. */
  program: ProgramSlug;
  /** Joins to UGC's list. Missing for courses that cannot be studied online or by distance. */
  degree?: DegreeCode;
  title: string;
  summary: string;
  eligibility: string[];
  subjects: string[];
  /** Used where the UGC list has no branches to show. */
  branches?: string[];
  after: string[];
  steps: Program["steps"];
  documents: string[];
  costs: Program["costs"];
  careful: string[];
  links: Program["links"];
  faqs: Program["faqs"];
  compareBoards?: boolean;
};

type Extra = Pick<Course, "fullName" | "category" | "icon" | "duration" | "mode" | "subjects" | "after"> &
  Partial<Pick<Course, "degree" | "branches">> & { faqs?: Program["faqs"] };

/** A course that already has its own application type. */
function fromProgram(slug: ProgramSlug, extra: Extra): Course {
  const p = getProgram(slug)!;
  const { title, summary, eligibility, steps, documents, costs, careful, links, compareBoards, name, hi, line } = p;
  return { slug, name, hi, line, title, summary, eligibility, steps, documents, costs, careful, links, compareBoards, program: slug, ...extra, faqs: [...p.faqs, ...(extra.faqs ?? [])] };
}

type DegreeInput = Pick<
  Course,
  "slug" | "name" | "fullName" | "hi" | "icon" | "duration" | "title" | "summary" | "eligibility" | "subjects" | "after" | "faqs"
> & { degree: DegreeCode };

/** A degree that shares the general UG or PG application type. */
function degree(category: "ug" | "pg", d: DegreeInput): Course {
  const base = getProgram(category === "ug" ? "ug-degrees" : "pg-degrees")!;
  return {
    category,
    line: "degrees",
    mode: "Campus, online or distance",
    program: base.slug,
    steps: base.steps,
    documents: base.documents,
    costs: base.costs,
    careful: base.careful,
    links: base.links,
    ...d,
    faqs: [...d.faqs, validDegree],
  };
}

const validDegree = {
  q: "Is an online or distance degree valid for government jobs?",
  a: "UGC treats it as equal to a campus degree if the university was recognised for that course and session. Each recruiter sets its own rules too, so read the job notice.",
};

export const courses: Course[] = [
  fromProgram("class-10", {
    fullName: "Secondary, through an open board",
    category: "school", icon: "school", duration: "1 year or more", mode: "Open schooling",
    subjects: ["One or two languages", "Mathematics", "Science and Technology", "Social Science", "Home Science, Painting, Business Studies and others"],
    after: ["Class 11 and 12 in any board that accepts you", "ITI trades and polytechnic diplomas", "Jobs that ask for a Class 10 pass"],
  }),
  fromProgram("class-12", {
    fullName: "Senior secondary, through an open board",
    category: "school", icon: "certificate", duration: "1 year or more", mode: "Open schooling",
    subjects: ["One or two languages", "Physics, Chemistry, Biology, Mathematics", "Accountancy, Business Studies, Economics", "History, Political Science, Geography, Sociology"],
    after: ["Any bachelor's degree your subjects allow", "Entrance exams, if you meet their rules", "Jobs that ask for a Class 12 pass"],
  }),
  fromProgram("bba", {
    fullName: "Bachelor of Business Administration",
    category: "ug", icon: "briefcase", duration: "3 years, or 4 with honours", mode: "Campus, online or distance", degree: "bba",
    subjects: ["Principles of management", "Accounting and finance", "Marketing", "Business law", "Economics", "Human resources"],
    after: ["MBA or another master's", "Junior roles in sales, operations, HR and banking", "Your family's or your own business"],
    faqs: [validDegree],
  }),
  degree("ug", {
    slug: "bca", degree: "bca", name: "BCA", fullName: "Bachelor of Computer Applications", hi: "बीसीए", icon: "code", duration: "3 years, or 4 with honours",
    title: "BCA admission, on campus, online or by distance",
    summary: "A computer degree without the engineering route. You learn programming, databases and web work, then move to a job or an MCA.",
    eligibility: ["Class 12 pass in any stream at most universities", "Mathematics in Class 12 at some universities", "Minimum marks set by the university"],
    subjects: ["Programming in C, Java and Python", "Data structures", "Databases", "Computer networks", "Web development", "Mathematics"],
    after: ["MCA or an MSc in a computer subject", "Junior developer, testing and support roles", "MBA, for a move into management"],
    faqs: [{ q: "Is BCA the same as BTech in Computer Science?", a: "No. BTech is a four-year engineering degree and cannot be done online or by distance. BCA is a computer applications degree, and it can." }],
  }),
  degree("ug", {
    slug: "bcom", degree: "bcom", name: "BCom", fullName: "Bachelor of Commerce", hi: "बीकॉम", icon: "calculator", duration: "3 years, or 4 with honours",
    title: "BCom admission, on campus, online or by distance",
    summary: "Accounts, tax and business law. Many students keep it running next to CA, CS or CMA, or next to a job.",
    eligibility: ["Class 12 pass, commerce preferred at some universities", "Minimum marks set by the university", "CUET score for many central university campuses"],
    subjects: ["Financial accounting", "Cost accounting", "Income tax and GST", "Company law", "Economics", "Auditing"],
    after: ["CA, CS or CMA", "MCom or MBA", "Accounts, banking and tax support roles"],
    faqs: [{ q: "Can I do BCom and CA together?", a: "Many students do. An online or distance BCom leaves more time, but check that exam dates do not clash." }],
  }),
  degree("ug", {
    slug: "ba", degree: "ba", name: "BA", fullName: "Bachelor of Arts", hi: "बीए", icon: "pen", duration: "3 years, or 4 with honours",
    title: "BA admission, on campus, online or by distance",
    summary: "Open to every stream after Class 12. A common choice for government exam preparation, teaching and law.",
    eligibility: ["Class 12 pass in any stream", "Minimum marks set by the university", "CUET score for many central university campuses"],
    subjects: ["English, Hindi or another language", "History", "Political Science", "Economics", "Sociology", "Public Administration"],
    after: ["Government exams that ask for any degree", "BEd, LLB, MA or MBA", "Work in offices, media and social organisations"],
    faqs: [{ q: "Can I prepare for UPSC or SSC with a distance BA?", a: "Yes. These exams ask for a degree from a recognised university. Keep proof that your course was on the UGC list." }],
  }),
  degree("ug", {
    slug: "bsc", degree: "bsc", name: "BSc", fullName: "Bachelor of Science", hi: "बीएससी", icon: "flask", duration: "3 years, or 4 with honours",
    title: "BSc admission, mostly on campus",
    summary: "A science degree. Lab subjects mean the choice of online and distance courses is smaller than for BA or BCom.",
    eligibility: ["Class 12 pass with science subjects for most courses", "Mathematics for Maths, Statistics and Data Science", "CUET score for many central university campuses"],
    subjects: ["Physics, Chemistry and Mathematics", "Botany and Zoology", "Computer Science or Data Science", "Statistics"],
    after: ["MSc, MCA or MBA", "BEd, to teach in schools", "Lab, quality and data support roles"],
    faqs: [{ q: "Do distance BSc courses have practicals?", a: "Lab subjects do, at a centre the university gives you. Ask where the centre is before you enrol." }],
  }),
  fromProgram("mba", {
    fullName: "Master of Business Administration",
    category: "pg", icon: "chart", duration: "2 years", mode: "Campus, online or distance", degree: "mba",
    subjects: ["Marketing", "Finance and accounting", "Human resources", "Operations", "Business analytics", "Strategy"],
    after: ["Team lead and manager roles", "A move into marketing, finance, HR or operations", "Your own business"],
    faqs: [
      { q: "Can I do an MBA without CAT?", a: "Yes. Most online and distance MBAs have no CAT. Some universities run their own test. Top campus institutes do need an exam score." },
      validDegree,
    ],
  }),
  degree("pg", {
    slug: "mca", degree: "mca", name: "MCA", fullName: "Master of Computer Applications", hi: "एमसीए", icon: "laptop", duration: "2 years",
    title: "MCA admission, on campus, online or by distance",
    summary: "A two-year computer master's for BCA graduates, and for other graduates who studied Mathematics.",
    eligibility: ["BCA or a computer science degree", "Or another bachelor's with Mathematics in Class 12 or graduation", "Bridge courses at some universities if your degree was not in computers"],
    subjects: ["Algorithms and data structures", "Software engineering", "Databases and data mining", "Networks and cyber security", "Web and cloud", "AI and machine learning"],
    after: ["Software developer and tester", "Data, cloud and security roles", "Teaching or a PhD"],
    faqs: [{ q: "Can I do MCA after BA or BCom?", a: "At some universities, yes, if you had Mathematics in Class 12 or in your degree. IGNOU, for example, adds two bridge courses." }],
  }),
  degree("pg", {
    slug: "ma", degree: "ma", name: "MA", fullName: "Master of Arts", hi: "एमए", icon: "pen", duration: "2 years",
    title: "MA admission, on campus, online or by distance",
    summary: "The widest choice of online and distance courses in the UGC list, from English and Hindi to Education and Public Policy.",
    eligibility: ["Bachelor's degree in any subject for many MA courses", "A related subject for some, such as Economics or Psychology", "CUET-PG or a university test for many campus seats"],
    subjects: ["Core papers in your subject", "Research methods", "Electives", "A project or dissertation at many universities"],
    after: ["UGC-NET and college teaching", "PhD", "BEd, to teach in schools", "Policy, media and social sector roles"],
    faqs: [{ q: "Can I change my subject for an MA?", a: "Often, yes. English, History and Political Science are usually open to all graduates. The university decides." }],
  }),
  degree("pg", {
    slug: "mcom", degree: "mcom", name: "MCom", fullName: "Master of Commerce", hi: "एमकॉम", icon: "calculator", duration: "2 years",
    title: "MCom admission, on campus, online or by distance",
    summary: "Advanced accounts, finance and tax. Useful for teaching commerce and for growth in accounts roles.",
    eligibility: ["BCom or a related degree at most universities", "Any bachelor's degree at some, such as IGNOU", "Minimum marks set by the university"],
    subjects: ["Advanced accounting", "Financial management", "Direct and indirect tax", "Business environment", "Research methods"],
    after: ["UGC-NET and college teaching", "Accounts, audit and finance roles", "PhD"],
    faqs: [{ q: "MCom or MBA in Finance?", a: "MCom goes deeper into accounts and suits teaching. An MBA is broader and suits management roles. The MBA usually costs more." }],
  }),
  degree("pg", {
    slug: "msc", degree: "msc", name: "MSc", fullName: "Master of Science", hi: "एमएससी", icon: "flask", duration: "2 years",
    title: "MSc admission, on campus, online or by distance",
    summary: "For science and maths graduates. Mathematics, Data Science and Computer Science are the easiest to find online.",
    eligibility: ["BSc or another degree in a related subject", "Minimum marks set by the university", "CUET-PG, IIT JAM or a university test for many campus seats"],
    subjects: ["Core papers in your subject", "Lab or computer work", "Electives", "A project or dissertation"],
    after: ["CSIR-NET, teaching and research", "Data, lab and quality roles", "PhD"],
    faqs: [{ q: "Can I do MSc after BA or BCom?", a: "Usually not in science subjects. Some Mathematics, Statistics and Data Science courses accept graduates who studied Mathematics." }],
  }),
  degree("pg", {
    slug: "msw", degree: "msw", name: "MSW", fullName: "Master of Social Work", hi: "एमएसडब्ल्यू", icon: "people", duration: "2 years",
    title: "MSW admission, on campus, online or by distance",
    summary: "For work with NGOs, hospitals, schools and government schemes. Fieldwork is part of the course in every mode.",
    eligibility: ["Bachelor's degree in any subject at most universities", "Minimum marks set by the university"],
    subjects: ["Social work practice", "Community development", "Counselling", "Social policy", "Fieldwork", "Research project"],
    after: ["NGO and CSR project roles", "Medical and school social worker", "Counselling and welfare schemes"],
    faqs: [{ q: "Is fieldwork needed in a distance MSW?", a: "Yes. You do it near your home under a supervisor. Ask the university who arranges the placement." }],
  }),
  degree("pg", {
    slug: "blis", degree: "blis", name: "BLIS", fullName: "Bachelor of Library and Information Science", hi: "बीलिस", icon: "library", duration: "1 year",
    title: "BLIS (BLib) admission after graduation",
    summary: "A one-year professional degree for library jobs. You need a bachelor's degree first.",
    eligibility: ["Bachelor's degree in any subject", "50% marks at IGNOU, 45% for reserved categories", "Or a library diploma or two years of library work, at IGNOU"],
    subjects: ["Library management", "Classification and cataloguing", "Reference services", "Computers in libraries"],
    after: ["Library assistant and librarian posts", "MLIS"],
    faqs: [{ q: "Can I do BLIS straight after Class 12?", a: "Not the one-year course. It needs a bachelor's degree." }],
  }),
  degree("pg", {
    slug: "mlis", degree: "mlis", name: "MLIS", fullName: "Master of Library and Information Science", hi: "एमलिस", icon: "library", duration: "1 year",
    title: "MLIS (MLib) admission after BLIS",
    summary: "The next step after BLIS, for college, university and research libraries.",
    eligibility: ["BLIS or BLib degree", "Minimum marks set by the university"],
    subjects: ["Information systems", "Digital libraries", "Research methods", "Library networks"],
    after: ["College and university librarian posts, with UGC-NET where asked", "PhD"],
    faqs: [{ q: "Can I do MLIS without BLIS?", a: "Usually not in the one-year course. It asks for a library science degree." }],
  }),
  fromProgram("btech", {
    fullName: "Bachelor of Technology",
    category: "engineering", icon: "gear", duration: "4 years, or 3 after a diploma", mode: "Campus only",
    subjects: ["Mathematics, Physics and Chemistry in the first year", "Branch subjects from the second year", "Labs and workshops", "Internship and final project"],
    branches: ["Computer Science", "Mechanical", "Civil", "Electrical", "Electronics and Communication", "Information Technology"],
    after: ["Engineer roles through campus or open hiring", "GATE, for MTech and public sector jobs", "MBA"],
  }),
  fromProgram("mtech", {
    fullName: "Master of Technology",
    category: "engineering", icon: "chip", duration: "2 years", mode: "Campus only",
    subjects: ["Advanced branch subjects", "Electives", "Research methods", "A year-long thesis at most institutes"],
    branches: ["Computer Science", "VLSI and Embedded Systems", "Structural Engineering", "Thermal Engineering", "Power Systems"],
    after: ["Research and design roles", "College teaching", "PhD"],
  }),
  fromProgram("medical-ug", {
    fullName: "MBBS, BDS and AYUSH degrees",
    category: "medical", icon: "stethoscope", duration: "5.5 years for MBBS, with internship", mode: "Campus only",
    subjects: ["Anatomy, Physiology and Biochemistry", "Pathology and Pharmacology", "Medicine, Surgery and other clinical subjects", "One-year internship"],
    branches: ["MBBS", "BDS", "BAMS", "BHMS", "BUMS"],
    after: ["Registered medical practice", "NEET-PG, for MD or MS", "Government medical services"],
  }),
  fromProgram("medical-pg", {
    fullName: "MD, MS and PG diploma",
    category: "medical", icon: "hospital", duration: "3 years for MD and MS", mode: "Campus only",
    subjects: ["Clinical training in your branch", "Seminars and case work", "Thesis"],
    branches: ["General Medicine", "General Surgery", "Paediatrics", "Radiology", "Anaesthesia", "Orthopaedics"],
    after: ["Specialist practice", "Super-specialty courses through NEET-SS", "Medical college teaching"],
  }),
];

const bySlug = new Map(courses.map((c) => [c.slug, c]));
export const getCourse = (slug: string) => bySlug.get(slug);
export const courseFor = (code: DegreeCode) => courses.find((c) => c.degree === code);
export const coursesIn = (id: CategoryId) => courses.filter((c) => c.category === id);
