import { searchItems, type SearchItem } from "./search.ts";

/**
 * Turns a sentence such as "online MBA in Rajasthan under 1 lakh" into the page that answers it.
 * It also reads the Hindi and mixed Hindi-English that people speak into the search box.
 * Everything runs in the browser: nothing typed or spoken is sent to us.
 */

const plain = (text: string) =>
  text
    .normalize("NFC")
    .replace(/\u093c/g, "")
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .toLowerCase()
    .replace(/(\d),(?=\d)/g, "$1")
    .replace(/(?<!\d)\.|\.(?!\d)/g, "")
    .replace(/[^\p{L}\p{M}\p{N}.]+/gu, " ")
    .trim();

/** Spoken Hindi, as phones write it. These are only listened for. The website never shows them. */
const HINDI: [string, string][] = Object.entries({
  "एम बी ए": "mba", एमबीए: "mba", "बी बी ए": "bba", बीबीए: "bba", "बी सी ए": "bca", बीसीए: "bca", "एम सी ए": "mca", एमसीए: "mca",
  "बी कॉम": "bcom", बीकॉम: "bcom", "एम कॉम": "mcom", एमकॉम: "mcom", "बी एससी": "bsc", बीएससी: "bsc", "एम एससी": "msc", एमएससी: "msc",
  "बी ए": "ba", बीए: "ba", "एम ए": "ma", एमए: "ma", "बी टेक": "btech", बीटेक: "btech", "एम टेक": "mtech", एमटेक: "mtech",
  एमबीबीएस: "mbbs", नीट: "neet", नर्सिंग: "nursing", इंजीनियरिंग: "engineering",
  ऑनलाइन: "online", डिस्टेंस: "distance", दूरस्थ: "distance", पत्राचार: "distance",
  हजार: "hazar", लाख: "lakh", एक: "ek", दो: "do", तीन: "teen", चार: "char", पांच: "paanch", पाँच: "paanch", डेढ: "dedh", ढाई: "dhai", दस: "das", बीस: "bees", तीस: "tees", चालीस: "chalis", पचास: "pachas",
  फेल: "fail", फैल: "fail", असफल: "fail", पास: "pass", नहीं: "nahi", बाद: "baad", दसवीं: "10th", दसवी: "10th", बारहवीं: "12th", बारहवी: "12th", वीं: "th", वी: "th", मैट्रिक: "matric", इंटर: "inter", क्लास: "class", कक्षा: "class", ग्रेजुएशन: "graduation",
  सस्ता: "sasta", सस्ती: "sasta", सस्ते: "sasta", फर्जी: "fake", नकली: "fake", फेक: "fake", सरकारी: "sarkari", प्राइवेट: "private", यूनिवर्सिटी: "university", विश्वविद्यालय: "university", कॉलेज: "college", फीस: "fees", स्टेटस: "status", किस्त: "emi", नौकरी: "naukri", जॉब: "job", प्लेसमेंट: "placement", ट्रेनिंग: "training", सैलरी: "salary", पैकेज: "package", इंटरव्यू: "interview", ईएमआई: "emi", लोन: "loan",
  राजस्थान: "rajasthan", बिहार: "bihar", झारखंड: "jharkhand", "उत्तर प्रदेश": "uttar pradesh", यूपी: "uttar pradesh", "मध्य प्रदेश": "madhya pradesh", एमपी: "madhya pradesh", दिल्ली: "delhi", हरियाणा: "haryana", पंजाब: "punjab", गुजरात: "gujarat", महाराष्ट्र: "maharashtra", उत्तराखंड: "uttarakhand", छत्तीसगढ: "chhattisgarh", "पश्चिम बंगाल": "west bengal", बंगाल: "west bengal", कर्नाटक: "karnataka", तमिलनाडु: "tamil nadu", केरल: "kerala", असम: "assam", ओडिशा: "odisha", तेलंगाना: "telangana", "आंध्र प्रदेश": "andhra pradesh", "हिमाचल प्रदेश": "himachal pradesh",
  पटना: "patna", रांची: "ranchi", लखनऊ: "lucknow", जयपुर: "jaipur", मुंबई: "mumbai", पुणे: "pune", कोलकाता: "kolkata", भोपाल: "bhopal", इंदौर: "indore", नोएडा: "noida", बेंगलुरु: "bengaluru", बैंगलोर: "bangalore", चेन्नई: "chennai", हैदराबाद: "hyderabad",
  में: "me", मे: "me", के: "ke", का: "ka", की: "ki", को: "ko", से: "se", कम: "kam", अंदर: "andar", तक: "tak", है: "hai", हूं: "hu", हूँ: "hu", हो: "ho", गया: "gaya", गई: "gayi", करना: "karna", चाहिए: "chahiye", मुझे: "mujhe", और: "aur", सबसे: "sabse", वाला: "wala", वाली: "wali", क्या: "kya", करूं: "karu", करें: "kare",
}).map(([hindi, word]): [string, string] => [plain(hindi), word]).sort((a, b) => b[0].length - a[0].length);

