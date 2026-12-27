import type { Metadata } from "next";
import { CourseCards } from "@/components/course-explorer";
import { PageHead } from "@/components/page";
import { Photo } from "@/components/photo";
import { photoFor } from "@/data/photos";
import { courseCards } from "@/data/catalog/cards";

export const metadata: Metadata = {
  title: "All courses, from Class 10 to MBA and medical",
  description: "Class 10, Class 12, BBA, BCA, BCom, BA, BSc, MBA, MCA, MA, BTech, MTech and medical: eligibility, duration, fees and recognised universities.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <PageHead title="All courses" crumb="Courses" photo="classroom">
        <p>Each page gives eligibility, subjects, fees, universities and the official place to check it.</p>
      </PageHead>
      <div className="wrap space-y-12">
        {courseCards.map((c) => (
          <section key={c.id} id={c.id}>
            <div className="mb-5 flex items-center gap-4 md:gap-6">
              <Photo id={photoFor[c.id]} sizes="11rem" className="h-20 w-28 shrink-0 rounded-md md:h-28 md:w-44" />
              <div>
                <h2 className="text-2xl">{c.name}</h2>
                <p className="mt-1 text-ink-soft">{c.tagLine}</p>
              </div>
            </div>
            <CourseCards courses={c.courses} />
          </section>
        ))}
      </div>
    </>
  );
}
