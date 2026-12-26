"use client";
import { startTransition, useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { Result } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { useForm, type Errors } from "@/components/forms/use-form";

type A11y = ReturnType<typeof useForm>["a11y"];

/** A server action form that keeps what was typed and shows field and server errors. */
export function ActionForm({ action, submit, validate = () => ({}), children }: {
  action: (state: Result, data: FormData) => Promise<Result>;
  submit: string;
  validate?: (v: Record<string, string>) => Errors;
  children: (a11y: A11y, errors: Errors) => React.ReactNode;
}) {
  const [state, run, pending] = useActionState(action, {});
  const { errors, formProps, a11y } = useForm(validate, (_, form) => startTransition(() => run(new FormData(form))));
  return (
    <form {...formProps} method="post" className="space-y-4">
      {children(a11y, errors)}
      {state.error && <p role="alert" className="rounded border border-danger/50 bg-danger/10 p-4 text-sm text-danger">{state.error}</p>}
      {state.message && <p role="status" className="rounded border border-gold/50 bg-gold/5 p-4 text-sm text-gold-bright">{state.message}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={pending}>{pending ? "Please wait…" : submit}</Button>
    </form>
  );
}

export function Password({ a11y, errors, name = "password", label = "Password", autoComplete = "new-password", meter }: {
  a11y: A11y; errors: Errors; name?: string; label?: string; autoComplete?: string; meter?: boolean;
}) {
  const [show, setShow] = useState(false);
  const [value, setValue] = useState("");
  const score = [value.length >= 10, /[a-z]/.test(value) && /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9]/.test(value)].filter(Boolean).length;
  return (
    <Field id={name} label={label} error={errors[name]}>
      <div className="relative">
        <Input {...a11y(name)} type={show ? "text" : "password"} autoComplete={autoComplete} className="pr-12" onChange={(e) => setValue(e.target.value)} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-silver">
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {meter && value && <p aria-live="polite" className="mt-1.5 text-sm text-silver">Strength: {["Very weak", "Weak", "Fair", "Good", "Strong"][score]}</p>}
    </Field>
  );
}
