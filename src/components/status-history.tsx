import { formatDate } from "@/lib/format";
import { journey, statusInfo } from "@/lib/status";
import type { TrackResult } from "@/lib/store/types";

/** The application's position on the line, then its dated history. */
export function StatusHistory({ status, events }: Pick<TrackResult, "status" | "events">) {
  const outside = !journey.includes(status);
  // When on hold or closed, show how far it had come.
  const reached = journey.indexOf(outside ? (events.find((e) => journey.includes(e.status))?.status ?? "received") : status);
  return (
    <div>
      <ol className="grid gap-0 sm:grid-cols-5">
        {journey.map((s, i) => {
          const done = i <= reached;
          const here = i === reached && !outside;
          return (
            <li
              key={s}
              aria-current={here ? "step" : undefined}
              className="relative flex min-h-17 items-start gap-3 pl-9 sm:block sm:min-h-0 sm:pt-9 sm:pl-0"
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute -top-17 bottom-[calc(100%-0.75rem)] left-2 w-1.5 sm:top-2 sm:right-[calc(100%-0.75rem)] sm:bottom-auto sm:left-[calc(-100%+0.75rem)] sm:h-1.5 sm:w-auto ${done ? "bg-stamp" : "bg-rule"}`}
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 z-1 size-[1.375rem] rounded-full border-4 ${done ? "border-stamp" : "border-rule"} ${here ? "bg-board" : "bg-white"}`}
              />
              <span className={here ? "font-bold" : done ? "" : "text-ink-soft"}>
                <span lang="hi" className="block text-sm">
                  {statusInfo[s].hi}
                </span>
                {statusInfo[s].label}
              </span>
            </li>
          );
        })}
      </ol>
      {outside && (
        <p className="mt-5 font-bold">
          {statusInfo[status].label}: {statusInfo[status].text}
        </p>
      )}
      <h3 className="mt-8 text-lg">History</h3>
      <ul className="mt-2 divide-y divide-rule border-y border-rule">
        {events.map((e) => (
          <li key={e.createdAt} className="grid gap-x-6 py-3 sm:grid-cols-[8rem_1fr]">
            <time dateTime={e.createdAt} className="text-ink-soft">
              {formatDate(e.createdAt)}
            </time>
            <div>
              <p className="font-semibold">{statusInfo[e.status].label}</p>
              <p className="max-w-prose whitespace-pre-line">{e.note ?? statusInfo[e.status].text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
