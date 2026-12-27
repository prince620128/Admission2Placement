import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { courseFor, courses } from "@/data/catalog/courses";
import { fees } from "@/data/catalog/fees";
import { universities } from "@/data/catalog/universities";
import { tools } from "@/data/nav";
import { trainings } from "@/data/trainings";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/courses",
    "/universities",
    "/apply",
    "/privacy",
    "/terms",
    "/refunds",
    ...tools.map((t) => t.href),
    ...trainings.map((t) => `/placement/${t.slug}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...universities.map((u) => `/university/${u.slug}`),
    // Only the course pages that search engines may index. See their generateMetadata.
    ...fees.map((f) => `/university/${f.university}/${courseFor(f.course)!.slug}`),
  ];
  return [...new Set(paths)].map((path) => ({ url: `${site.url}${path}` }));
}
