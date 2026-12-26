import assert from "node:assert/strict";
import { test } from "node:test";
import { ageOn, applicationSchema, fieldErrors, normalizeNumber, normalizePhone, trackSchema } from "../src/lib/validation.ts";

const adult = {
  program: "btech",
  startingPoint: "12-pass",
  fullName: "Test Student",
  dob: "2000-05-10",
  phone: "+91 62012 85859",
  email: "",
  state: "Bihar",
  city: "Patna",
  message: "",
  contactMode: "call",
  contactTime: "morning",
  consent: "yes",
};
const minorDob = `${new Date().getFullYear() - 15}-01-01`;

test("phone numbers are cleaned", () => {
  for (const v of ["6201285859", "+91 62012 85859", "06201285859", "91-6201285859"]) assert.equal(normalizePhone(v), "6201285859");
});

test("application numbers are cleaned", () => {
  for (const v of ["A2P-1F3C9B2E", "a2p 1f3c9b2e", "1F3C9B2E", " a2p1f3c9b2e "]) assert.equal(normalizeNumber(v), "A2P-1F3C9B2E");
  assert.equal(trackSchema.safeParse({ number: "A2P-XYZ", phone: "6201285859" }).success, false);
});

test("age counts from the birthday", () => {
  assert.equal(ageOn("2008-12-26", "2026-12-26"), 18);
  assert.equal(ageOn("2008-12-27", "2026-12-26"), 17);
});

test("an adult can apply without a guardian", () => {
  const r = applicationSchema.parse(adult);
  assert.equal(r.phone, "6201285859");
  assert.equal(r.email, null);
});

test("a minor needs guardian details and agreement", () => {
  const r = applicationSchema.safeParse({ ...adult, dob: minorDob });
  assert.deepEqual(Object.keys(fieldErrors(r.error!)).sort(), ["guardianConsent", "guardianName", "guardianPhone"]);
  assert.ok(
    applicationSchema.safeParse({ ...adult, dob: minorDob, guardianName: "Parent", guardianPhone: "7004054302", guardianConsent: "yes" }).success,
  );
});

test("bad input is refused with a message on the right field", () => {
  const cases: [string, object][] = [
    ["phone", { phone: "12345" }],
    ["consent", { consent: undefined }],
    ["dob", { dob: "2005-02-31" }],
    ["dob", { dob: "2026-01-01" }],
    ["program", { program: "phd" }],
    ["email", { email: "nope" }],
    ["email", { contactMode: "email" }],
    ["fullName", { fullName: " " }],
  ];
  for (const [field, change] of cases) {
    const r = applicationSchema.safeParse({ ...adult, ...change });
    assert.ok(!r.success && fieldErrors(r.error)[field], `${field} should be refused`);
  }
});
