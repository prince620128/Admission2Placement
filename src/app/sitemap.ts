import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { programs } from "@/data/programs";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/programs", "/nios-vs-bosse", "/verify", "/proof", "/apply", "/track", "/contact", "/privacy", "/terms", "/refunds"];
  return [...pages, ...programs.map((p) => `/programs/${p.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
