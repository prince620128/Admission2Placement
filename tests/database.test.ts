import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { before, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";

/** Runs the real migration on a real Postgres engine, with small stand-ins for Supabase's own parts. */
const db = new PGlite();
const STAFF = "11111111-1111-4111-8111-111111111111";
const OUTSIDER = "22222222-2222-4222-8222-222222222222";

const application = {
  program: "class-12", starting_point: "12-not", full_name: "Test Student", dob: "2000-01-01", phone: "6201285859",
  email: null, state: "Bihar", city: "Patna", message: null, guardian_name: null, guardian_phone: null,
  contact_mode: "call", contact_time: "morning",
};

async function as<T>(role: "anon" | "authenticated", user: string | null, run: () => Promise<T>): Promise<T> {
  await db.exec(`set role ${role}; select set_config('test.user', '${user ?? ""}', false);`);
  try {
    return await run();
  } finally {
    await db.exec("reset role; select set_config('test.user', '', false);");
  }
}
const submit = (change: object = {}) =>
  db.query<{ n: string }>("select submit_application($1) as n", [{ ...application, ...change }]).then((r) => r.rows[0].n);

before(async () => {
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth;
    create table auth.users (id uuid primary key, email text);
    create function auth.uid() returns uuid language sql stable
      as $$ select nullif(current_setting('test.user', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
    insert into auth.users values ('${STAFF}', 'staff@example.com'), ('${OUTSIDER}', 'outsider@example.com');
  `);
  await db.exec(await readFile(new URL("../supabase/migrations/0001_init.sql", import.meta.url), "utf8"));
  await db.exec(`insert into staff values ('${STAFF}', 'Staff')`);
});

test("a visitor can apply and track, but only with the right mobile", async () => {
  await as("anon", null, async () => {
    const number = await submit();
    assert.match(number, /^A2P-[0-9A-F]{8}$/);
    const track = (phone: string) => db.query<{ t: { status: string; events: unknown[] } | null }>("select track_application($1, $2) as t", [number, phone]);
    assert.equal((await track("7004054302")).rows[0].t, null);
    const found = (await track("6201285859")).rows[0].t!;
    assert.equal(found.status, "received");
    assert.equal(found.events.length, 1);
    assert.ok(!JSON.stringify(found).includes("Test Student"));
  });
});

test("a visitor or an outsider with a login cannot read any table", async () => {
  for (const table of ["staff", "applications", "application_events", "callbacks", "success_stories"]) {
    await as("anon", null, () => assert.rejects(db.query(`select * from ${table}`), /permission denied/));
    await as("authenticated", OUTSIDER, async () => assert.equal((await db.query(`select * from ${table}`)).rows.length, 0));
  }
  await as("authenticated", OUTSIDER, async () => {
    await assert.rejects(db.query(`insert into staff values ('${OUTSIDER}', 'Me')`), /permission denied/);
    await assert.rejects(
      db.query("insert into success_stories (student_name, from_point, outcome, year, consent_ref) values ('Xx', 'Xx', 'Xx', 2026, 'none')"),
      /row-level security/,
    );
  });
});

test("staff can update status, and private notes stay private", async () => {
  await as("authenticated", STAFF, async () => {
    const { rows } = await db.query<{ id: string; number: string; phone: string }>("select * from applications limit 1");
    await db.query("insert into application_events (application_id, status, public_note, private_note) values ($1, 'documents', 'Send proof', 'secret')", [rows[0].id]);
    const { rows: after } = await db.query<{ status: string }>("select status from applications where id = $1", [rows[0].id]);
    assert.equal(after[0].status, "documents");
    const { rows: seen } = await db.query("select track_application($1, $2) as t", [rows[0].number, rows[0].phone]);
    assert.ok(JSON.stringify(seen).includes("Send proof"));
    assert.ok(!JSON.stringify(seen).includes("secret"));
    await assert.rejects(db.query("update applications set phone = '9999999999'"), /permission denied/);
    await assert.rejects(db.query("delete from applications"), /permission denied/);
  });
});

test("the database itself enforces guardian, mobile and daily limit", async () => {
  await as("anon", null, async () => {
    const minor = `${new Date().getFullYear() - 15}-01-01`;
    await assert.rejects(submit({ phone: "9000000001", dob: minor }), /guardian_required/);
    await submit({ phone: "9000000001", dob: minor, guardian_name: "Parent", guardian_phone: "7004054302" });
    await assert.rejects(submit({ phone: "123" }), /check constraint/);
    await assert.rejects(submit({ phone: "9000000002", program: "phd" }), /check constraint/);
    for (let i = 0; i < 3; i++) await submit({ phone: "9000000003" });
    await assert.rejects(submit({ phone: "9000000003" }), /too_many_requests/);

    const call = { full_name: "Caller", phone: "9000000004", question: null, contact_mode: "call", contact_time: "evening" };
    for (let i = 0; i < 3; i++) await db.query("select request_callback($1)", [call]);
    await assert.rejects(db.query("select request_callback($1)", [call]), /too_many_requests/);
  });
});

test("only published outcomes are public, without the consent reference", async () => {
  await as("authenticated", STAFF, () =>
    db.exec(`insert into success_stories (student_name, from_point, outcome, year, consent_ref, published)
      values ('Shown', '12th', 'Passed', 2026, 'file-7', true), ('Hidden', '12th', 'Passed', 2026, 'file-8', false)`),
  );
  await as("anon", null, async () => {
    const { rows } = await db.query<{ student_name: string }>("select * from published_stories()");
    assert.deepEqual(rows.map((r) => r.student_name), ["Shown"]);
    assert.ok(!JSON.stringify(rows).includes("file-7"));
  });
});
