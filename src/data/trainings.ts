import type { IconId } from "../components/icon.tsx";

export type TrackId = "full-stack" | "ai" | "cloud" | "sap" | "enterprise" | "testing";

export const tracks: { id: TrackId; name: string; icon: IconId }[] = [
  { id: "full-stack", name: "Full stack", icon: "code" },
  { id: "ai", name: "Generative AI", icon: "spark" },
  { id: "cloud", name: "Cloud and data", icon: "chart" },
  { id: "sap", name: "SAP", icon: "calculator" },
  { id: "enterprise", name: "Business software", icon: "briefcase" },
  { id: "testing", name: "Testing and security", icon: "shield" },
];

/** Training subjects. `pay` is a rough range for the job in India, in lakh a year. It is not our placement record. */
export type Training = { slug: string; months: number; pay: string; name: string; track: TrackId; text: string; skills: string[]; roles: string };
export const trainings: Training[] = [
  { slug: "python-full-stack", months: 3, pay: "4–10", name: "Python full stack", track: "full-stack", text: "Build a website from the database to the screen, using Python.", skills: ["Python", "Django", "React"], roles: "Python developer, full stack developer" },
  { slug: "java-full-stack", months: 3, pay: "4–10", name: "Java full stack", track: "full-stack", text: "Write the kind of large systems that banks and big companies run on.", skills: ["Java", "Spring Boot", "SQL"], roles: "Java developer, back-end developer" },
  { slug: "dotnet", months: 3, pay: "4–9", name: ".NET development", track: "full-stack", text: "Make web and office software with Microsoft's tools.", skills: ["C#", "ASP.NET Core", "SQL Server"], roles: ".NET developer, web developer" },
  { slug: "generative-ai", months: 3, pay: "6–15", name: "Generative AI", track: "ai", text: "Build apps that answer questions and do tasks using AI models.", skills: ["Python", "AI model APIs", "Vector search"], roles: "AI application developer" },
  { slug: "azure-data", months: 3, pay: "5–14", name: "Azure data engineering", track: "cloud", text: "Collect, clean and move company data on Microsoft's cloud.", skills: ["SQL", "Data Factory", "Databricks"], roles: "Data engineer, ETL developer" },
  { slug: "google-cloud-data", months: 3, pay: "5–13", name: "Google Cloud data engineering", track: "cloud", text: "Handle very large data sets on Google's cloud.", skills: ["SQL", "BigQuery", "Dataflow"], roles: "Data engineer, cloud engineer" },
  { slug: "snowflake", months: 3, pay: "5–13", name: "Snowflake", track: "cloud", text: "Store company data in one place and prepare it for reports.", skills: ["SQL", "Snowflake", "Data modelling"], roles: "Snowflake developer, data engineer" },
  { slug: "devops", months: 3, pay: "5–12", name: "DevOps", track: "cloud", text: "Release software safely and keep it running.", skills: ["Linux", "Docker", "Jenkins"], roles: "DevOps engineer, cloud engineer" },
  { slug: "sap-abap", months: 3, pay: "4–10", name: "SAP ABAP", track: "sap", text: "Write and change programs inside SAP.", skills: ["ABAP", "S/4HANA", "Reports"], roles: "SAP technical consultant" },
  { slug: "sap-fico", months: 3, pay: "4–10", name: "SAP FICO", track: "sap", text: "Set up accounts and cost control in SAP. Suits BCom and MCom students.", skills: ["Accounting", "SAP FI", "SAP CO"], roles: "SAP finance consultant" },
  { slug: "sap-cpi", months: 3, pay: "5–12", name: "SAP CPI", track: "sap", text: "Connect SAP with the other software a company uses.", skills: ["SAP BTP", "Integration", "APIs"], roles: "SAP integration consultant" },
  { slug: "power-platform", months: 3, pay: "4–10", name: "Microsoft Power Platform", track: "enterprise", text: "Make office apps and automatic workflows with very little code.", skills: ["Power Apps", "Power Automate", "Dataverse"], roles: "Power Platform developer" },
  { slug: "servicenow", months: 4, pay: "4–10", name: "ServiceNow", track: "enterprise", text: "Build the system a company uses to handle support requests.", skills: ["ServiceNow", "JavaScript", "Workflows"], roles: "ServiceNow developer, admin" },
  { slug: "salesforce", months: 3, pay: "4–10", name: "Salesforce", track: "enterprise", text: "Set up and extend the software that sales teams work in.", skills: ["Salesforce admin", "Apex", "Reports"], roles: "Salesforce admin, developer" },
  { slug: "oracle-financials", months: 3, pay: "5–12", name: "Oracle Fusion Financials", track: "enterprise", text: "Run a company's accounts on Oracle's cloud.", skills: ["General ledger", "Payables", "Receivables"], roles: "Oracle finance consultant" },
  { slug: "oracle-hcm", months: 3, pay: "4–10", name: "Oracle Fusion HCM", track: "enterprise", text: "Manage staff records and leave on Oracle's cloud. Suits HR students.", skills: ["Core HR", "Absence", "Reports"], roles: "Oracle HR consultant" },
  { slug: "cyber-security", months: 3, pay: "4–10", name: "Cyber security", track: "testing", text: "Find weak points in networks and defend them.", skills: ["Networking", "Wireshark", "Nmap"], roles: "Security analyst, SOC analyst" },
  { slug: "software-testing", months: 4, pay: "3.5–8", name: "Software testing", track: "testing", text: "Check software by hand, then teach the computer to check it.", skills: ["Manual testing", "Selenium", "Java"], roles: "QA engineer, test engineer" },
];

