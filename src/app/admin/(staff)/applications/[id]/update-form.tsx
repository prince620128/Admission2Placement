"use client";

import { FormErrors, FormMessage, SelectField, TextArea } from "@/components/form";
import { useForm } from "@/components/use-form";
import { statusInfo, statuses, type Status } from "@/lib/status";
import { updateApplication } from "../../../actions";

export function UpdateForm({ id, status }: { id: string; status: Status }) {
  const { state, pending, formProps } = useForm(updateApplication);
  return (
    <FormErrors value={state.errors ?? {}}>
      <form {...formProps} className="space-y-5">
        <input type="hidden" name="id" value={id} />
        <SelectField name="status" label="Status" defaultValue={status}>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {statusInfo[s].label}
            </option>
          ))}
        </SelectField>
        <TextArea
          name="publicNote"
          label="Note for the student"
          hint="Shown on the status page. Leave out personal details."
          maxLength={500}
        />
        <TextArea name="privateNote" label="Staff note" hint="Only staff can see this." maxLength={1000} />
        <FormMessage>{state.message}</FormMessage>
        <button type="submit" className="btn" disabled={pending}>
          {pending ? "Saving…" : "Save update"}
        </button>
      </form>
    </FormErrors>
  );
}
