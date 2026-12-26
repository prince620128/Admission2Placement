export type LineId = "school" | "engineering" | "management" | "medical" | "degrees";

export type StationId =
  | "class-10"
  | "class-12"
  | "diploma"
  | "btech"
  | "bba"
  | "medical-ug"
  | "ug-degrees"
  | "mtech"
  | "mba"
  | "medical-pg"
  | "pg-degrees";

export const lines: Record<LineId, { name: string; color: string }> = {
  school: { name: "School", color: "#B62A6B" },
  engineering: { name: "Engineering", color: "#0F6FBF" },
  management: { name: "Management", color: "#0A7355" },
  medical: { name: "Medical", color: "#C8252F" },
  degrees: { name: "Other degrees", color: "#7A4FBF" },
};

export const stations: Record<StationId, { name: string; hi: string; x: number; y: number }> = {
  "class-10": { name: "Class 10", hi: "दसवीं", x: 90, y: 204 },
  "class-12": { name: "Class 12", hi: "बारहवीं", x: 330, y: 204 },
  diploma: { name: "Diploma", hi: "डिप्लोमा", x: 330, y: 78 },
  btech: { name: "BTech", hi: "बीटेक", x: 610, y: 78 },
  bba: { name: "BBA", hi: "बीबीए", x: 610, y: 162 },
  "medical-ug": { name: "Medical UG", hi: "मेडिकल यूजी", x: 610, y: 246 },
  "ug-degrees": { name: "BA, BCom, BSc", hi: "अन्य स्नातक", x: 610, y: 330 },
  mtech: { name: "MTech", hi: "एमटेक", x: 890, y: 78 },
  mba: { name: "MBA", hi: "एमबीए", x: 890, y: 162 },
  "medical-pg": { name: "Medical PG", hi: "मेडिकल पीजी", x: 890, y: 246 },
  "pg-degrees": { name: "MA, MCom, MSc", hi: "अन्य स्नातकोत्तर", x: 890, y: 330 },
};

export type Edge = { from: StationId; to: StationId; line: LineId; path: string };

/** Later edges are drawn on top of earlier ones. */
export const edges: Edge[] = [
  { from: "class-10", to: "diploma", line: "engineering", path: "M90 204H120L246 78H330" },
  { from: "class-10", to: "class-12", line: "school", path: "M90 204H330" },
  { from: "class-12", to: "btech", line: "engineering", path: "M330 204H368L494 78H610" },
  { from: "class-12", to: "ug-degrees", line: "degrees", path: "M330 204H368L494 330H610" },
  { from: "class-12", to: "bba", line: "management", path: "M330 204H410L452 162H610" },
  { from: "class-12", to: "medical-ug", line: "medical", path: "M330 204H410L452 246H610" },
  { from: "diploma", to: "btech", line: "engineering", path: "M330 78H610" },
  { from: "ug-degrees", to: "mba", line: "management", path: "M610 330H670L838 162H890" },
  { from: "btech", to: "mba", line: "management", path: "M610 78H690L774 162H890" },
  { from: "btech", to: "mtech", line: "engineering", path: "M610 78H890" },
  { from: "bba", to: "mba", line: "management", path: "M610 162H890" },
  { from: "medical-ug", to: "medical-pg", line: "medical", path: "M610 246H890" },
  { from: "ug-degrees", to: "pg-degrees", line: "degrees", path: "M610 330H890" },
];

export type StartId = "10-not" | "10-pass" | "12-not" | "12-pass" | "diploma" | "graduate";

export type OpenRoute = { to: Exclude<StationId, "diploma">; line: LineId; condition: string };

export type StartPoint = {
  id: StartId;
  label: string;
  hi: string;
  /** Stations highlighted as "you are here". */
  at: StationId[];
  open: OpenRoute[];
  note?: string;
};

export const startPoints: StartPoint[] = [
  {
    id: "10-not",
    label: "10th not cleared",
    hi: "दसवीं पास नहीं",
    at: ["class-10"],
    open: [
      {
        to: "class-10",
        line: "school",
        condition: "Through NIOS from age 14, or BOSSE from age 15. Failed, left or missed school: all can apply.",
      },
    ],
    note: "Once you clear Class 10, every other line on this map opens in turn.",
  },
  {
    id: "10-pass",
    label: "10th passed",
    hi: "दसवीं पास",
    at: ["class-10"],
    open: [
      {
        to: "class-12",
        line: "school",
        condition: "Through NIOS or BOSSE, if you want to study outside a regular school.",
      },
    ],
    note: "A three-year engineering diploma also starts here. It leads to the second year of BTech.",
  },
  {
    id: "12-not",
    label: "12th not cleared",
    hi: "बारहवीं पास नहीं",
    at: ["class-12"],
    open: [
      {
        to: "class-12",
        line: "school",
        condition: "Subjects you already passed may transfer: up to 2 at NIOS, up to 4 at BOSSE.",
      },
    ],
    note: "You need a Class 12 pass before any degree. Be careful of anyone who says otherwise.",
  },
  {
    id: "12-pass",
    label: "12th passed",
    hi: "बारहवीं पास",
    at: ["class-12"],
    open: [
      { to: "btech", line: "engineering", condition: "If you studied the science subjects the college asks for." },
      { to: "bba", line: "management", condition: "Any stream. Regular or online." },
      { to: "medical-ug", line: "medical", condition: "If you had Physics, Chemistry and Biology, and qualify NEET-UG." },
      { to: "ug-degrees", line: "degrees", condition: "Any stream. Some courses ask for specific subjects." },
    ],
  },
  {
    id: "diploma",
    label: "Diploma holder",
    hi: "डिप्लोमा धारक",
    at: ["diploma"],
    open: [
      {
        to: "btech",
        line: "engineering",
        condition: "Direct entry to second year with a three-year diploma. Evening classes exist for working people.",
      },
    ],
  },
  {
    id: "graduate",
    label: "Graduate",
    hi: "स्नातक",
    at: ["btech", "bba", "medical-ug", "ug-degrees"],
    open: [
      { to: "mba", line: "management", condition: "Any bachelor's degree. Regular or online." },
      { to: "mtech", line: "engineering", condition: "If your degree is BTech, BE or equivalent." },
      { to: "medical-pg", line: "medical", condition: "If you have an MBBS and qualify NEET-PG." },
      { to: "pg-degrees", line: "degrees", condition: "Usually in the subject you studied." },
    ],
  },
];

export function getStart(id: string | undefined) {
  return startPoints.find((s) => s.id === id);
}

export type EdgeState = "open" | "later" | "closed";

/** Which parts of the map are open now, open later, or not reachable from a starting point. */
export function mapState(start: StartPoint): Map<Edge, EdgeState> {
  const targets = new Set<StationId>(start.open.map((o) => o.to));
  const state = new Map<Edge, EdgeState>();
  const queue: StationId[] = [];

  for (const edge of edges) {
    const open = start.at.includes(edge.from) && targets.has(edge.to);
    state.set(edge, open ? "open" : "closed");
  }
  queue.push(...targets);
  // "10th passed" can also take the diploma line, which we show but do not sell.
  if (start.id === "10-pass") {
    const diploma = edges.find((e) => e.from === "class-10" && e.to === "diploma")!;
    state.set(diploma, "later");
    queue.push("diploma");
  }

  const seen = new Set<StationId>();
  while (queue.length) {
    const station = queue.shift()!;
    if (seen.has(station)) continue;
    seen.add(station);
    for (const edge of edges) {
      if (edge.from !== station) continue;
      if (state.get(edge) === "closed") state.set(edge, "later");
      queue.push(edge.to);
    }
  }
  return state;
}
