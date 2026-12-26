"use client";

import { trackApplication } from "@/app/actions";
import { FormErrors, FormMessage, TextField } from "@/components/form";
import { StatusHistory } from "@/components/status-history";
import { useForm } from "@/components/use-form";
import { getProgram } from "@/data/programs";
import { formatDate } from "@/lib/format";

export function TrackForm({ number }: { number?: string }) {
  const { state, pending, formProps } = useForm(trackApplication);
  return (
    <FormErrors value={state.errors ?? {}}>
      <form {...formProps} className="grid max-w-3xl items-start gap-5 sm:grid-cols-2">
        <TextField
          name="number"
          label="Application number"
          placeholder="A2P-"
          defaultValue={number}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={20}
        />
        <TextField name="phone" label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} />
        <div className="space-y-4 sm:col-span-2">
          <button type="submit" className="btn" disabled={pending}>
            {pending ? "Checking…" : "Check status"}
          </button>
          <FormMessage>{state.message}</FormMessage>
        </div>
      </form>
      <div aria-live="polite">
        {state.result && (
          <section className="mt-10 max-w-3xl border-t border-rule pt-8">
            <h2 className="text-xl">{getProgram(state.result.program)?.name} application</h2>
            <p className="mt-1 mb-8 text-ink-soft">
              {state.result.number}, sent on {formatDate(state.result.createdAt)}
            </p>
            <StatusHistory {...state.result} />
          </section>
        )}
      </div>
    </FormErrors>
  );
}
