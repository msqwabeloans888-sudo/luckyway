"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { isEmail, useForm } from "@/components/forms/use-form";

export function AuthForm({ mode }: { mode: "sign-in" | "register" }) {
  const register = mode === "register";
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);
  const { errors, formProps, a11y } = useForm(
    (v) => ({
      ...(register && v.name.length < 2 && { name: "Enter your full name." }),
      ...(register && !v.company && { company: "Enter your company name." }),
      ...(register && !v.role && { role: "Choose the option that fits your business." }),
      ...(!isEmail(v.email) && { email: "Enter an email address such as name@company.co.za." }),
      ...(register ? v.password.length < 10 && { password: "Use at least 10 characters." } : !v.password && { password: "Enter your password." }),
      ...(register && v.confirm !== v.password && { confirm: "The passwords do not match." }),
    }),
    (_, form) => { form.reset(); setDone(true); },
  );

  return (
    <div>
      <p className="mb-6 flex gap-3 rounded border border-gold/50 bg-gold/5 p-4 text-sm text-gold-bright">
        <Info aria-hidden className="size-5 shrink-0" />
        Authentication will be connected in a later phase. You cannot {register ? "create an account" : "sign in"} yet, and nothing you type is sent or stored. Please don&apos;t use a real password.
      </p>
      <form {...formProps} className="space-y-4">
        {register && <>
          <Field id="name" label="Full name" error={errors.name}><Input {...a11y("name")} autoComplete="name" /></Field>
          <Field id="company" label="Company" error={errors.company}><Input {...a11y("company")} autoComplete="organization" /></Field>
          <Field id="role" label="Business type" error={errors.role}>
            <Select {...a11y("role")} defaultValue=""><option value="" disabled>Choose one</option><option>Contractor</option><option>Construction company</option><option>Mining company</option><option>Supplier</option><option>Subcontractor</option><option>Procurement team</option></Select>
          </Field>
        </>}
        <Field id="email" label="Work email" error={errors.email}><Input {...a11y("email")} type="email" autoComplete="email" /></Field>
        <Field id="password" label="Password" error={errors.password}>
          <div className="relative">
            <Input {...a11y("password")} type={show ? "text" : "password"} autoComplete="off" className="pr-12" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-silver">
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </Field>
        {register && <Field id="confirm" label="Confirm password" error={errors.confirm}><Input {...a11y("confirm")} type={show ? "text" : "password"} autoComplete="off" /></Field>}
        <Button type="submit" size="lg" className="w-full">{register ? "Check registration details" : "Check sign-in details"}</Button>
      </form>
      {done && <p role="status" className="mt-4 rounded border border-line bg-graphite p-4 text-sm">Your details are formatted correctly. No account was {register ? "created" : "accessed"}, because authentication is not connected yet.</p>}
      <p className="mt-6 text-sm text-silver">
        {register ? "Already have an account? " : "New to LUCKYWAY? "}
        <Link className="font-semibold text-gold-bright underline underline-offset-4" href={register ? "/sign-in" : "/register"}>{register ? "Sign In" : "Get Started"}</Link>
      </p>
    </div>
  );
}
