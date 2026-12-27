import type { Metadata } from "next";
import { PageHead } from "@/components/page";
import { Suggest } from "@/components/suggest";
import { courses } from "@/data/catalog/courses";
import { universityStates } from "@/data/catalog/universities";

export const metadata: Metadata = {
  title: "Find a university that fits you",
  description: "Answer five short questions and see recognised universities that match your course, mode, type and state.",
  alternates: { canonical: "/suggest" },
};

export default function SuggestPage() {
  return (
    <>
      <PageHead title="Find a university that fits you" crumb="Find my university" photo="laptop">
        <p>Five short questions. No phone number needed.</p>
      </PageHead>
      <div className="wrap">
        <Suggest courses={courses.map(({ slug, name, fullName, category, degree }) => ({ slug, name, fullName, category, code: degree }))} states={universityStates} />
      </div>
    </>
  );
}
