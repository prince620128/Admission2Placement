import assert from "node:assert/strict";
import { test } from "node:test";
import { programs } from "../src/data/programs.ts";
import { edges, mapState, startPoints, stations } from "../src/data/routes.ts";

test("every open route has a course page and a station", () => {
  for (const s of startPoints) for (const o of s.open) {
    assert.ok(programs.some((p) => p.slug === o.to), o.to);
    assert.ok(stations[o.to]);
  }
});

test("every course can be reached from some starting point", () => {
  for (const p of programs) assert.ok(startPoints.some((s) => s.open.some((o) => o.to === p.slug)), p.slug);
});

test("lines start and end on their stations", () => {
  for (const e of edges) {
    assert.ok(e.path.startsWith(`M${stations[e.from].x} ${stations[e.from].y}H`), `${e.from}-${e.to}`);
    assert.ok(e.path.endsWith(`H${stations[e.to].x}`), `${e.from}-${e.to}`);
  }
});

test("no degree is offered before Class 12", () => {
  for (const id of ["10-not", "10-pass", "12-not"]) {
    const s = startPoints.find((p) => p.id === id)!;
    assert.deepEqual(s.open.map((o) => o.line), ["school"]);
  }
});

test("the map never lights a line that leads backwards", () => {
  const graduate = mapState(startPoints.find((s) => s.id === "graduate")!);
  for (const [edge, state] of graduate) if (edge.to === "class-12" || edge.from === "class-12") assert.equal(state, "closed");
});

test("content makes no banned promises", () => {
  const text = JSON.stringify(programs).toLowerCase();
  for (const phrase of ["100%", "assured", "guaranteed admission", "direct admission", "lowest fee"]) assert.ok(!text.includes(phrase), phrase);
});
