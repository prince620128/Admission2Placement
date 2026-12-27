"use client";

import Link from "next/link";
import { requestCallback } from "@/app/actions";
import { CheckField, FormErrors, FormMessage, SelectField, TextField, Trap } from "@/components/form";
import { Sent } from "@/components/sent";
import { useForm } from "@/components/use-form";

/** The short form beside a course or university. It saves a call request with the topic attached. */
export function LeadForm({ topic, title = "Talk to a counsellor" }: { topic: string; title?: string }) {
  const { state, pending, formProps } = useForm(requestCallback);
  return (
    <section id="enquire" className="card p-6">
      {state.result ? (
        <Sent>
          <h2 className="text-xl">Request sent</h2>
          <p className="mt-2 text-sm text-ink-soft">We will call you about {topic} at the time you chose.</p>
        </Sent>
      ) : (
        <FormErrors value={state.errors ?? {}}>
          <h2 className="text-xl">{title}</h2>
          <p className="mt-1 mb-4 text-sm text-ink-soft">Free call. We do not sell your number.</p>
          <form {...formProps} className="space-y-4">
            <input type="hidden" name="question" value={`About: ${topic}`} />
            <input type="hidden" name="contactMode" value="call" />
            <TextField name="fullName" label="Your name" autoComplete="name" maxLength={80} />
            <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} />
            <SelectField name="contactTime" label="Best time to call" defaultValue="morning">
              <option value="morning">Morning, 9 to 12</option>
              <option value="afternoon">Afternoon, 12 to 4</option>
              <option value="evening">Evening, 4 to 8</option>
            </SelectField>
            <div className="text-xs">
              <CheckField name="consent">
                Call me about this course. See the{" "}
                <Link href="/privacy" className="link">
                  privacy page
                </Link>
                .
              </CheckField>
            </div>
            <Trap />
            <FormMessage>{state.message}</FormMessage>
            <button type="submit" className="btn w-full" disabled={pending}>
              {pending ? "Sending…" : "Request a call"}
            </button>
          </form>
        </FormErrors>
      )}
    </section>
  );
}
