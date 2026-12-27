import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { logoFor, wideLogoFor } from "../src/data/catalog/logos.ts";
import { universities } from "../src/data/catalog/universities.ts";

const slugs = ["nios", "bosse", ...universities.map((u) => u.slug)];

test("every logo the site asks for is in public/logos", () => {
  for (const path of slugs.flatMap((s) => [logoFor(s), wideLogoFor(s)])) if (path) assert.ok(existsSync(`public${path}`), path);
});

test("every logo file belongs to a board or university we list", () => {
  const used = new Set(slugs.flatMap((s) => [logoFor(s), wideLogoFor(s)]));
  for (const file of readdirSync("public/logos")) assert.ok(used.has(`/logos/${file}`), file);
});
