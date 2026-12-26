import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { createLocalStore } from "../src/lib/store/local.ts";
import { TooManyRequests, type NewApplication } from "../src/lib/store/types.ts";

const input: NewApplication = {
  program: "class-12", startingPoint: "12-not", fullName: "Test Student", dob: "2000-01-01", phone: "6201285859",
  email: null, state: "Bihar", city: "Patna", message: null, guardianName: null, guardianPhone: null,
  contactMode: "call", contactTime: "morning",
};

test("apply, track, update and limit", async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), "a2p-"));
  t.after(() => rm(dir, { recursive: true }));
  const store = createLocalStore(dir);

  const { number } = await store.createApplication(input);
  assert.match(number, /^A2P-[0-9A-F]{8}$/);
  assert.equal(await store.track(number, "7004054302"), null);

  const [app] = await store.listApplications({ query: "test" });
  await store.addEvent({ id: app.id, status: "documents", publicNote: "Send address proof", privateNote: "secret" });
  const seen = await store.track(number, input.phone);
  assert.equal(seen?.status, "documents");
  assert.equal(seen?.events[0].note, "Send address proof");
  assert.ok(!JSON.stringify(seen).includes("secret"));

  // Two at once, then one too many.
  await Promise.all([store.createApplication(input), store.createApplication(input)]);
  await assert.rejects(store.createApplication(input), TooManyRequests);
  assert.equal((await store.listApplications({})).length, 3);
});
