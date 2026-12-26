"use client";
import { startTransition, useActionState, useState, type FormEvent } from "react";
import Link from "next/link";
import { createWorkspace } from "@/app/actions/workspace";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { businessTypes, countries, regions, services, specialisations } from "@/lib/options";

const steps = ["Personal information", "Company information", "Business category", "Services and specialisations", "Country and regions", "Review"];

function Checks({ name, legend, items }: { name: string; legend: string; items: string[] }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {items.map((i) => <label key={i} className="flex gap-2 rounded-lg border border-white/20 p-3 text-sm has-checked:border-gold"><input type="checkbox" name={name} value={i} className="accent-gold" />{i}</label>)}
      </div>
    </fieldset>
  );
}

export function OnboardingForm({ fullName, phone }: { fullName: string; phone: string }) {
  const [step, setStep] = useState(0);
  const [review, setReview] = useState<[string, string][]>([]);
  const [state, run, pending] = useActionState(createWorkspace, {});

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (step === 5) return startTransition(() => run(data));
    const invalid = [...e.currentTarget.querySelectorAll<HTMLInputElement>(`[data-step="${step}"] :is(input, select)`)].find((el) => !el.checkValidity());
    if (invalid) return void invalid.reportValidity();
    if (step === 4) {
      const all = (k: string) => data.getAll(k).join(", ") || "None selected";
      setReview([["Name", all("full_name")], ["Company", all("company")], ["Category", businessTypes[String(data.get("business_type"))]],
        ["Services", all("services")], ["Specialisations", all("specialisations")], ["Country", all("country")], ["Regions", all("regions")]]);
    }
    setStep(step + 1);
  }

  const panel = (i: number) => ({ "data-step": i, hidden: step !== i, className: "space-y-4" });

  return (
    <form onSubmit={submit} method="post" noValidate>
      <p className="text-sm text-silver">Step {step + 1} of {steps.length}</p>
      <h2 className="mb-5 mt-1 text-xl font-bold">{steps[step]}</h2>
      <div {...panel(0)}>
        <Field id="full_name" label="Full name"><Input id="full_name" name="full_name" defaultValue={fullName} required minLength={2} autoComplete="name" /></Field>
        <Field id="phone" label="Phone number (optional)"><Input id="phone" name="phone" type="tel" defaultValue={phone} maxLength={40} /></Field>
      </div>
      <div {...panel(1)}>
        <Field id="company" label="Company name"><Input id="company" name="company" required minLength={2} maxLength={160} autoComplete="organization" /></Field>
        <Field id="registration_number" label="Registration number (optional)"><Input id="registration_number" name="registration_number" maxLength={60} /></Field>
        <Field id="city" label="City (optional)"><Input id="city" name="city" maxLength={80} /></Field>
      </div>
      <div {...panel(2)}>
        <Field id="business_type" label="Business category">
          <Select id="business_type" name="business_type" required defaultValue=""><option value="" disabled>Choose one</option>{Object.entries(businessTypes).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</Select>
        </Field>
      </div>
      <div {...panel(3)}>
        <Checks name="services" legend="Services" items={services} />
        <Checks name="specialisations" legend="Specialisations" items={specialisations} />
      </div>
      <div {...panel(4)}>
        <Field id="country" label="Country"><Select id="country" name="country" required defaultValue="South Africa">{countries.map((c) => <option key={c}>{c}</option>)}</Select></Field>
        <Checks name="regions" legend="Operating regions" items={regions} />
      </div>
      <div {...panel(5)}>
        <dl className="divide-y divide-line">{review.map(([k, v]) => <div key={k} className="grid grid-cols-[8rem_1fr] gap-3 py-2 text-sm"><dt className="text-silver">{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
      {state.error && <p role="alert" className="mt-4 text-sm text-danger">{state.error}</p>}
      <div className="mt-6 flex gap-3">
        {step > 0 && <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>Back</Button>}
        <Button type="submit" className="flex-1" disabled={pending}>{step < 5 ? "Continue" : pending ? "Creating…" : "Create workspace"}</Button>
      </div>
      <p className="mt-5 text-center text-sm"><Link href="/dashboard" className="text-silver underline underline-offset-4">Complete this later</Link></p>
    </form>
  );
}
