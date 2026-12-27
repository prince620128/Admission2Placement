import assert from "node:assert/strict";
import { test } from "node:test";
import { boardFacts } from "../src/data/boards.ts";
import { headline, nextBosseDate, planFor, planText, type PlanInput } from "../src/lib/pass-plan.ts";

const rows = (list: Record<string, number | "">) => Object.entries(list).map(([subject, marks]) => ({ subject, marks: String(marks) }));
const base: PlanInput = { course: "12", year: 2026, age: 18, rows: rows({ English: 62, Economics: 48, Accountancy: 21, "Business Studies": 40, Mathematics: 33 }) };

test("NIOS keeps the best 2 and BOSSE the best 4", () => {
  const [nios, bosse] = planFor(base, 2026);
  assert.deepEqual(nios.keep, ["English", "Economics"]);
  assert.equal(nios.exams, 3);
  assert.deepEqual(bosse.keep, ["English", "Economics", "Business Studies", "Mathematics"]);
  assert.equal(bosse.exams, 1);
  assert.equal(headline([nios, bosse]), "1 exam left through BOSSE, 3 through NIOS");
});

test("the limits are the ones shown in the board table", () => {
  const carry = boardFacts.find((f) => f.label === "Subjects you can carry over")!;
  assert.match(carry.nios, /Up to 2,.*5 years/);
  assert.match(carry.bosse, /Up to 4,.*33%.*10 years/);
});

test("old marksheets stop counting after 5 and 10 years", () => {
  assert.deepEqual(planFor({ ...base, year: 2021 }, 2026).map((p) => p.keep.length), [2, 4]);
  assert.deepEqual(planFor({ ...base, year: 2020 }, 2026).map((p) => p.keep.length), [0, 4]);
  assert.deepEqual(planFor({ ...base, year: 2015 }, 2026).map((p) => p.keep.length), [0, 0]);
});

test("32 is not a pass, 33 is, and an empty box is neither", () => {
  const plan = planFor({ ...base, rows: rows({ A: 32, B: 33, C: "" }) }, 2026)[1];
  assert.deepEqual(plan.keep, ["B"]);
});

test("age rules differ by board", () => {
  const plans = planFor({ ...base, course: "10", age: 14 }, 2026);
  assert.equal(plans[0].blocked, undefined);
  assert.match(plans[1].blocked!, /15/);
  assert.equal(headline(planFor({ ...base, course: "10", age: 13 }, 2026)), "You are not old enough for either board yet");
});

test("the BOSSE cost adds up from its own price list", () => {
  assert.equal(planFor(base, 2026)[1].total, 1000 + 7000 + 2500 + 4000);
  assert.equal(planFor({ ...base, course: "10", rows: [] }, 2026)[1].total, 1000 + 6000 + 2500);
});

test("the next BOSSE date is never in the past", () => {
  assert.equal(nextBosseDate(new Date(2026, 11, 27)).days, 94);
  assert.equal(nextBosseDate(new Date(2026, 2, 31)).days, 0);
  assert.equal(nextBosseDate(new Date(2026, 3, 1)).date.getMonth(), 8);
});

test("the message to send has the marks and both boards", () => {
  const text = planText(base, planFor(base, 2026));
  for (const part of ["Class 12", "English: 62", "NIOS: 3 exams left", "BOSSE: 1 exam left"]) assert.ok(text.includes(part), part);
});
