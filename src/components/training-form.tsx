"use client";

import Link from "next/link";
import { useState } from "react";
import { requestCallback } from "@/app/actions";
import { trainings } from "@/data/trainings";
import { CheckField, FormErrors, FormMessage, SelectField, TextField, Trap } from "./form";
import { Sent } from "./sent";
import { useForm } from "./use-form";

const now = ["Fresh graduate", "Career gap of a year or more", "Working in IT", "Working outside IT", "Something else"];

/** A call request that also carries where the person is today and the training they want. */
export function TrainingForm({ training = "Not sure yet" }: { training?: string }) {
  const { state, pending, formProps } = useForm(requestCallback);
  const [today, setToday] = useState("");
  const [wanted, setWanted] = useState(training);
  return (
    <section id="enquire" className="rounded-xl bg-white p-6 text-ink md:p-8">
      {state.result ? (
        <Sent>
          <h2 className="text-xl">Request sent</h2>
          <p className="mt-2 text-sm text-ink-soft">We will call you about training at the time you chose.</p>
        </Sent>
      ) : (
        <FormErrors value={state.errors ?? {}}>
          <h2 className="mb-5 text-xl">Request a call back</h2>
          <form {...formProps} className="grid gap-5 *:min-w-0 sm:grid-cols-2">
            <input type="hidden" name="question" value={`About: training and placement. Training: ${wanted}. Today: ${today || "not said"}.`} />
            <input type="hidden" name="contactMode" value="call" />
            <TextField name="fullName" label="Your name" autoComplete="name" maxLength={80} />
            <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} />
            <SelectField name="today" label="Where are you today?" value={today} onChange={(e) => setToday(e.target.value)}>
              <option value="">Choose one</option>
              {now.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </SelectField>
            <SelectField name="training" label="Training" value={wanted} onChange={(e) => setWanted(e.target.value)}>
              <option>Not sure yet</option>
              {trainings.map((t) => (
                <option key={t.slug}>{t.name}</option>
              ))}
            </SelectField>
            <div className="sm:col-span-2">
              <SelectField name="contactTime" label="Best time to call" defaultValue="morning">
                <option value="morning">Morning, 9 to 12</option>
                <option value="afternoon">Afternoon, 12 to 4</option>
                <option value="evening">Evening, 4 to 8</option>
              </SelectField>
            </div>
            <div className="text-sm sm:col-span-2">
              <CheckField name="consent">
                Call me about this. See the{" "}
                <Link href="/privacy" className="link">
                  privacy page
                </Link>
                .
              </CheckField>
            </div>
            <Trap />
            <div className="space-y-4 sm:col-span-2">
              <FormMessage>{state.message}</FormMessage>
              <button type="submit" className="btn min-h-12 w-full" disabled={pending}>
                {pending ? "Sending…" : "Request a call back"}
              </button>
            </div>
          </form>
        </FormErrors>
      )}
    </section>
  );
}
