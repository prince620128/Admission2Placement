// Turns UGC's "Recognised Programmes" page into src/data/catalog/universities.json.
// 1. Save https://deb.ugc.ac.in/Home/HEI_Prog_List as an .html file.
// 2. node scripts/import-ugc.mjs <file.html> 2026-27
import { readFileSync, writeFileSync } from "node:fs";

const [file, year] = process.argv.slice(2);
if (!file || !year) throw new Error("Usage: node scripts/import-ugc.mjs <file.html> <year>");

const decode = (s) =>
  s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;|&#x27;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, " ").trim();

// Names that are cut short or misspelled in the UGC table.
const NAMES = {
  "Manipal University|Rajasthan": "Manipal University Jaipur",
  "Amity University|Rajasthan": "Amity University Rajasthan",
  "Amity University|Uttar Pradesh": "Amity University Uttar Pradesh",
  "Christ|Karnataka": "CHRIST (Deemed to be University)",
  "Yenepoya|Karnataka": "Yenepoya (Deemed to be University)",
  "St. Aloysius|Karnataka": "St Aloysius (Deemed to be University)",
  "Graphic Era|Uttarakhand": "Graphic Era (Deemed to be University)",
  "D.Y. Patil|Maharashtra": "D.Y. Patil (Deemed to be University)",
  "DR. D.Y. PATIL VIDYAPEETH|Maharashtra": "Dr. D.Y. Patil Vidyapeeth",
  "SYMBIOSIS International|Maharashtra": "Symbiosis International (Deemed University)",
  "SVKM's Narsee Monjee Institute of Management Studies|Maharashtra": "Narsee Monjee Institute of Management Studies (NMIMS)",
  "Maharishi Markandeshwar|Haryana": "Maharishi Markandeshwar (Deemed to be University)",
  "JAIN(Deemed-to- be University)|Karnataka": "JAIN (Deemed-to-be University)",
  "Indira Gandhi National Open University|Delhi": "Indira Gandhi National Open University (IGNOU)",
  "Sikkim- Manipal University|Sikkim": "Sikkim Manipal University",
  "Shri Ramasamy Memorial University|Sikkim": "SRM University Sikkim",
  "ManavRachna International Institute of Research & Studies|Haryana": "Manav Rachna International Institute of Research & Studies",
  "JAWAHARLAL NEHRU UNIVERSITY|Delhi": "Jawaharlal Nehru University",
  "ACHARYA NAGARJUNA UNIVERSITY|Andhra Pradesh": "Acharya Nagarjuna University",
  "MAHATMA JYOTIBA PHULE ROHILKHAND UNIVERSITY|Uttar Pradesh": "Mahatma Jyotiba Phule Rohilkhand University",
  "DR. B.R. AMBEDKAR UNIVERSITY|Uttar Pradesh": "Dr. B.R. Ambedkar University, Agra",
  "SRI RAMACHANDRA INSTITUTE OF HIGHER EDUCATION AND RESEARCH, CHENNAI, TAMILNADU|Tamil Nadu": "Sri Ramachandra Institute of Higher Education and Research",
  "KAVIKULAGURU KALIDAS SANSKRIT UNIVERSITY, RAMTEK DIST NAGPUR|Maharashtra": "Kavikulaguru Kalidas Sanskrit University, Ramtek",
  "U.P Rajarshi tandon open university|Uttar Pradesh": "U.P. Rajarshi Tandon Open University",
  "M.P.Bhoj (open) University|Madhya Pradesh": "M.P. Bhoj (Open) University",
  "Jharkhand State Open Univesity|Jharkhand": "Jharkhand State Open University",
  "Gujarat Technlogical University|Gujarat": "Gujarat Technological University",
  "Atlas skilltech University|Maharashtra": "ATLAS SkillTech University",
  "Vignan`s Foundation for Science, Technology and Research|Andhra Pradesh": "Vignan's Foundation for Science, Technology and Research",
  "Tamilnadu Open University|Tamil Nadu": "Tamil Nadu Open University",
  "Reva University|Karnataka": "REVA University",
  "Sage University|Madhya Pradesh": "SAGE University",
  "Shoolini University of Biotechnology and Management Sciences|Himachal Pradesh": "Shoolini University",
  "G.L.A. University|Uttar Pradesh": "GLA University",
};

const TYPES = [
  [/open/i, "Open university"], [/central/i, "Central university"], [/state/i, "State university"],
  [/deemed/i, "Deemed university"], [/private/i, "Private university"],
];

