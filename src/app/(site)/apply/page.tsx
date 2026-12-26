import type { Metadata } from "next";
import { ApplyForm } from "@/components/apply-form";
import { PageHead } from "@/components/page";
import { getStart, startPoints } from "@/data/routes";

export const metadata: Metadata = {
  title: "Start your application",
  description: "Apply online in four short steps. Free to send, with a number to check your status.",
  alternates: { canonical: "/apply" },
};

export default async function ApplyPage({ searchParams }: PageProps<"/apply">) {
  const query = await searchParams;
  const course = typeof query.course === "string" ? query.course : undefined;
  let from = typeof query.from === "string" ? getStart(query.from)?.id : undefined;
  if (!from && course) {
    // From a course page: choose the last exam only when a single one fits.
    const fits = startPoints.filter((s) => s.open.some((o) => o.to === course));
    if (fits.length === 1) from = fits[0].id;
  }
  const known = startPoints.some((s) => s.open.some((o) => o.to === course)) ? course : undefined;
  return (
    <>
      <PageHead title="Start your application">
        <p>Four short steps, about three minutes. You do not need to upload anything now.</p>
      </PageHead>
      <div className="wrap">
        <ApplyForm from={from} course={known} />
      </div>
    </>
  );
}
