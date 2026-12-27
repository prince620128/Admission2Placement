import type { IconId } from "../components/icon.tsx";

/** What the business does, from the first form to the first job. */
export const stages: { id: string; name: string; text: string; href: string; photo: "students" | "circuit" | "office" }[] = [
  { id: "admission", name: "Admission", text: "Choose a recognised course and join it, with the full fee in front of you.", href: "/courses", photo: "students" },
  { id: "training", name: "Training", text: "Learn the skills that employers ask for in the work you want.", href: "/placement#training", photo: "circuit" },
  { id: "placement", name: "Placement", text: "Apply for jobs and prepare for interviews with our help.", href: "/placement#placement", photo: "office" },
];

/** Fields of work, and the courses here that lead to each. The roles are the ones on those course pages. */
export const fields: { name: string; roles: string; icon: IconId; courses: string[] }[] = [
  { name: "Software and data", roles: "Developer, tester, cloud, security and support", icon: "code", courses: ["bca", "mca", "btech"] },
  { name: "Management", roles: "Sales, marketing, HR, finance and operations", icon: "chart", courses: ["bba", "mba"] },
  { name: "Accounts and banking", roles: "Accounts, audit, tax and banking", icon: "calculator", courses: ["bcom", "mcom"] },
  { name: "Engineering", roles: "Engineer, design and research", icon: "gear", courses: ["btech", "mtech"] },
  { name: "Science and labs", roles: "Lab, quality and data support", icon: "flask", courses: ["bsc", "msc"] },
  { name: "Social work", roles: "NGO, CSR, hospital and school roles", icon: "people", courses: ["msw", "ba"] },
];

/** What to have on paper before paying for any training. */
export const inWriting = [
  "The training's name, length and class timings",
  "The full fee, and when you can get it back",
  "The work, the city and the salary you were told about",
  "What you must do first: attendance, tests and marks",
  "What happens if you are not placed",
];

/** The parts of a yearly package, in plain words. */
export const packageParts = [
  { name: "Fixed pay", text: "Paid every month. This is the number to compare." },
  { name: "Variable pay", text: "Paid only if you or the company meet a target. It can be zero." },
  { name: "Joining bonus", text: "Paid once. Often returned if you leave early." },
  { name: "PF and gratuity", text: "Counted in the package, but not in your monthly bank credit." },
];

export const placementFaqs = [
  { q: "Do I have to take admission through you to join the training?", a: "Tell us your last exam and what you are doing now. We will say on the call which training you can join and when it starts." },
  { q: "Which salary should I expect?", a: "It depends on the work, the city, the company and your own skills. Ask for the monthly fixed pay of students who did the same training last year, and how many students were in that group." },
  { q: "What should I check in a job offer?", a: "The company's name and address, your role, the fixed pay, the city, the joining date and any bond. A real employer does not ask you to pay for the job." },
];
