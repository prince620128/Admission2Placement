import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  TooManyRequests,
  type ApplicationRow,
  type CallbackRow,
  type EventRow,
  type PublicStore,
  type StaffStore,
  type StoryRow,
} from "./types.ts";

/** Test storage on this computer. Used only by `npm run dev` when Supabase is not set up. */

type Data = {
  applications: ApplicationRow[];
  events: (EventRow & { applicationId: string })[];
  callbacks: CallbackRow[];
  stories: StoryRow[];
};

const DAY = 24 * 60 * 60 * 1000;

export function createLocalStore(dir = path.join(process.cwd(), ".data")): PublicStore & StaffStore {
  const file = path.join(dir, "store.json");
  let queue: Promise<unknown> = Promise.resolve();

  async function read(): Promise<Data> {
    try {
      return JSON.parse(await readFile(file, "utf8")) as Data;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      return { applications: [], events: [], callbacks: [], stories: [] };
    }
  }

  function write<T>(change: (data: Data) => T): Promise<T> {
    const run = queue.then(async () => {
      const data = await read();
      const result = change(data);
      await mkdir(dir, { recursive: true });
      await writeFile(`${file}.tmp`, JSON.stringify(data, null, 2));
      await rename(`${file}.tmp`, file);
      return result;
    });
    queue = run.catch(() => {});
    return run;
  }

  const now = () => new Date().toISOString();
  const recent = (createdAt: string) => Date.now() - Date.parse(createdAt) < DAY;
  const newestFirst = <T extends { createdAt: string }>(rows: T[]) =>
    [...rows].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return {
    createApplication: (input) =>
      write((data) => {
        if (data.applications.filter((a) => a.phone === input.phone && recent(a.createdAt)).length >= 3) {
          throw new TooManyRequests();
        }
        const id = randomUUID();
        const number = `A2P-${randomUUID().slice(0, 8).toUpperCase()}`;
        data.applications.push({ ...input, id, number, status: "received", createdAt: now() });
        data.events.push({
          id: randomUUID(),
          applicationId: id,
          status: "received",
          publicNote: null,
          privateNote: null,
          createdAt: now(),
        });
        return { number };
      }),

    async track(number, phone) {
      const data = await read();
      const app = data.applications.find((a) => a.number === number && a.phone === phone);
      if (!app) return null;
      return {
        number: app.number,
        program: app.program,
        status: app.status,
        createdAt: app.createdAt,
        events: newestFirst(data.events.filter((e) => e.applicationId === app.id)).map((e) => ({
          status: e.status,
          note: e.publicNote,
          createdAt: e.createdAt,
        })),
      };
    },

    createCallback: (input) =>
      write((data) => {
        if (data.callbacks.filter((c) => c.phone === input.phone && recent(c.createdAt)).length >= 3) {
          throw new TooManyRequests();
        }
        data.callbacks.push({ ...input, id: randomUUID(), done: false, createdAt: now() });
      }),

    async publishedStories() {
      const { stories } = await read();
      return stories.filter((s) => s.published).map(({ consentRef: _private, ...story }) => story);
    },

    async listApplications({ status, query }) {
      const { applications } = await read();
      const q = query?.toLowerCase();
      return newestFirst(applications).filter(
        (a) =>
          (!status || a.status === status) &&
          (!q || [a.fullName, a.phone, a.number].some((v) => v.toLowerCase().includes(q))),
      );
    },

    async getApplication(id) {
      const data = await read();
      const application = data.applications.find((a) => a.id === id);
      if (!application) return null;
      return { application, events: newestFirst(data.events.filter((e) => e.applicationId === id)) };
    },

    addEvent: ({ id, status, publicNote, privateNote }) =>
      write((data) => {
        const app = data.applications.find((a) => a.id === id);
        if (!app) throw new Error("Application not found");
        app.status = status;
        data.events.push({ id: randomUUID(), applicationId: id, status, publicNote, privateNote, createdAt: now() });
      }),

    async listCallbacks() {
      return newestFirst((await read()).callbacks);
    },

    setCallbackDone: (id, done) =>
      write((data) => {
        const row = data.callbacks.find((c) => c.id === id);
        if (row) row.done = done;
      }),

    async listStories() {
      return (await read()).stories;
    },

    createStory: (input) =>
      write((data) => {
        data.stories.unshift({ ...input, id: randomUUID(), published: false });
      }),

    setStoryPublished: (id, published) =>
      write((data) => {
        const row = data.stories.find((s) => s.id === id);
        if (row) row.published = published;
      }),
  };
}
