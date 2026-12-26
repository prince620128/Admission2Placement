"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "./icon";

export type SuggestCourse = { slug: string; name: string; fullName: string; category: string; code?: string };
type Answers = { exam?: string; course?: string; mode?: string; state?: string; type?: string };

const exams = [
  { value: "school", label: "Not passed 10th or 12th yet", categories: ["school"] },
  { value: "ten", label: "Passed 10th", categories: ["school"] },
  { value: "twelve", label: "Passed 12th", categories: ["ug", "engineering", "medical"] },
  { value: "graduate", label: "Finished graduation", categories: ["pg", "engineering", "medical"] },
];

const afterGraduation = new Set(["mtech", "medical-pg"]);

export function Suggest({ courses, states }: { courses: SuggestCourse[]; states: string[] }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const heading = useRef<HTMLHeadingElement>(null);

  const exam = exams.find((e) => e.value === answers.exam);
  const options = courses.filter((c) => {
    if (!exam?.categories.includes(c.category)) return false;
    if (c.category === "engineering" || c.category === "medical") return afterGraduation.has(c.slug) === (exam.value === "graduate");
    return exam.value !== "ten" || c.slug === "class-12";
  });
  const course = courses.find((c) => c.slug === answers.course);

  const questions = [
    { key: "exam" as const, title: "What have you finished so far?", options: exams.map((e) => ({ value: e.value, label: e.label, text: "" })) },
    { key: "course" as const, title: "What do you want to study?", options: options.map((c) => ({ value: c.slug, label: c.name, text: c.fullName })) },
    {
      key: "mode" as const,
      title: "How do you want to study?",
      options: [
        { value: "online", label: "Online", text: "Classes on the internet, at your own time" },
        { value: "distance", label: "Distance", text: "Books at home, exams at a centre" },
        { value: "", label: "Either one", text: "Show me both" },
      ],
    },
    {
      key: "type" as const,
      title: "What kind of university?",
      options: [
        { value: "Open university", label: "Open university", text: "Government, usually the lowest fee" },
        { value: "State university", label: "State university", text: "Run under a state law" },
        { value: "Central university", label: "Central university", text: "Run under a central law" },
        { value: "Private university", label: "Private university", text: "Often more online support, higher fee" },
        { value: "", label: "Any", text: "Show me all of them" },
      ],
    },
    { key: "state" as const, title: "Does the state matter to you?", options: [] },
  ];
  const q = questions[step];

  function finish(next: Answers) {
    const query = new URLSearchParams();
    if (course?.code) query.set("course", course.code);
    for (const key of ["mode", "type", "state"] as const) if (next[key]) query.set(key, next[key]);
    router.push(`/universities?${query}`);
  }

  function choose(value: string) {
    const next = { ...answers, [q.key]: value, ...(q.key === "exam" && { course: undefined }) };
    setAnswers(next);
    if (q.key === "course" && !courses.find((c) => c.slug === value)?.code) {
      // School, engineering and medical courses are never online, so there is nothing more to ask.
      router.push(`/courses/${value}`);
      return;
    }
    if (step === questions.length - 1) return finish(next);
    move(step + 1);
  }

  function move(to: number) {
    setStep(to);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <div className="card mx-auto max-w-2xl p-5 md:p-8">
      <div className="mb-6 flex items-center gap-4">
        <div role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={questions.length} aria-valuenow={step + 1} className="h-2 flex-1 overflow-hidden rounded-full bg-panel">
          <div className="h-full rounded-full bg-stamp transition-[width] motion-reduce:transition-none" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
        </div>
        <span className="text-xs text-ink-soft">
          {step + 1} of {questions.length}
        </span>
      </div>
      <h2 ref={heading} tabIndex={-1} className="mb-5 text-2xl outline-none">
        {q.title}
      </h2>
      {q.key === "state" ? (
        <div>
          <label className="block text-sm font-medium">
            State
            <select value={answers.state ?? ""} onChange={(e) => setAnswers({ ...answers, state: e.target.value })} className="field mt-1">
              <option value="">Anywhere in India</option>
              {states.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <p className="mt-2 text-sm text-ink-soft">Online courses take students from every state. For distance, a nearby university makes exams easier.</p>
          <button type="button" onClick={() => finish(answers)} className="btn mt-6 min-h-12 w-full">
            Show my universities
          </button>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {q.options.map((o) => (
            <li key={o.label}>
              <button
                type="button"
                aria-pressed={answers[q.key] === o.value}
                onClick={() => choose(o.value)}
                className="flex h-full min-h-16 w-full items-center justify-between gap-3 rounded-md border-[1.5px] border-rule px-4 py-3 text-left hover:border-stamp hover:bg-platform aria-pressed:border-stamp aria-pressed:bg-platform"
              >
                <span>
                  <span className="block font-semibold">{o.label}</span>
                  {o.text && <span className="block text-xs text-ink-soft">{o.text}</span>}
                </span>
                <Icon name="right" className="size-4 text-stamp" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {step > 0 && (
        <button type="button" onClick={() => move(step - 1)} className="mt-5 inline-flex min-h-11 items-center gap-1 rounded-md pr-3 text-sm font-medium text-stamp hover:underline">
          <Icon name="left" className="size-4" />
          Back
        </button>
      )}
    </div>
  );
}
