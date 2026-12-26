"use client";
import { useState, type FormEvent } from "react";

export type Errors = Record<string, string>;
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Validates on submit, focuses the first invalid field, clears errors as the user types. */
export function useForm(validate: (v: Record<string, string>) => Errors, onValid: (v: Record<string, string>, form: HTMLFormElement) => void) {
  const [errors, setErrors] = useState<Errors>({});
  return {
    errors,
    formProps: {
      noValidate: true,
      onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const values = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
        const next = validate(values);
        setErrors(next);
        const first = Object.keys(next)[0];
        if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
        else onValid(values, form);
      },
      onChange(e: FormEvent<HTMLFormElement>) {
        const name = (e.target as HTMLInputElement).name;
        setErrors((s) => {
          if (!s[name]) return s;
          const next = { ...s };
          delete next[name];
          return next;
        });
      },
    },
    a11y: (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined }),
  };
}
