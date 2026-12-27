import { searchIndex } from "@/data/search-index";

/** Built once with the site. The search box fetches it the first time someone uses it. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchIndex);
}
