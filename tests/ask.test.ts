import assert from "node:assert/strict";
import { test } from "node:test";
import { searchIndex } from "../src/data/search-index.ts";
import { courses } from "../src/data/catalog/courses.ts";
import { ask } from "../src/lib/ask.ts";

const top = (typed: string) => ask(searchIndex, typed)[0];
const goes = (typed: string, href: string) => {
  const first = top(typed);
  assert.equal(first?.href, href, typed);
  assert.ok(first.exact, `${typed} should open at once`);
};

test("a sentence opens the matching list", () => {
  goes("online MBA in Rajasthan under 1 lakh", "/universities?course=mba&mode=online&state=Rajasthan&max=100000");
  goes("cheapest distance b.com", "/universities?course=bcom&mode=distance&sort=fee");
  goes("BCA in UP", "/universities?course=bca&state=Uttar+Pradesh");
  goes("mca up to 1,50,000", "/universities?course=mca&max=150000");
  goes("government university for MA in Patna", "/universities?course=ma&state=Bihar&type=Government");
  goes("m b a online", "/universities?course=mba&mode=online");
});

test("Hindi and mixed speech work the same way", () => {
  goes("ऑनलाइन एमबीए 1 लाख के अंदर", "/universities?course=mba&mode=online&max=100000");
  goes("राजस्थान में बीसीए करना है", "/universities?course=bca&state=Rajasthan");
  goes("sasta mba pachas hazar tak", "/universities?course=mba&max=50000&sort=fee");
  goes("डेढ़ लाख में ऑनलाइन एमसीए", "/universities?course=mca&mode=online&max=150000");
  goes("12वीं में फेल हो गया", "/pass-planner?class=12");
  goes("दसवीं फेल हूँ क्या करूँ", "/pass-planner?class=10");
});

test("people who did not pass school are taken to the planner", () => {
  for (const said of ["failed 12th", "12th fail", "class 12 me fail", "inter fail", "12 fail hu kya karu"]) goes(said, "/pass-planner?class=12");
  for (const said of ["10th fail", "matric fail", "class 10 not cleared"]) goes(said, "/pass-planner?class=10");
});

test("help pages are found by what people call them", () => {
  goes("farzi university", "/fake-universities");
  goes("mera status", "/track");
  for (const said of ["naukri chahiye", "मुझे नौकरी चाहिए", "job"]) goes(said, "/placement");
  assert.equal(top("placement training").href, "/placement");
  goes("mba ke baad job", "/universities?course=mba");
});

test("a university name still wins over the place inside it", () => {
  assert.match(top("Manipal University Jaipur").href, /manipal-university-jaipur/);
  assert.match(top("lpu").href, /lovely-professional/);
  assert.match(top("lpu mba fees").href, /lovely-professional-university#courses/);
  assert.match(top("chandigarh university mba").href, /chandigarh-university#courses/);
  assert.equal(top("mba").href, "/courses/mba");
});

test("nonsense gives nothing", () => assert.equal(ask(searchIndex, "zzqx").length, 0));

test("every course page it can open exists", () => {
  for (const said of ["mba", "mca", "bba", "bca", "bcom", "mcom", "bsc", "msc", "ma", "ba", "msw", "btech", "mtech", "mbbs", "mlis", "blis"]) {
    const course = ask(searchIndex, `online ${said}`)[0]?.href ?? "";
    const code = new URLSearchParams(course.split("?")[1]).get("course");
    if (code) assert.ok(courses.some((c) => c.degree === code), said);
    else assert.ok(courses.some((c) => course === `/courses/${c.slug}`), `${said} ${course}`);
  }
});
