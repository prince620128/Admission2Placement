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

/** Training subjects. Length, fee and salary stay out until the business gives its own. */
export const trainings: { name: string; track: TrackId; text: string; skills: string[]; roles: string }[] = [
  { name: "Python full stack", track: "full-stack", text: "Build a website from the database to the screen, using Python.", skills: ["Python", "Django", "React"], roles: "Python developer, full stack developer" },
  { name: "Java full stack", track: "full-stack", text: "Write the kind of large systems that banks and big companies run on.", skills: ["Java", "Spring Boot", "SQL"], roles: "Java developer, back-end developer" },
  { name: ".NET development", track: "full-stack", text: "Make web and office software with Microsoft's tools.", skills: ["C#", "ASP.NET Core", "SQL Server"], roles: ".NET developer, web developer" },
  { name: "Generative AI", track: "ai", text: "Build apps that answer questions and do tasks using AI models.", skills: ["Python", "AI model APIs", "Vector search"], roles: "AI application developer" },
  { name: "Azure data engineering", track: "cloud", text: "Collect, clean and move company data on Microsoft's cloud.", skills: ["SQL", "Data Factory", "Databricks"], roles: "Data engineer, ETL developer" },
  { name: "Google Cloud data engineering", track: "cloud", text: "Handle very large data sets on Google's cloud.", skills: ["SQL", "BigQuery", "Dataflow"], roles: "Data engineer, cloud engineer" },
  { name: "Snowflake", track: "cloud", text: "Store company data in one place and prepare it for reports.", skills: ["SQL", "Snowflake", "Data modelling"], roles: "Snowflake developer, data engineer" },
  { name: "DevOps", track: "cloud", text: "Release software safely and keep it running.", skills: ["Linux", "Docker", "Jenkins"], roles: "DevOps engineer, cloud engineer" },
  { name: "SAP ABAP", track: "sap", text: "Write and change programs inside SAP.", skills: ["ABAP", "S/4HANA", "Reports"], roles: "SAP technical consultant" },
  { name: "SAP FICO", track: "sap", text: "Set up accounts and cost control in SAP. Suits BCom and MCom students.", skills: ["Accounting", "SAP FI", "SAP CO"], roles: "SAP finance consultant" },
  { name: "SAP CPI", track: "sap", text: "Connect SAP with the other software a company uses.", skills: ["SAP BTP", "Integration", "APIs"], roles: "SAP integration consultant" },
  { name: "Microsoft Power Platform", track: "enterprise", text: "Make office apps and automatic workflows with very little code.", skills: ["Power Apps", "Power Automate", "Dataverse"], roles: "Power Platform developer" },
  { name: "ServiceNow", track: "enterprise", text: "Build the system a company uses to handle support requests.", skills: ["ServiceNow", "JavaScript", "Workflows"], roles: "ServiceNow developer, admin" },
  { name: "Salesforce", track: "enterprise", text: "Set up and extend the software that sales teams work in.", skills: ["Salesforce admin", "Apex", "Reports"], roles: "Salesforce admin, developer" },
  { name: "Oracle Fusion Financials", track: "enterprise", text: "Run a company's accounts on Oracle's cloud.", skills: ["General ledger", "Payables", "Receivables"], roles: "Oracle finance consultant" },
  { name: "Oracle Fusion HCM", track: "enterprise", text: "Manage staff records and leave on Oracle's cloud. Suits HR students.", skills: ["Core HR", "Absence", "Reports"], roles: "Oracle HR consultant" },
  { name: "Cyber security", track: "testing", text: "Find weak points in networks and defend them.", skills: ["Networking", "Wireshark", "Nmap"], roles: "Security analyst, SOC analyst" },
  { name: "Software testing", track: "testing", text: "Check software by hand, then teach the computer to check it.", skills: ["Manual testing", "Selenium", "Java"], roles: "QA engineer, test engineer" },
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

export const journey = [
  { name: "Talk to us", text: "Tell us your last exam, your experience and the work you want." },
  { name: "Pick a training", text: "See the length, fee and refund rule in writing, then decide." },
  { name: "Train", text: "Basics, real tools and one project." },
  { name: "Prepare", text: "Your resume, practice interviews and how to speak in them." },
  { name: "Apply", text: "We help you find openings and prepare for each interview." },
];

export const yourPart = [
  { name: "Attend every class", text: "Missed classes are the hardest thing to make up." },
  { name: "Finish your project", text: "It is what interviewers will ask you about." },
  { name: "Act on feedback", text: "Use the notes from each practice interview in the next one." },
];
