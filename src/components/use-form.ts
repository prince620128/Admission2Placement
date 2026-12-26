"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";

type State = { errors?: Record<string, string>; message?: string };

/**
 * Sends a form to a server action without clearing what the person typed,
 * and moves focus to the first field that needs a correction.
 */
export function useForm<S extends State>(action: (state: S, form: FormData) => Promise<S>, onErrors?: (state: S) => void) {
  const [state, dispatch, pending] = useActionState(action as (s: Awaited<S>, f: FormData) => Promise<S>, {} as Awaited<S>);
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state.errors) return;
    onErrors?.(state);
    const frame = requestAnimationFrame(() => {
      const field = ref.current?.querySelector<HTMLElement>("[aria-invalid=true]");
      field?.focus();
    });
    return () => cancelAnimationFrame(frame);
    // Runs once for each answer from the server.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  }

  return { state, pending, formProps: { ref, onSubmit, noValidate: true } };
}
