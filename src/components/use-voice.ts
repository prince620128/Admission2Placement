"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** The browser's own speech reader. TypeScript has no types for it yet. */
type Recogniser = {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
};
type Maker = new () => Recogniser;

const maker = () => (window as { SpeechRecognition?: Maker; webkitSpeechRecognition?: Maker }).SpeechRecognition ?? (window as { webkitSpeechRecognition?: Maker }).webkitSpeechRecognition;
const never = () => () => {};

export type Speech = "en-IN" | "hi-IN";

const problems: Record<string, string> = {
  "not-allowed": "The microphone is off for this site. Allow it in your browser, or type instead.",
  "service-not-allowed": "This browser does not allow voice search. Type instead.",
  "audio-capture": "No microphone was found. Type instead.",
  network: "Voice search needs the internet. Type instead.",
  "no-speech": "We did not hear anything. Tap the microphone and try again.",
};

export function useVoice(onHeard: (text: string, done: boolean) => void) {
  const supported = useSyncExternalStore(never, () => Boolean(maker()), () => false);
  const [listening, setListening] = useState(false);
  const [problem, setProblem] = useState("");
  const [speech, setSpeech] = useState<Speech>("en-IN");
  const current = useRef<Recogniser | null>(null);
  const heard = useRef(onHeard);
  useEffect(() => {
    heard.current = onHeard;
  });
  useEffect(() => stop, []);

  function stop() {
    const r = current.current;
    current.current = null;
    r?.abort();
  }

  function start(next: Speech = speech) {
    const Make = maker();
    if (!Make) return;
    stop();
    const r = new Make();
    r.lang = next;
    r.interimResults = true;
    r.onresult = (e) => {
      if (current.current !== r) return;
      const all = Array.from(e.results);
      heard.current(all.map((x) => x[0].transcript).join(" ").trim(), all.every((x) => x.isFinal));
    };
    r.onerror = (e) => {
      if (current.current === r && e.error !== "aborted") setProblem(problems[e.error] ?? "Voice search stopped. Try again, or type instead.");
    };
    r.onend = () => {
      if (current.current && current.current !== r) return;
      current.current = null;
      setListening(false);
    };
    current.current = r;
    setSpeech(next);
    setProblem("");
    setListening(true);
    r.start();
  }

  return {
    supported,
    listening,
    problem,
    speech,
    start,
    clear: () => setProblem(""),
    stop: () => {
      stop();
      setListening(false);
    },
  };
}
