"use client";

import { FormErrors, FormMessage, TextField } from "@/components/form";
import { useForm } from "@/components/use-form";
import { signIn } from "../actions";

export function LoginForm() {
  const { state, pending, formProps } = useForm(signIn);
  return (
    <FormErrors value={state.errors ?? {}}>
      <form {...formProps} className="space-y-5">
        <TextField name="email" label="Email" type="email" autoComplete="username" />
        <TextField name="password" label="Password" type="password" autoComplete="current-password" />
        <FormMessage>{state.message}</FormMessage>
        <button type="submit" className="btn w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </FormErrors>
  );
}