const swap = (text: string, from: string, to: string) => ` ${text} `.replaceAll(` ${from} `, ` ${to} `).replaceAll(` ${from} `, ` ${to} `).trim();

/** Course pages, and the code the university list filters by. */
const COURSES: { slug: string; name: string; code?: string; words: RegExp }[] = [
  ...["mba", "mca", "bba", "bca", "msw", "mlis", "blis"].map((c) => ({ slug: c, name: c.toUpperCase(), code: c, words: new RegExp(` ${c} `) })),
  { slug: "bcom", name: "BCom", code: "bcom", words: / bcom | commerce degree / },
  { slug: "mcom", name: "MCom", code: "mcom", words: / mcom / },
  { slug: "bsc", name: "BSc", code: "bsc", words: / bsc / },
  { slug: "msc", name: "MSc", code: "msc", words: / msc / },
  { slug: "btech", name: "BTech", words: / btech | engineering / },
  { slug: "mtech", name: "MTech", words: / mtech / },
  { slug: "medical-ug", name: "MBBS and medical", words: / mbbs | neet | bds | bams | bhms | nursing | doctor / },
  { slug: "ma", name: "MA", code: "ma", words: / ma / },
  { slug: "ba", name: "BA", code: "ba", words: / ba / },
];

/** Large cities and short names, so that nobody has to know which state to type. */
const PLACES: Record<string, string> = {
  mp: "Madhya Pradesh", wb: "West Bengal", tn: "Tamil Nadu", hp: "Himachal Pradesh", bengal: "West Bengal", orissa: "Odisha", ncr: "Delhi", "new delhi": "Delhi",
  patna: "Bihar", muzaffarpur: "Bihar", bhagalpur: "Bihar", ranchi: "Jharkhand", jamshedpur: "Jharkhand", dhanbad: "Jharkhand",
  lucknow: "Uttar Pradesh", noida: "Uttar Pradesh", kanpur: "Uttar Pradesh", varanasi: "Uttar Pradesh", agra: "Uttar Pradesh", meerut: "Uttar Pradesh", prayagraj: "Uttar Pradesh", ghaziabad: "Uttar Pradesh",
  jaipur: "Rajasthan", kota: "Rajasthan", jodhpur: "Rajasthan", udaipur: "Rajasthan", bhopal: "Madhya Pradesh", indore: "Madhya Pradesh", gwalior: "Madhya Pradesh",
  mumbai: "Maharashtra", pune: "Maharashtra", nagpur: "Maharashtra", ahmedabad: "Gujarat", surat: "Gujarat", kolkata: "West Bengal", bangalore: "Karnataka", bengaluru: "Karnataka", chennai: "Tamil Nadu",
  hyderabad: "Telangana", dehradun: "Uttarakhand", gurgaon: "Haryana", gurugram: "Haryana", ludhiana: "Punjab", guwahati: "Assam", bhubaneswar: "Odisha", raipur: "Chhattisgarh", kochi: "Kerala",
};

