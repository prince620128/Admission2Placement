"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { submitApplication } from "@/app/actions";
import { CheckField, ChoiceField, FormErrors, FormMessage, SelectField, TextArea, TextField, Trap } from "@/components/form";
import { Sent } from "@/components/sent";
import { useForm } from "@/components/use-form";
import { startPoints, stations } from "@/data/routes";
import { states } from "@/data/states";

const steps = ["Course", "Student", "Contact", "Check and send"];

const fieldStep: Record<string, number> = {
  startingPoint: 0,
  program: 0,
  message: 0,
  fullName: 1,
  dob: 1,
  state: 1,
  city: 1,
  phone: 2,
  email: 2,
  guardianName: 2,
  guardianPhone: 2,
  contactMode: 2,
  contactTime: 2,
  guardianConsent: 3,
  consent: 3,
};

const modeLabel: Record<string, string> = { call: "Phone call", whatsapp: "WhatsApp", email: "Email" };
const timeLabel: Record<string, string> = {
  morning: "Morning, 9 to 12",
  afternoon: "Afternoon, 12 to 4",
  evening: "Evening, 4 to 8",
};

function isMinor(dob: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return false;
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() - 18);
  return dob > limit.toISOString().slice(0, 10);
}

export function ApplyForm({ from, course }: { from?: string; course?: string }) {
  const [step, setStep] = useState(0);
  const [start, setStart] = useState(from ?? "");
  const [program, setProgram] = useState(course ?? "");
  const [dob, setDob] = useState("");
  const [summary, setSummary] = useState<[string, string][]>([]);
  const heading = useRef<HTMLHeadingElement>(null);

  const { state, pending, formProps } = useForm(submitApplication, ({ errors }) => {
    const first = Math.min(...Object.keys(errors ?? {}).map((k) => fieldStep[k] ?? 3));
    if (Number.isFinite(first)) setStep(first);
  });

  const options = startPoints.find((s) => s.id === start)?.open ?? [];
  const chosen = options.length === 1 ? options[0].to : program;
  const minor = isMinor(dob);

  function go(next: number) {
    const form = formProps.ref.current!;
    if (next > step) {
      const fields = form.querySelectorAll<HTMLInputElement>(`[data-step="${step}"] :is(input, select, textarea)`);
      for (const field of fields) if (!field.reportValidity()) return;
    }
    if (next === 3) {
      const get = (key: string) => String(new FormData(form).get(key) ?? "").trim();
      const rows: [string, string][] = [
        ["Last exam", startPoints.find((s) => s.id === start)?.label ?? ""],
        ["Course", stations[chosen as keyof typeof stations]?.name ?? ""],
        ["Student", get("fullName")],
        ["Date of birth", get("dob").split("-").reverse().join("/")],
        ["Place", `${get("city")}, ${get("state")}`],
        ["Mobile", get("phone")],
        ["Email", get("email")],
        ["Parent or guardian", minor ? `${get("guardianName")}, ${get("guardianPhone")}` : ""],
        ["Contact by", `${modeLabel[get("contactMode")]}. ${timeLabel[get("contactTime")]}`],
        ["Your note", get("message")],
      ];
      setSummary(rows.filter(([, value]) => value));
    }
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus();
      heading.current?.scrollIntoView({ block: "nearest" });
    });
  }

  if (state.result) return <Done number={state.result.number} />;

  return (
    <FormErrors value={state.errors ?? {}}>
      <form {...formProps} className="max-w-2xl">
        <ol className="mb-8 grid grid-cols-4 gap-1.5 text-sm">
          {steps.map((label, i) => (
            <li
              key={label}
              aria-current={i === step ? "step" : undefined}
              className={`border-t-[6px] pt-2 leading-tight ${i <= step ? "border-stamp font-semibold" : "border-rule text-ink-soft"}`}
            >
              {label}
            </li>
          ))}
        </ol>

        <h2 ref={heading} tabIndex={-1} className="mb-6 text-xl outline-none">
          {["Where are you now, and what do you want to study?", "Who is the student?", "How should we reach you?", "Check your answers"][step]}
        </h2>

        <div className="mb-6 empty:hidden">
          <FormMessage>{state.message}</FormMessage>
        </div>

        <div data-step="0" hidden={step !== 0} className="space-y-6">
          <ChoiceField
            name="startingPoint"
            label="Last exam"
            value={start}
            onChange={(v) => {
              setStart(v);
              // Keep the course they came for, if this starting point allows it.
              setProgram(startPoints.find((p) => p.id === v)?.open.find((o) => o.to === course)?.to ?? "");
            }}
            options={startPoints.map((s) => ({ value: s.id, label: s.label, hi: s.hi }))}
          />
          {start && (
            <SelectField
              name="program"
              label="Course you want"
              hint="Only the routes open to you are listed. Not sure? Pick the closest one."
              value={chosen}
              onChange={(e) => setProgram(e.target.value)}
              required
            >
              <option value="">Choose a course</option>
              {options.map((o) => (
                <option key={o.to} value={o.to}>
                  {stations[o.to].name}
                </option>
              ))}
            </SelectField>
          )}
          <TextArea
            name="message"
            label="Anything we should know? (optional)"
            hint="For example: failed subjects, entrance rank, budget, or preferred city."
            maxLength={600}
          />
        </div>

        <div data-step="1" hidden={step !== 1} className="space-y-6">
          <TextField name="fullName" label="Full name, as on the marksheet" autoComplete="name" required minLength={2} maxLength={80} />
          <TextField
            name="dob"
            label="Date of birth"
            type="date"
            required
            min="1936-01-01"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
          <SelectField name="state" label="State" autoComplete="address-level1" defaultValue="" required>
            <option value="">Choose your state</option>
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </SelectField>
          <TextField name="city" label="City or district" autoComplete="address-level2" required minLength={2} maxLength={60} />
        </div>

        <div data-step="2" hidden={step !== 2} className="space-y-6">
          <TextField
            name="phone"
            label="Mobile number"
            hint="You will need this number to check your status."
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            minLength={10}
            maxLength={16}
          />
          <TextField name="email" label="Email (optional)" type="email" autoComplete="email" maxLength={120} />
          {minor && (
            <div className="space-y-6 rounded-md bg-platform p-5">
              <p>The student is under 18, so we need a parent or guardian too.</p>
              <TextField name="guardianName" label="Parent's or guardian's name" required minLength={2} maxLength={80} />
              <TextField
                name="guardianPhone"
                label="Their mobile number"
                type="tel"
                inputMode="tel"
                required
                minLength={10}
                maxLength={16}
              />
            </div>
          )}
          <ChoiceField
            name="contactMode"
            label="Contact me by"
            defaultValue="call"
            options={Object.entries(modeLabel).map(([value, label]) => ({ value, label }))}
          />
          <ChoiceField
            name="contactTime"
            label="Best time"
            defaultValue="morning"
            options={Object.entries(timeLabel).map(([value, label]) => ({ value, label }))}
          />
        </div>

        <div data-step="3" hidden={step !== 3} className="space-y-6">
          <dl className="divide-y divide-rule border-y border-rule">
            {summary.map(([label, value]) => (
              <div key={label} className="grid gap-x-6 py-2.5 sm:grid-cols-[11rem_1fr]">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="font-medium wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
          {minor && (
            <CheckField name="guardianConsent">
              I am the parent or guardian named above. I agree to this application and to the use of the student&apos;s
              details for it.
            </CheckField>
          )}
          <CheckField name="consent">
            Use these details to guide me and process this application. I can ask you to delete them at any time. See the{" "}
            <Link href="/privacy" target="_blank" className="link">
              privacy page
            </Link>
            .
          </CheckField>
          <p className="text-ink-soft">Sending this is free. It does not commit you to any course or fee.</p>
        </div>

        <Trap />

        <div className="mt-8 flex flex-wrap gap-3">
          {step > 0 && (
            <button type="button" className="btn-quiet" onClick={() => go(step - 1)}>
              Back
            </button>
          )}
          {step < 3 ? (
            <button key="next" type="button" className="btn" disabled={step === 0 && !start} onClick={() => go(step + 1)}>
              Continue
            </button>
          ) : (
            <button key="send" type="submit" className="btn" disabled={pending}>
              {pending ? "Sending…" : "Send application"}
            </button>
          )}
        </div>
      </form>
    </FormErrors>
  );
}

function Done({ number }: { number: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Sent className="max-w-2xl">
      <h2 className="text-2xl">Application sent</h2>
      <p className="mt-3">Save this number. You need it, with your mobile number, to check your status.</p>
      <p className="board my-6 inline-block px-6 py-4 text-2xl font-bold tracking-wide select-all">{number}</p>
      <div className="no-print flex flex-wrap gap-3">
        <button
          type="button"
          className="btn"
          onClick={async () => {
            await navigator.clipboard.writeText(number);
            setCopied(true);
          }}
        >
          {copied ? "Copied" : "Copy number"}
        </button>
        <button type="button" className="btn-quiet" onClick={() => window.print()}>
          Print
        </button>
        <Link href={`/track?number=${number}`} className="btn-quiet">
          Check status
        </Link>
      </div>
      <h3 className="mt-10 text-lg">What happens next</h3>
      <p className="mt-1 max-w-prose">
        A counsellor contacts you in the way and at the time you chose. Keep your marksheets ready. Do not pay anyone
        until you have our written fee and the college&apos;s details.
      </p>
    </Sent>
  );
}
