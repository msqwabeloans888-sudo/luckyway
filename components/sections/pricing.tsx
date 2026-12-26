"use client";
import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ANNUAL_MONTHS_CHARGED, plans } from "@/lib/content";
import { cn } from "@/lib/utils";

const rand = (n: number) => "R" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <div>
      <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-gold/30 bg-ink p-1">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" aria-pressed={annual === v} onClick={() => setAnnual(v)}
            className="rounded-full px-5 py-2 text-sm font-semibold text-silver aria-pressed:bg-gold aria-pressed:text-ink">
            {v ? "Annual" : "Monthly"}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-silver">Introductory demonstration pricing in ZAR, subject to confirmation. Annual billing charges {ANNUAL_MONTHS_CHARGED} months for 12. No payments are taken on this site.</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-live="polite">
        {plans.map((p) => (
          <li key={p.name} className={cn("panel flex flex-col rounded-2xl p-6", p.highlighted && "!border-gold !bg-[radial-gradient(90%_55%_at_80%_0%,rgb(217_166_46/0.42),transparent),linear-gradient(#0d1c36,#05080d)] shadow-[0_0_60px_-18px_rgb(255_201_77/0.65)]")}>
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="mt-2 min-h-12 text-sm text-silver">{p.summary}</p>
            <p className="mt-5 text-4xl font-extrabold tabular-nums [font-stretch:110%]">
              {p.monthly === null ? "Custom" : rand(annual ? p.monthly * ANNUAL_MONTHS_CHARGED : p.monthly)}
            </p>
            <p className="text-sm text-silver">{p.monthly === null ? "Quoted for your organisation" : p.monthly === 0 ? "No charge" : annual ? "per year" : "per month"}</p>
            <ul className="my-6 flex-1 space-y-3 border-t border-line pt-6 text-sm">
              {p.features.map((f) => <li key={f} className="flex gap-2"><Check aria-hidden className="size-4 shrink-0 text-gold" />{f}</li>)}
            </ul>
            <Button asChild variant={p.highlighted ? "default" : "outline"}><Link href={p.href}>{p.cta}</Link></Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
