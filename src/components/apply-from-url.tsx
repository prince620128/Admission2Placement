"use client";

import { useSearchParams } from "next/navigation";
import { getStart, startPoints } from "@/data/routes";
import { ApplyForm } from "./apply-form";

/** Fills in what the link already says, such as /apply?course=mba. */
export function ApplyFromUrl() {
  const query = useSearchParams();
  const course = query.get("course") ?? undefined;
  let from = getStart(query.get("from") ?? undefined)?.id;
  if (!from && course) {
    // From a course page: choose the last exam only when a single one fits.
    const fits = startPoints.filter((s) => s.open.some((o) => o.to === course));
    if (fits.length === 1) from = fits[0].id;
  }
  const known = startPoints.some((s) => s.open.some((o) => o.to === course)) ? course : undefined;
  return <ApplyForm key={`${from}${known}`} from={from} course={known} />;
}