const COURSES = [
  ["bed", /^(BACHELOR OF EDUCATION|B\.? ?ED)/], ["blis", /^BACHELOR OF LIBRARY/], ["bsw", /^BACHELOR OF SOCIAL/],
  ["bba", /^(BACHELOR OF BUS|BACHELOR OF MANAGEMENT|B\.? ?B\.? ?A)/], ["bca", /^(BACHELOR OF COMPUTER A|B\.? ?C\.? ?A)/],
  ["bcom", /^(BACHE?L?OR OF COMMERCE|B\.? ?COM)/], ["bsc", /^(BACHELOR OF SCIENCE|B\.? ?SC)/], ["ba", /^(BACHELOR OF ARTS|B\.? ?A\b)/],
  ["mlis", /^MASTER OF LIBRARY/], ["msw", /^MASTER OF SOCIAL/], ["mba", /^(MASTERS? OF BUS|M\.? ?B\.? ?A)/],
  ["mca", /^(MASTERS? OF COMPUTER A|M\.? ?C\.? ?A)/], ["mcom", /^(MASTERS? OF COMMERCE|M\.? ?COM)/],
  ["msc", /^(MASTERS? OF SCIENCE|M\.? ?SC)/], ["ma", /^(MASTERS? OF ARTS|M\.? ?A\b)/],
];

const SMALL = new Set(["of", "and", "in", "the", "for", "with", "to", "on"]);
const KEEP = new Set(["AI", "IT", "HR", "BA", "MA", "BBA", "MBA", "BCA", "MCA", "ML", "UG", "PG", "II", "III", "NEP", "HRM", "VLSI", "GIS", "ACCA", "CMA", "UI", "UX"]);
const title = (s) =>
  s.toLowerCase().replace(/[a-z][a-z']*/g, (w, i) => (KEEP.has(w.toUpperCase()) ? w.toUpperCase() : i && SMALL.has(w) ? w : w[0].toUpperCase() + w.slice(1)));

// Spelling slips in UGC's own list.
const SPELLING = { ADMINISTARTION: "ADMINISTRATION", ADMINSTRATION: "ADMINISTRATION", BACHEOR: "BACHELOR", BUSIESS: "BUSINESS", JOURANALISM: "JOURNALISM" };
const spell = (s) => s.replace(/[a-z]+/gi, (w) => SPELLING[w.toUpperCase()] ?? w);

const slug = (s) => s.toLowerCase().replace(/\(deemed[^)]*\)/g, "").replace(/['’`.]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function specialisation(name) {
  const inside = [...name.matchAll(/\(([^()]+)\)/g)].map((m) => m[1]);
  const dash = name.match(/[-–] ?([A-Z][^()\d]{3,})$/i)?.[1];
  const found = [...inside, ...(inside.length ? [] : [dash])].filter(Boolean).map((s) => s.trim())
    .filter((s) => !/^(general|hons?\.?|honours|hons\. ?with research|\d.*|four.*|three.*|.*years?.*|.*duration.*|combination.*|revised.*)$/i.test(s));
  return found.length ? title(found.join(", ")) : null;
}

const html = readFileSync(file, "utf8");
const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((c) => decode(c[1])));
const wanted = rows.filter((r) => r.length === 9 && r[1] === year && r[4] && !/^TEST /.test(r[4]));

const out = new Map();
for (const [, , , mode, rawName, type, state, listed, level] of wanted) {
  const programme = spell(listed);
  const key = `${rawName}|${state}`;
  if (!out.has(key)) {
    const name = NAMES[key] ?? rawName;
    out.set(key, { slug: slug(name), name, type: TYPES.find(([re]) => re.test(type))?.[1] ?? type, state, programmes: [] });
  }
  const list = out.get(key).programmes;
  const name = title(programme).replace(/\s*\(\s*/g, " (").replace(/\s+\)/g, ")");
  const course = COURSES.find(([, re]) => re.test(programme.toUpperCase()))?.[0] ?? "other";
  const isOnline = /online/i.test(mode);
  const same = list.find((p) => p.name === name);
  if (same) same[isOnline ? "online" : "distance"] = true;
  else list.push({ name, course, level, special: specialisation(programme), ...(isOnline ? { online: true } : { distance: true }) });
}

const universities = [...out.values()].sort((a, b) => a.name.localeCompare(b.name));
for (const u of universities) u.programmes.sort((a, b) => a.course.localeCompare(b.course) || a.name.localeCompare(b.name));
const dupes = universities.map((u) => u.slug).filter((s, i, a) => a.indexOf(s) !== i);
if (dupes.length) throw new Error(`Two universities share a slug: ${dupes}`);
writeFileSync(new URL("../src/data/catalog/universities.json", import.meta.url), JSON.stringify({ year, universities }));
const n = universities.reduce((sum, u) => sum + u.programmes.length, 0);
console.log(`${universities.length} universities, ${n} programmes from ${wanted.length} rows`);
