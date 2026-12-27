"use client";

import { CheckField, FormErrors, FormMessage, TextArea, TextField } from "@/components/form";
import { useForm } from "@/components/use-form";
import { addStory } from "../../actions";

export function StoryForm() {
  const { state, pending, formProps } = useForm(addStory);
  return (
    <FormErrors value={state.errors ?? {}}>
      <form {...formProps} className="space-y-5">
        <TextField name="studentName" label="Name to show" hint="As the student agreed, such as first name only." maxLength={80} />
        <TextField name="fromPoint" label="Started from" placeholder="Class 12 not cleared" maxLength={80} />
        <TextField name="outcome" label="Confirmed result" placeholder="Class 12 passed through NIOS, or joined a company as a tester" maxLength={140} />
        <TextField name="year" label="Year" type="number" min={2015} max={2100} />
        <TextArea name="quote" label="Student's own words (optional)" maxLength={400} />
        <TextField name="consentRef" label="Where the signed consent is kept" hint="Not shown on the website." maxLength={200} />
        <CheckField name="consent">The student, or a parent if under 18, agreed in writing to this being public.</CheckField>
        <FormMessage>{state.message}</FormMessage>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Saving…" : "Save as hidden"}
        </button>
      </form>
    </FormErrors>
  );
}
