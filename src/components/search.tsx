"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { searchItems, type SearchItem } from "@/lib/search";
import { Icon, type IconId } from "./icon";

const icons: Record<SearchItem["kind"], IconId> = { course: "certificate", university: "library", tool: "spark" };

let index: Promise<SearchItem[]> | null = null;
/** Fetched the first time a search box is used, then kept until the page is closed. */
function loadIndex() {
  index ??= fetch("/search.json").then((r) => {
    if (!r.ok) throw new Error(`Search list: ${r.status}`);
    return r.json() as Promise<SearchItem[]>;
  });
  index.catch(() => (index = null));
  return index;
}

/**
 * Finds a course, university or tool by name. Without the list (no internet, no JavaScript)
 * it is still an ordinary form that opens the universities page.
 */
export function Search({ large, onDone }: { large?: boolean; onDone?: () => void }) {
  const router = useRouter();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<SearchItem[]>([]);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const found = searchItems(items, text);
  const showing = open && found.length > 0;

  function prepare() {
    if (!items.length) loadIndex().then(setItems, () => {});
  }

  function go(href: string) {
    setOpen(false);
    input.current?.blur();
    router.push(href);
    onDone?.();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (found[active]) return go(found[active].href);
    if (found[0]?.exact || (found.length > 0 && !found.some((f) => f.kind === "university"))) return go(found[0].href);
    go(text.trim() ? `/universities?q=${encodeURIComponent(text.trim())}` : "/universities");
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && showing) {
      event.preventDefault();
      setOpen(false);
    } else if (showing && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((n) => (n < 0 && step < 0 ? found.length - 1 : (n + step + found.length) % found.length));
    }
  }

  return (
    <form
      role="search"
      action="/universities"
      onSubmit={onSubmit}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      className="relative w-full"
    >
      <div className={`flex items-center gap-2 rounded-lg border-[1.5px] border-field bg-white focus-within:border-stamp focus-within:shadow-lift ${large ? "p-1.5 pl-4 md:p-2 md:pl-5" : "p-1.5 pl-4"}`}>
        <Icon name="search" className="size-5 text-stamp" />
        <input
          ref={input}
          name="q"
          type="text"
          role="combobox"
          aria-label="Search courses and universities"
          aria-expanded={showing}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={showing && active >= 0 ? `${id}-${active}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          maxLength={80}
          placeholder="Course or university"
          value={text}
          onFocus={() => {
            prepare();
            setOpen(true);
          }}
          onChange={(e) => {
            prepare();
            setText(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-soft ${large ? "min-h-11 md:text-lg" : "min-h-11"}`}
        />
        <button type="submit" className={`btn shrink-0 ${large ? "md:min-h-12 md:px-7 md:text-base" : ""}`}>
          Search
        </button>
      </div>
      <ul id={`${id}-list`} role="listbox" aria-label="Matches" hidden={!showing} className="absolute inset-x-0 top-full z-20 mt-2 max-h-[min(24rem,55dvh)] overflow-y-auto rounded-lg border border-rule bg-white p-2 shadow-pop">
        {found.map((item, i) => (
          <li
            key={item.href}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === active}
            onMouseEnter={() => setActive(i)}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => go(item.href)}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-3 py-2 aria-selected:bg-platform"
          >
            <Icon name={icons[item.kind]} className="size-5 text-stamp" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{item.name}</span>
              <span className="block truncate text-xs text-ink-soft">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
      <span role="status" className="sr-only">
        {open && text.trim() && items.length > 0 ? (found.length ? `${found.length} matches` : "No match. Press Search to look through all universities.") : ""}
      </span>
    </form>
  );
}
