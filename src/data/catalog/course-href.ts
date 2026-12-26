/** Two application types cover several courses, so they lead to a list instead of one page. */
export const courseHref = (slug: string) =>
  slug === "ug-degrees" ? "/courses#ug" : slug === "pg-degrees" ? "/courses#pg" : `/courses/${slug}`;
