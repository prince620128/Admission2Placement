import Link from "next/link";

export type Panel = { photo: string; name: string; href: string; at?: string };

/**
 * Slanted photos side by side, each one a link. The people are from free photos, so the names on them are stages, never people.
 * Many narrow panels carry their name down the side. A few wide ones carry it along the bottom.
 */
export function Panels({ items, wide }: { items: Panel[]; wide?: boolean }) {
  return (
    <ul className="flex h-full min-h-52 gap-1.5 px-3 sm:max-lg:min-h-72 lg:min-h-0 lg:px-5">
      {items.map((p, i) => {
        const spare = !wide && i % 2 === 1;
        return (
          <li key={p.photo} className={`relative min-w-0 flex-1 -skew-x-6 overflow-hidden bg-stamp-dark transition-[flex-grow] duration-300 motion-reduce:transition-none ${wide ? "focus-within:grow-[1.25] hover:grow-[1.25]" : "focus-within:grow-[1.9] hover:grow-[1.9]"} ${spare ? "max-sm:hidden" : ""}`}>
            <img
              src={`/photos/${p.photo}-panel.webp`}
              alt=""
              width={560}
              height={853}
              loading={spare ? "lazy" : "eager"}
              decoding="async"
              style={{ objectPosition: p.at }}
              className="absolute inset-y-0 -left-8 h-full w-[calc(100%+4rem)] max-w-none skew-x-6 object-cover"
            />
            <span aria-hidden="true" className={wide ? "absolute inset-x-0 bottom-0 h-1/2 lg:h-2/5 bg-linear-to-t from-ink via-ink/75 to-transparent" : "absolute inset-y-0 right-0 w-20 bg-linear-to-l from-ink/90 to-transparent"} />
            {wide ? (
              <Link href={p.href} className="absolute inset-0 flex items-end pb-4 pl-2 text-[0.75rem] font-semibold focus-visible:-outline-offset-4 focus-visible:outline-board min-[22rem]:pl-3 min-[22rem]:text-sm xs:text-base sm:pb-6 sm:pl-5 sm:text-xl lg:pb-4 lg:text-lg 2xl:text-2xl">
                <span className="skew-x-6">{p.name}</span>
              </Link>
            ) : (
              <Link href={p.href} className="absolute inset-0 flex justify-end pt-4 pr-2 text-sm font-semibold tracking-wide focus-visible:-outline-offset-4 focus-visible:outline-board sm:text-base">
                <span className="rotate-180 text-right [writing-mode:vertical-rl]">{p.name}</span>
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