export const startingPoints: { name: string; text: string; icon: IconId; hint: string }[] = [
  { name: "Fresh graduate", text: "You have the degree but no work to show. Start from the basics and leave with a project of your own.", icon: "certificate", hint: "Full stack, testing" },
  { name: "Gap in your career", text: "Out of work for a year or more? Refresh your skills and practise how to talk about the gap.", icon: "clock", hint: "Testing, Salesforce" },
  { name: "Not from computers", text: "Your knowledge of accounts, HR or sales is useful in business software. You may not need to code.", icon: "compare", hint: "SAP FICO, Oracle, Salesforce" },
  { name: "Working already", text: "Tired of support work or an old technology? Learn a newer one beside your job.", icon: "laptop", hint: "Cloud, DevOps, AI" },
];

export const phases = [
  { name: "Learn the basics", text: "The ideas behind the work, from the start, so nothing later is guesswork." },
  { name: "Use the real tools", text: "The software and methods that people in that job use every day." },
  { name: "Build a project", text: "One complete piece of work that you can open and explain in an interview." },
];

export const mode = "Online or classroom";
export const payNote = "Pay is a rough range for these jobs in India, in lakh rupees a year. It is not a promise or our placement record.";

export const journey = [
  { name: "Career call", text: "We match your background and goals to a training and a fee plan." },
  { name: "Join and try", text: "Begin with a demo period. Continue once the training feels right." },
  { name: "Train in 3 parts", text: "The basics, the real tools and one complete project." },
  { name: "Get interview-ready", text: "A new resume, practice interviews and speaking practice." },
  { name: "Placed", text: "We line up interviews and keep helping until you accept an offer." },
];

export const yourPart: { name: string; text: string; icon: IconId }[] = [
  { name: "Attend and take part", text: "Come to every class and work on how you speak and present.", icon: "people" },
  { name: "Keep improving", text: "Use the notes from your trainer, your tests and practice interviews.", icon: "chart" },
  { name: "Finish your work", text: "Complete each task and project on time.", icon: "checklist" },
];

export const ourPart = [
  { name: "Help that does not expire", text: "Interviews, referrals and coaching go on until you accept an offer." },
  { name: "Practice until you are ready", text: "Technical and HR rounds with feedback, as many times as you need." },
  { name: "A written refund rule", text: "The refund terms of your plan are in your agreement. You get it before you pay." },
];

/** Fee plans, as set by the owner on 27 December 2026. */
export const plans: { name: string; mode: string; fee: string; line: string; who: string; points: string[]; pay: [string, string][] }[] = [
  {
    name: "Classic", mode: "Classroom", fee: "₹4.25L", line: "Pay most of it after you get a job.", who: "For people who are not working now",
    points: ["All classes in person", "Placement help until you are placed", "Speaking and interview practice included", "Balance only after you get a job"],
    pay: [["When you join", "₹5,000"], ["During training", "Nothing more"], ["After you are placed", "Balance"]],
  },
  {
    name: "Premium", mode: "Online, or part classroom", fee: "₹3.50L", line: "Pay in smaller parts.", who: "We confirm on the call if you can join",
    points: ["Live classes, online or mixed", "7-day demo period first", "Placement help until you are placed", "Speaking and interview practice included"],
    pay: [["When you join", "₹5,000"], ["After the 7-day demo", "₹45,000"], ["Before placement", "₹1,00,000"], ["After you are placed", "Balance"]],
  },
  {
    name: "Elite", mode: "Evenings and weekends", fee: "₹3.0–3.5L", line: "Learn beside your job.", who: "For people who are working now",
    points: ["Evening and weekend batches", "Pay part by part", "Help with your next job move", "Speaking and interview practice included"],
    pay: [["When you join", "₹1–1.5L"], ["Balance", "As written in your agreement"]],
  },
  {
    name: "Zen", mode: "At your own pace", fee: "₹75K", line: "The lowest fee.", who: "For fresh graduates who can study on their own",
    points: ["Study at your own pace, with a mentor", "The same three parts", "A real project to show", "Pay as you finish each part"],
    pay: [["Each part", "Pay as you go"]],
  },
];

export const joiningFaqs = [
  { q: "I have a career gap of 3 years or more. Can I still join?", a: "Yes. Tell us about the gap on the call. We plan your training around it and practise how you will explain it in interviews." },
  { q: "What does placement help include?", a: "Your resume, practice interviews, referrals and interviews with companies, until you accept an offer. The employer makes the final decision, so your effort matters too." },
  { q: "Are classes online or in a classroom?", a: "Both. Classic is in a classroom, Premium is online or mixed, Elite runs in the evenings and on weekends, and Zen is at your own pace." },
  { q: "Can I change my plan during training?", a: "Ask us before the next payment is due. We will tell you the new fee and dates in writing." },
  { q: "What if I am not placed?", a: "Interviews, referrals and coaching continue. Your agreement also states the refund terms of your plan. Read them before you pay." },
  { q: "What happens on the free career call?", a: "We ask about your studies, work and goals, then suggest a training and a plan. You do not have to join." },
  { q: "Is there any charge besides the training fee?", a: "Any other charge, including one for placement, must be written in your agreement before you pay. If it is not there, do not pay it." },
  { q: "What should I check in a job offer?", a: "The company's name and address, your role, the fixed pay, the city, the joining date and any bond. A real employer does not ask you to pay for the job." },
];
