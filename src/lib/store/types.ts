import type { Status } from "../status.ts";
import type { ApplicationInput, CallbackInput, StoryInput } from "../validation.ts";

export type NewApplication = Omit<ApplicationInput, "consent" | "guardianConsent">;
export type NewCallback = Omit<CallbackInput, "consent">;

export type ApplicationRow = NewApplication & {
  id: string;
  number: string;
  status: Status;
  createdAt: string;
};

export type EventRow = {
  id: string;
  status: Status;
  publicNote: string | null;
  privateNote: string | null;
  createdAt: string;
};

export type TrackResult = {
  number: string;
  program: string;
  status: Status;
  createdAt: string;
  events: { status: Status; note: string | null; createdAt: string }[];
};

export type CallbackRow = NewCallback & { id: string; done: boolean; createdAt: string };

export type StoryRow = Omit<StoryInput, "consentRef"> & { id: string; published: boolean; consentRef?: string };

export class TooManyRequests extends Error {}
export class NotConfigured extends Error {}

export interface PublicStore {
  createApplication(input: NewApplication): Promise<{ number: string }>;
  track(number: string, phone: string): Promise<TrackResult | null>;
  createCallback(input: NewCallback): Promise<void>;
  publishedStories(): Promise<StoryRow[]>;
}

export interface StaffStore {
  listApplications(filter: { status?: Status; query?: string }): Promise<ApplicationRow[]>;
  getApplication(id: string): Promise<{ application: ApplicationRow; events: EventRow[] } | null>;
  addEvent(input: { id: string; status: Status; publicNote: string | null; privateNote: string | null }): Promise<void>;
  listCallbacks(): Promise<CallbackRow[]>;
  setCallbackDone(id: string, done: boolean): Promise<void>;
  listStories(): Promise<StoryRow[]>;
  createStory(input: StoryInput): Promise<void>;
  setStoryPublished(id: string, published: boolean): Promise<void>;
}
