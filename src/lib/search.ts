/** One thing a visitor can jump to. `also` holds other words people type for it. */
export type SearchItem = { href: string; name: string; detail: string; kind: "course" | "university" | "tool" | "answer"; also?: string };

/** Words that do not help to tell one result from another. */
const FILLER = new Set(["online", "distance", "course", "courses", "degree", "college", "admission", "fee", "fees", "in", "for", "of", "the", "from"]);

const plain = (text: string) => text.toLowerCase().replace(/[.()']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/**
 * Best matches first: the whole name, then the start of a name, then the start of any word, then anywhere.
 * `exact` marks a result that needs no choosing, such as "mba" or "lpu".
 */
export function searchItems(items: SearchItem[], typed: string, limit = 8): (SearchItem & { exact: boolean })[] {
  const all = plain(typed).split(" ").filter(Boolean);
  const telling = all.filter((w) => !FILLER.has(w));
  const words = telling.length ? telling : all;
  if (!words.length) return [];
  const query = words.join(" ");
  const joined = query.replaceAll(" ", "");
  const scored = items
    .flatMap((item) => {
      const name = plain(item.name);
      const text = ` ${name} ${plain(`${item.detail} ${item.also ?? ""}`)}`;
      const exact = name === query || name.replaceAll(" ", "") === joined || ` ${plain(item.also ?? "")} `.includes(` ${query} `);
      const score = exact ? 0 : name.startsWith(query) ? 1 : words.every((w) => text.includes(` ${w}`)) ? 2 : words.every((w) => text.includes(w)) && query.length > 2 ? 3 : -1;
      return score < 0 ? [] : [{ item, score }];
    })
    .sort((a, b) => a.score - b.score);
  // Letters found in the middle of a word are a last resort: "lpu" should not bring up Sambalpur.
  const last = scored[0]?.score === 3 ? 3 : 2;
  return scored
    .filter((r) => r.score <= last)
    .slice(0, limit)
    .map((r) => ({ ...r.item, exact: r.score === 0 }));
}
