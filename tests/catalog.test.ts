import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseFor, courses } from "../src/data/catalog/courses.ts";
import { fakeUniversities } from "../src/data/catalog/fake-universities.ts";
import { fees } from "../src/data/catalog/fees.ts";
import { modeFacts, overviews } from "../src/data/catalog/overviews.ts";
import { findUniversities, getUniversity, programmesFor, specialisationsFor, universities } from "../src/data/catalog/universities.ts";
import { checklist } from "../src/data/checklist.ts";
import { fields, inWriting, packageParts, stages } from "../src/data/placement.ts";
import { courseWords, searchIndex } from "../src/data/search-index.ts";
import { siteFaqs } from "../src/data/faqs.ts";
import { photoFor } from "../src/data/photos.ts";
import { programs } from "../src/data/programs.ts";
import { feeNotes, feeSums, joiningFaqs, journey, ourPart, phases, plans, startingPoints, trainings, yourPart } from "../src/data/trainings.ts";
import { emi, payback } from "../src/lib/money.ts";
import { searchItems } from "../src/lib/search.ts";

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

test("every course of a university is UG or PG, also where UGC left it blank", () => {
  for (const u of universities) for (const p of u.programmes) assert.match(p.level, /^(UG|PG)$/, `${u.name}: ${p.name}`);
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

test("every field of work points to courses that exist", () => {
  const slugs = new Set(courses.map((c) => c.slug));
  for (const f of fields) for (const slug of f.courses) assert.ok(slugs.has(slug), slug);
});

test("every course has its own photo, saved in both sizes", () => {
  for (const c of courses) for (const width of [640, 1280]) assert.ok(existsSync(`public/photos/${photoFor[c.slug]}-${width}.webp`), `${c.slug} ${width}`);
  assert.equal(new Set(courses.map((c) => photoFor[c.slug])).size, courses.length);
});

test("new content makes no banned promises", () => {
  const text = JSON.stringify([courses, overviews, modeFacts, siteFaqs, checklist, stages, fields, inWriting, packageParts, trainings, startingPoints, phases, journey, yourPart, ourPart, plans, feeNotes, feeSums, joiningFaqs]).toLowerCase();
  for (const phrase of ["100%", "assured", "guaranteed admission", "direct admission", "lowest fee guarantee", "no. 1", "best university"]) assert.ok(!text.includes(phrase), phrase);
});

test("search finds what people type", () => {
  const first = (typed: string) => searchItems(searchIndex, typed)[0]?.href;
  assert.equal(first("mba"), "/courses/mba");
  assert.equal(first("MBA online fees"), "/courses/mba");
  assert.equal(first("b.com"), "/courses/bcom");
  assert.equal(first("b tech"), "/courses/btech");
  assert.equal(first("12th"), "/courses/class-12");
  assert.equal(first("mbbs"), "/courses/medical-ug");
  assert.equal(first("lpu"), "/university/lovely-professional-university");
  assert.equal(first("IGNOU"), "/university/indira-gandhi-national-open-university-ignou");
  assert.deepEqual(searchItems(searchIndex, "lpu").map((i) => i.href), ["/university/lovely-professional-university"]);
  assert.equal(first("du"), "/university/university-of-delhi");
  assert.equal(first("manipal jaipur"), "/university/manipal-university-jaipur");
  assert.deepEqual(searchItems(searchIndex, "zzqq"), []);
  assert.deepEqual(searchItems(searchIndex, "  "), []);
  // Every extra word must belong to a course that exists.
  const slugs = new Set(courses.map((c) => c.slug));
  for (const slug of Object.keys(courseWords)) assert.ok(slugs.has(slug), slug);
  assert.equal(new Set(searchIndex.map((i) => i.href)).size, searchIndex.length);
});
