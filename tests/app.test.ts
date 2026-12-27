import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { formatPhone, site } from "../src/config/site.ts";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the offline page has the right number to call", () => {
  const page = read("public/offline.html");
  assert.ok(page.includes(`tel:+91${site.phones[0]}`));
  assert.ok(page.includes(formatPhone(site.phones[0])));
});

test("private pages are never kept on the device", () => {
  const source = read("public/sw.js").match(/const PRIVATE = \/(.+)\/;/)![1];
  const secret = new RegExp(source);
  for (const path of ["/admin", "/admin/login", "/apply", "/track", "/contact"]) assert.ok(secret.test(path), path);
  for (const path of ["/", "/universities", "/courses/mba", "/pass-planner"]) assert.ok(!secret.test(path), path);
});

test("every icon the app asks for exists", () => {
  for (const [, src] of read("src/app/manifest.ts").matchAll(/src: "(.+?)"/g)) assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src);
});
