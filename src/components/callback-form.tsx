"use client";

import Link from "next/link";
import { requestCallback } from "@/app/actions";
import { CheckField, ChoiceField, FormErrors, FormMessage, TextArea, TextField, Trap } from "@/components/form";
import { Sent } from "@/components/sent";
import { useForm } from "@/components/use-form";

export function CallbackForm() {
  const { state, pending, formProps } = useForm(requestCallback);
  if (state.result) {
    return (
      <Sent className="max-w-xl">
        <h2 className="text-xl">Request sent</h2>
        <p className="mt-2">We will contact you in the way and at the time you chose.</p>
      </Sent>
    );
  }
  return (
    <FormErrors value={state.errors ?? {}}>
      <form {...formProps} className="max-w-xl space-y-6">
        <TextField name="fullName" label="Your name" autoComplete="name" maxLength={80} />
        <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} />
        <TextArea name="question" label="Your question (optional)" maxLength={400} />
        <ChoiceField
          name="contactMode"
          label="Contact me by"
          defaultValue="call"
          options={[
            { value: "call", label: "Phone call" },
            { value: "whatsapp", label: "WhatsApp" },
          ]}
        />
        <ChoiceField
          name="contactTime"
          label="Best time"
          defaultValue="morning"
          options={[
            { value: "morning", label: "Morning, 9 to 12" },
            { value: "afternoon", label: "Afternoon, 12 to 4" },
            { value: "evening", label: "Evening, 4 to 8" },
          ]}
        />
        <CheckField name="consent">
          Contact me about this question. See the{" "}
          <Link href="/privacy" className="link">
            privacy page
          </Link>
          .
        </CheckField>
        <Trap />
        <FormMessage>{state.message}</FormMessage>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Sending…" : "Request a call"}
        </button>
      </form>
    </FormErrors>
  );
}
