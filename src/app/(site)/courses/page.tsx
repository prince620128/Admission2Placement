import type { Metadata } from "next";
import { CourseCards } from "@/components/course-explorer";
import { PageHead } from "@/components/page";
import { courseCards } from "@/data/catalog/cards";

export const metadata: Metadata = {
  title: "All courses, from Class 10 to MBA and medical",
  description: "Class 10, Class 12, BBA, BCA, BCom, BA, BSc, MBA, MCA, MA, BTech, MTech and medical: eligibility, duration, fees and recognised universities.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <PageHead title="All courses" crumb="Courses">
        <p>Each page gives eligibility, subjects, fees, universities and the official place to check it.</p>
      </PageHead>
      <div className="wrap space-y-12">
        {courseCards.map((c) => (
          <section key={c.id} id={c.id}>
            <h2 className="mb-5 flex flex-wrap items-center gap-3 text-2xl">
              {c.name}
              <span className="chip">{c.tagLine}</span>
            </h2>
            <CourseCards courses={c.courses} />
          </section>
        ))}
      </div>
    </>
  );
}
