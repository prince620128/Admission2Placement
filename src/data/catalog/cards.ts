import type { ExplorerCategory } from "../../components/course-explorer.tsx";
import { categories, coursesIn } from "./courses.ts";
import { findUniversities } from "./universities.ts";

/** Course cards by category, with the number of universities in UGC's list. */
export const courseCards: ExplorerCategory[] = categories.map(({ id, name, tagLine }) => ({
  id,
  name,
  tagLine,
  courses: coursesIn(id).map((c) => ({
    slug: c.slug,
    name: c.name,
    fullName: c.fullName,
    icon: c.icon,
    duration: c.duration,
    code: c.degree,
    count: c.degree ? findUniversities({ course: c.degree }).length : 0,
  })),
}));