const COUNT: Record<string, number> = { ek: 1, one: 1, do: 2, two: 2, teen: 3, three: 3, char: 4, four: 4, paanch: 5, panch: 5, five: 5, dedh: 1.5, dhai: 2.5, das: 10, ten: 10, bees: 20, twenty: 20, tees: 30, thirty: 30, chalis: 40, forty: 40, pachas: 50, fifty: 50 };

const SMALL = new Set(
  "in for of the a an from with to and or i me my is are am want need find show best top good near course courses degree admission fee fees college colleges universities under below within less than upto up max budget around about rs rupees inr which what how can get karna ke ka ki ko se kam andar tak hai hu ho gaya gayi chahiye mujhe aur sabse wala wali kya karu kare mein main please university after baad with sath saath liye".split(" "),
);

export type Understood = { href: string; title: string; detail: string; kind: "help" | "list" };

const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function budget(text: string): [number | undefined, string] {
  const spoken = Object.keys(COUNT).join("|");
  const big = text.match(new RegExp(` (\\d+(?:\\.\\d+)?|${spoken}) ?(lakhs?|lacs?|l|hazaa?r|hajaa?r|thousand|k) `));
  if (big) {
    const n = COUNT[big[1]] ?? Number(big[1]);
    return [Math.round(n * (/^l/.test(big[2]) ? 100000 : 1000)), text.replace(big[0], " ")];
  }
  const bare = text.match(/ (\d{4,7}) /);
  if (bare && Number(bare[1]) >= 5000) return [Number(bare[1]), text.replace(bare[0], " ")];
  return [undefined, text];
}

/** `rest` is what is left once every known word is taken out, usually part of a university's name. */
export function understand(typed: string, states: string[]): { answer: Understood | null; course?: string; named: string } {
  let text = plain(typed).replace(/(?<=10|12)(?:वीं|वी|वें)(?= |$)/g, "th");
  for (const [hindi, word] of HINDI) text = swap(text, hindi, word);
  text = ` ${text} `
    .replace(/ (10|12) ?(?:th|vi|vin|v) /g, " $1th ")
    .replace(/ (?:tenth|dasvi|dasvin|matric|matriculation) /g, " 10th ")
    .replace(/ (?:twelfth|barvi|barahvi|barvin|inter|intermediate) /g, " 12th ")
    .replace(/ (?:class|std) (10|12) /g, " $1th ")
    .replace(/ (10|12) (?=(?:me |mein |se )?(?:fail|failed|pass) )/g, " $1th ")
    .replace(/ (b|m) (b|c) a /g, " $1$2a ")
    .replace(/ ([bm]) (com|sc|tech|a) /g, " $1$2 ");
  const has = (words: RegExp) => words.test(text);

  const help = (href: string, title: string, detail: string) => ({ answer: { href, title, detail, kind: "help" as const }, named: "" });
  const exam = text.match(/ (10|12)th /)?.[1];
  if (exam && has(/ (fail|failed|compartment|supplementary|back|reappear|nahi|not|left|dropout|incomplete) /))
    return help(`/pass-planner?class=${exam}`, `Class ${exam} not cleared`, "Enter your marks and see which subjects you can keep");
  if (has(/ (fake|farzi|farji|nakli|fraud) /)) return help("/fake-universities", "Fake universities", "UGC's list, state by state");
  if (has(/ (status|track|tracking) | application number /)) return help("/track", "Check your status", "See each step with your application number");
  if (has(/ (emi|loan|kist|installment|instalment) /)) return help("/calculator", "Fee calculator", "Work out the EMI for any course fee");

  const course = COURSES.find((c) => has(c.words));
  if (course) text = text.replace(course.words, " ");
  const work = / (jobs?|naukri|placements?|training|salary|package|interview|internship|career) /;
  if (!course && has(work)) return help("/placement", "Training and placement", "Get trained for work, then placed");
  text = text.replace(work, " ");
  const mode = has(/ (online|ghar se|from home|at home) /) ? "online" : has(/ (distance|correspondence|open) /) ? "distance" : undefined;
  text = text.replace(/ (online|ghar se|from home|at home|distance|correspondence) /, " ");
  const cheap = has(/ (cheap|cheapest|lowest|sasta|saste|sasti|affordable) /);
  text = text.replace(/ (cheap|cheapest|lowest|sasta|saste|sasti|affordable) /, " ");
  const [max, afterMoney] = budget(text);
  text = afterMoney;
  const type = has(/ (sarkari|government|govt|gov) /) ? "Government" : has(/ private /) ? "Private university" : undefined;
  text = text.replace(/ (sarkari|government|govt|gov|private) /, " ");

  const words = (t: string) => t.trim().split(" ").filter((w) => w && !SMALL.has(w));
  // "Chandigarh university" is a name. "Chandigarh" alone is a place.
  const singular = / university /.test(text);
  const before = words(text);
  let state = states.find((s) => text.includes(` ${s.toLowerCase()} `));
  if (state) text = text.replace(` ${state.toLowerCase()} `, " ");
  else {
    const place = Object.keys(PLACES).find((p) => text.includes(` ${p} `));
    if (place) [state, text] = [PLACES[place], text.replace(` ${place} `, " ")];
    else if (/ up (?!to )/.test(text)) [state, text] = ["Uttar Pradesh", text.replace(" up ", " ")];
  }
  const after = words(text);
  const named = after.length || (singular && before.length) ? before.join(" ") : "";

  if (exam && !course && !state) {
    if (exam === "12") return { answer: { href: "/courses#ug", title: "Courses after Class 12", detail: "BBA, BCA, BCom, BA, BSc, engineering and medical", kind: "help" }, named };
    return { answer: { href: "/courses/class-12", title: "Class 12 after Class 10", detail: "Through an open board, with dates and fees", kind: "help" }, named };
  }
  if (course && !course.code) return { answer: { href: `/courses/${course.slug}`, title: course.name, detail: "Rules, entrance exams and colleges", kind: "help" }, course: course.name, named };

  const query = new URLSearchParams();
  if (course?.code) query.set("course", course.code);
  if (mode) query.set("mode", mode);
  if (state) query.set("state", state);
  if (type) query.set("type", type);
  if (max) query.set("max", String(max));
  if (cheap) query.set("sort", "fee");
  if (query.size === 0) return { answer: null, course: course?.name, named };
  const first = [mode && (mode === "online" ? "Online" : "Distance"), course?.name ?? "courses"].filter(Boolean).join(" ");
  const title = [first.charAt(0).toUpperCase() + first.slice(1), type && (type === "Government" ? "government universities" : "private universities"), state, max && `up to ${money(max)}`, cheap && "lowest fee first"].filter(Boolean).join(", ");
  return { answer: { href: `/universities?${query}`, title, detail: "Show the universities that match", kind: "list" }, course: course?.name, named };
}

