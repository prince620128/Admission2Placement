import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Status } from "../status.ts";
import {
  TooManyRequests,
  type ApplicationRow,
  type CallbackRow,
  type EventRow,
  type PublicStore,
  type StaffStore,
  type StoryRow,
  type TrackResult,
} from "./types.ts";

type Row = Record<string, unknown>;

function check(error: { message: string } | null) {
  if (!error) return;
  if (error.message.includes("too_many_requests")) throw new TooManyRequests();
  throw new Error(`Database: ${error.message}`);
}

const toApplication = (r: Row): ApplicationRow => ({
  id: r.id as string,
  number: r.number as string,
  status: r.status as Status,
  createdAt: r.created_at as string,
  program: r.program as string,
  startingPoint: r.starting_point as string,
  fullName: r.full_name as string,
  dob: r.dob as string,
  phone: r.phone as string,
  email: r.email as string | null,
  state: r.state as string,
  city: r.city as string,
  message: r.message as string | null,
  guardianName: r.guardian_name as string | null,
  guardianPhone: r.guardian_phone as string | null,
  contactMode: r.contact_mode as ApplicationRow["contactMode"],
  contactTime: r.contact_time as ApplicationRow["contactTime"],
});

const toStory = (r: Row): StoryRow => ({
  id: r.id as string,
  studentName: r.student_name as string,
  fromPoint: r.from_point as string,
  outcome: r.outcome as string,
  year: r.year as number,
  quote: r.quote as string | null,
  published: r.published as boolean,
});

export function createPublicStore(db: SupabaseClient): PublicStore {
  return {
    async createApplication(input) {
      const { data, error } = await db.rpc("submit_application", {
        p: {
          program: input.program,
          starting_point: input.startingPoint,
          full_name: input.fullName,
          dob: input.dob,
          phone: input.phone,
          email: input.email,
          state: input.state,
          city: input.city,
          message: input.message,
          guardian_name: input.guardianName,
          guardian_phone: input.guardianPhone,
          contact_mode: input.contactMode,
          contact_time: input.contactTime,
        },
      });
      check(error);
      return { number: data as string };
    },
    async track(number, phone) {
      const { data, error } = await db.rpc("track_application", { p_number: number, p_phone: phone });
      check(error);
      return (data as TrackResult | null) ?? null;
    },
    async createCallback(input) {
      const { error } = await db.rpc("request_callback", {
        p: {
          full_name: input.fullName,
          phone: input.phone,
          question: input.question,
          contact_mode: input.contactMode,
          contact_time: input.contactTime,
        },
      });
      check(error);
    },
    async publishedStories() {
      const { data, error } = await db.rpc("published_stories");
      check(error);
      return ((data ?? []) as Row[]).map((r) => toStory({ ...r, published: true }));
    },
  };
}

export function createStaffStore(db: SupabaseClient): StaffStore {
  return {
    async listApplications({ status, query }) {
      let q = db.from("applications").select("*").order("created_at", { ascending: false }).limit(200);
      if (status) q = q.eq("status", status);
      const term = query?.replace(/[^\p{L}\p{M}\p{N} -]/gu, "").trim();
      if (term) q = q.or(`full_name.ilike.%${term}%,phone.ilike.%${term}%,number.ilike.%${term}%`);
      const { data, error } = await q;
      check(error);
      return (data ?? []).map(toApplication);
    },
    async getApplication(id) {
      const [app, events] = await Promise.all([
        db.from("applications").select("*").eq("id", id).maybeSingle(),
        db.from("application_events").select("*").eq("application_id", id).order("created_at", { ascending: false }),
      ]);
      check(app.error);
      check(events.error);
      if (!app.data) return null;
      return {
        application: toApplication(app.data),
        events: (events.data ?? []).map(
          (r): EventRow => ({
            id: r.id,
            status: r.status,
            publicNote: r.public_note,
            privateNote: r.private_note,
            createdAt: r.created_at,
          }),
        ),
      };
    },
    async addEvent({ id, status, publicNote, privateNote }) {
      const { error } = await db.from("application_events").insert({
        application_id: id,
        status,
        public_note: publicNote,
        private_note: privateNote,
      });
      check(error);
    },
    async listCallbacks() {
      const { data, error } = await db
        .from("callbacks")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      check(error);
      return (data ?? []).map(
        (r): CallbackRow => ({
          id: r.id,
          fullName: r.full_name,
          phone: r.phone,
          question: r.question,
          contactMode: r.contact_mode,
          contactTime: r.contact_time,
          done: r.done,
          createdAt: r.created_at,
        }),
      );
    },
    async setCallbackDone(id, done) {
      const { error } = await db.from("callbacks").update({ done }).eq("id", id);
      check(error);
    },
    async listStories() {
      const { data, error } = await db.from("success_stories").select("*").order("created_at", { ascending: false });
      check(error);
      return (data ?? []).map((r) => ({ ...toStory(r), consentRef: r.consent_ref as string }));
    },
    async createStory(input) {
      const { error } = await db.from("success_stories").insert({
        student_name: input.studentName,
        from_point: input.fromPoint,
        outcome: input.outcome,
        year: input.year,
        quote: input.quote,
        consent_ref: input.consentRef,
      });
      check(error);
    },
    async setStoryPublished(id, published) {
      const { error } = await db.from("success_stories").update({ published }).eq("id", id);
      check(error);
    },
  };
}
