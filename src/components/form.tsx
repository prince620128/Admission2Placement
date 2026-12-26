"use client";

import { createContext, useContext, useId, type ReactNode } from "react";

const ErrorContext = createContext<Record<string, string>>({});
export const FormErrors = ErrorContext.Provider;

type Base = { name: string; label: string; hint?: string };

function useField(name: string, hint?: string) {
  const id = useId();
  const error = useContext(ErrorContext)[name];
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return { id, error, props: { id, name, "aria-invalid": error ? true : undefined, "aria-describedby": described } };
}

function Shell({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-ink-soft">
          {hint}
        </p>
      )}
      <div className="mt-1.5">{children}</div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-error">
      {error}
    </p>
  ) : null;
}

export function TextField({ name, label, hint, ...rest }: Base & Omit<React.ComponentProps<"input">, "name" | "id">) {
  const { id, error, props } = useField(name, hint);
  return (
    <Shell {...{ id, label, hint, error }}>
      <input {...rest} {...props} className="field" />
    </Shell>
  );
}

export function TextArea({ name, label, hint, ...rest }: Base & Omit<React.ComponentProps<"textarea">, "name" | "id">) {
  const { id, error, props } = useField(name, hint);
  return (
    <Shell {...{ id, label, hint, error }}>
      <textarea rows={3} {...rest} {...props} className="field" />
    </Shell>
  );
}

export function SelectField({ name, label, hint, children, ...rest }: Base & Omit<React.ComponentProps<"select">, "name" | "id">) {
  const { id, error, props } = useField(name, hint);
  return (
    <Shell {...{ id, label, hint, error }}>
      <select {...rest} {...props} className="field">
        {children}
      </select>
    </Shell>
  );
}

export function ChoiceField({
  name,
  label,
  options,
  value,
  onChange,
  defaultValue,
}: Base & {
  options: { value: string; label: string; hi?: string }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const { id, error } = useField(name);
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-1.5 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-12 flex-col justify-center rounded-md border-[1.5px] border-field px-4 py-1.5 leading-tight hover:bg-platform has-checked:border-stamp has-checked:bg-stamp has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-stamp"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              className="sr-only"
              {...(onChange
                ? { checked: value === o.value, onChange: () => onChange(o.value) }
                : { defaultChecked: defaultValue === o.value })}
            />
            {o.hi && (
              <span lang="hi" className="text-sm">
                {o.hi}
              </span>
            )}
            <span className="font-medium">{o.label}</span>
          </label>
        ))}
      </div>
      <ErrorText id={id} error={error} />
    </fieldset>
  );
}

export function CheckField({ name, children, ...rest }: { name: string; children: ReactNode } & Omit<React.ComponentProps<"input">, "name" | "id">) {
  const { id, error, props } = useField(name);
  return (
    <div>
      <label htmlFor={id} className="flex gap-3">
        <input type="checkbox" value="yes" {...rest} {...props} className="mt-1 size-5 shrink-0 accent-stamp" />
        <span className="max-w-prose">{children}</span>
      </label>
      <ErrorText id={id} error={error} />
    </div>
  );
}

/** Hidden from people. Automated spam tends to fill it. */
export function Trap() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>
        Leave this empty
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function FormMessage({ children }: { children?: ReactNode }) {
  return (
    <div role="alert">
      {children && <p className="rounded-md border-2 border-error px-4 py-3 font-semibold text-error">{children}</p>}
    </div>
  );
}
