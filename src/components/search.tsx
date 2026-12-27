"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ask } from "@/lib/ask";
import type { SearchItem } from "@/lib/search";
import { Icon, type IconId } from "./icon";
import { useVoice } from "./use-voice";

const icons: Record<SearchItem["kind"], IconId> = { course: "certificate", university: "library", tool: "checklist", answer: "spark" };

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
 * Finds a course, university or tool by name, or by a whole sentence, typed or spoken. Without the list (no internet, no JavaScript)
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
  const found = ask(items, text);
  const voice = useVoice(async (said, done) => {
    setText(said);
    setActive(-1);
    if (!done) return;
    voice.stop();
    setOpen(true);
    const best = ask(await prepare(), said)[0];
    if (best?.exact) go(best.href);
    else input.current?.focus();
  });
  const showing = open && found.length > 0 && !voice.listening && !voice.problem;

  async function prepare() {
    if (items.length) return items;
    const list = await loadIndex().catch(() => []);
    if (list.length) setItems(list);
    return list;
  }

  function go(href: string) {
    setOpen(false);
    input.current?.blur();
    // Straight to the matches, past the top of that page.
    router.push(href.startsWith("/universities?") ? `${href}#count` : href);
    onDone?.();
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (found[active]) return go(found[active].href);
    // Someone who types fast can press Search before the list has arrived.
    const ready = items.length ? found : ask(await prepare(), text);
    if (ready[0]?.exact || (ready.length > 0 && !ready.some((f) => f.kind === "university"))) return go(ready[0].href);
    go(text.trim() ? `/universities?q=${encodeURIComponent(text.trim())}` : "/universities");
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && showing) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Escape" && (voice.listening || voice.problem)) {
      event.preventDefault();
      voice.stop();
      voice.clear();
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
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        setOpen(false);
        voice.clear();
      }}
      className="relative w-full"
    >
      <div className={`flex items-center gap-2 rounded-lg border-[1.5px] border-field bg-white focus-within:border-stamp focus-within:shadow-lift ${large ? "p-1.5 pl-4 md:p-2 md:pl-5" : "p-1.5 pl-4"}`}>
        <Icon name="search" className="size-5 text-stamp max-sm:hidden" />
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
          placeholder={large ? "Try BBA in Bihar" : "Course or university"}
          value={text}
          onFocus={() => {
            prepare();
            setOpen(true);
          }}
          onChange={(e) => {
            prepare();
            voice.stop();
            voice.clear();
            setText(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-soft ${large ? "min-h-11 md:text-lg" : "min-h-11"}`}
        />
        {voice.supported && (
          <button
            type="button"
            aria-label={voice.listening ? "Stop listening" : "Search by voice"}
            aria-pressed={voice.listening}
            onClick={() => {
              if (voice.listening) return voice.stop();
              prepare();
              setText("");
              voice.start();
            }}
            className="grid size-11 shrink-0 place-items-center rounded-md text-stamp hover:bg-platform aria-pressed:bg-stamp aria-pressed:text-white"
          >
            <Icon name="mic" className={`size-5.5 ${voice.listening ? "motion-safe:animate-pulse" : ""}`} />
          </button>
        )}
        <button type="submit" aria-label="Search" className={`btn shrink-0 max-sm:size-11 max-sm:p-0 ${large ? "md:min-h-12 md:px-7 md:text-base" : ""}`}>
          <Icon name="search" className="size-5 sm:hidden" />
          <span className="max-sm:hidden">Search</span>
        </button>
      </div>
      {(voice.listening || voice.problem) && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 rounded-lg border border-rule bg-white p-4 shadow-pop">
          <p role="status" className="font-semibold">
            {voice.problem || (text ? `"${text}"` : "Listening. Say what you want to study.")}
          </p>
          {voice.listening && (
            <>
              <p className="mt-1 text-sm text-ink-soft">For example: online MBA under two lakh, or 12th fail.</p>
              <div role="group" aria-label="Language you will speak" className="mt-3 flex flex-wrap items-center gap-2">
                {([["en-IN", "English"], ["hi-IN", "Hindi"]] as const).map(([code, name]) => (
                  <button key={code} type="button" aria-pressed={voice.speech === code} onClick={() => voice.speech !== code && voice.start(code)} className="min-h-10 rounded-full border border-panel px-4 text-sm font-medium hover:border-stamp aria-pressed:border-stamp aria-pressed:bg-platform aria-pressed:text-stamp">
                    {name}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-ink-soft">Your browser turns the sound into text. We never receive the sound.</p>
            </>
          )}
        </div>
      )}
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