export type Found = SearchItem & { exact: boolean };

/** What the search box shows: the answer to the sentence, then anything whose name matches. */
export function ask(items: SearchItem[], typed: string): Found[] {
  const byName = searchItems(items, typed);
  if (!items.length || !typed.trim()) return byName;
  const states = [...new Set(items.filter((i) => i.kind === "university").map((i) => i.detail))];
  const { answer, course, named } = understand(typed, states);
  // A university and a course together, such as "Amity MBA": open that university at its courses.
  if (named && course && !byName[0]?.exact) {
    const some = searchItems(items.filter((i) => i.kind === "university"), named, 5);
    if (some.length) return some.map((s, i) => ({ ...s, href: `${s.href}#courses`, detail: `${course}: courses and fees`, exact: some.length === 1 || (i === 0 && s.exact) }));
  }
  if (!answer || byName[0]?.href === answer.href) return byName;
  const row = { href: answer.href, name: answer.title, detail: answer.detail, kind: "answer" as const, exact: true };
  const bareCourse = /^\/universities\?course=\w+$/.test(answer.href);
  if (bareCourse) return byName.length ? [...byName, { ...row, exact: false }] : [row];
  // A place or a mode on its own may also be part of a name, so the names go first.
  const sure = answer.kind === "help" || Boolean(course) || !byName.length;
  return sure ? [row, ...byName.filter((b) => b.href !== row.href)].slice(0, 8) : [...byName.slice(0, 7), { ...row, exact: false }];
}
