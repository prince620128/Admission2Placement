import type { PhotoId } from "@/components/photo";
import type { Category } from "./catalog/courses";

/** The photo beside each group of courses. */
export const photoFor: Record<Category["id"], PhotoId> = {
  school: "exam",
  ug: "library",
  pg: "office",
  engineering: "circuit",
  medical: "stethoscope",
};
