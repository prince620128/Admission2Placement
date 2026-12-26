import assert from "node:assert/strict";
import { test } from "node:test";
import { courseFor, courses } from "../src/data/catalog/courses.ts";
import { fakeUniversities } from "../src/data/catalog/fake-universities.ts";
import { fees } from "../src/data/catalog/fees.ts";
import { modeFacts, overviews } from "../src/data/catalog/overviews.ts";
import { findUniversities, getUniversity, programmesFor, specialisationsFor, universities } from "../src/data/catalog/universities.ts";
import { checklist } from "../src/data/checklist.ts";
import { siteFaqs } from "../src/data/faqs.ts";
import { programs } from "../src/data/programs.ts";
import { emi, payback } from "../src/lib/money.ts";

test("every course joins to an application type, an introduction and, for degrees, the UGC list", () => {
  assert.equal(new Set(courses.map((c) => c.slug)).size, courses.length);
  for (const c of courses) {
    assert.ok(programs.some((p) => p.slug === c.program), c.slug);
    assert.ok(overviews[c.slug]?.suits.length, c.slug);
    if (c.degree) assert.ok(findUniversities({ course: c.degree }).length > 5, c.slug);
  }
});

test("courses barred from online and distance study are never joined to the UGC list", () => {
  for (const slug of ["btech", "mtech", "medical-ug", "medical-pg"]) {
    const c = courses.find((x) => x.slug === slug)!;
    assert.equal(c.degree, undefined);
    assert.equal(c.mode, "Campus only");
  }
});

test("every fee has an official source, a date and a listed course", () => {
  for (const f of fees) {
    const u = getUniversity(f.university);
    assert.ok(u && programmesFor(u, f.course).length, `${f.university} ${f.course}`);
    assert.ok(courseFor(f.course), f.course);
    assert.match(f.source, /^https:\/\//);
    assert.ok(!f.source.includes("collegevidya"));
    assert.match(f.checkedOn, /^\d{1,2} \w+ \d{4}$/);
    assert.ok(!f.total || f.total >= f.amount);
    // A first-year figure must never look like the price of the whole course.
    assert.equal(f.per === "first-year", f.total === undefined, `${f.university} ${f.course}`);
    const c = courseFor(f.course)!;
    const years = Number(c.duration.match(/\d/)?.[0]);
    if (f.per === "semester" && f.total) assert.ok(Math.abs(f.amount * years * 2 - f.total) <= 3000, `${f.university} ${f.course}: ${f.amount} x ${years * 2} is not ${f.total}`);
  }
});

test("universities are unique, complete and not on UGC's fake list", () => {
  assert.equal(new Set(universities.map((u) => u.slug)).size, universities.length);
  const fake = new Set(fakeUniversities.flatMap((s) => s.names.map((n) => n.split(",")[0].toLowerCase())));
  for (const u of universities) {
    assert.ok(u.name && u.state && u.type && u.programmes.length, u.slug);
    assert.ok(!fake.has(u.name.toLowerCase()), u.name);
    for (const p of u.programmes) assert.ok(p.online || p.distance, `${u.slug} ${p.name}`);
  }
});

test("UGC's fake list is complete", () => {
  assert.equal(fakeUniversities.flatMap((s) => s.names).length, 32);
});

test("filters work together", () => {
  for (const u of findUniversities({ course: "mba", mode: "online", state: "Punjab" })) {
    assert.equal(u.state, "Punjab");
    assert.ok(u.programmes.some((p) => p.course === "mba" && p.online));
  }
  assert.equal(findUniversities({ q: "gla UTTAR" })[0].slug, "gla-university");
  assert.equal(findUniversities({ q: "no such place" }).length, 0);
  assert.ok(!specialisationsFor("mba").some((s) => /^(core|dual)$/i.test(s.name)));
});

test("EMI and payback", () => {
  assert.equal(emi(12000, 0, 12), 1000);
  assert.equal(Math.round(emi(100000, 12, 24)), 4707);
  assert.equal(emi(0, 12, 24), 0);
  assert.equal(payback(12000, 1000), 12);
  assert.equal(payback(12000, 0), null);
});

test("new content makes no banned promises", () => {
  const text = JSON.stringify([courses, overviews, modeFacts, siteFaqs, checklist]).toLowerCase();
  for (const phrase of ["100%", "assured", "guaranteed admission", "direct admission", "lowest fee guarantee", "no. 1", "best university"]) assert.ok(!text.includes(phrase), phrase);
});
