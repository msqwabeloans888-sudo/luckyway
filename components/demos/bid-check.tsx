"use client";
import { useState } from "react";
import { AlertTriangle, CheckCircle2, CircleDashed } from "lucide-react";
import { Card } from "@/components/ui/card";
import { DemoNotice } from "@/components/sections/section";

const docs = [
  { name: "Tax compliance status", required: true, risk: "Bid may be rejected at the first screening." },
  { name: "Company registration documents", required: true, risk: "Bidder identity cannot be verified." },
  { name: "Contractor grading certificate", required: true, risk: "Eligibility criterion is not met." },
  { name: "Health and safety plan", required: true, risk: "Technical evaluation is likely to suffer." },
  { name: "Signed declaration forms", required: true, risk: "Submission is incomplete." },
  { name: "Three client reference letters", required: false, risk: "Weaker experience score." },
];

export function BidCheck() {
  const [have, setHave] = useState<string[]>(["Company registration documents", "Tax compliance status"]);
  const missing = docs.filter((d) => !have.includes(d.name));
  const blockers = missing.filter((d) => d.required).length;
  return (
    <div>
      <DemoNotice>A fictional clinic refurbishment tender. This is a simple checklist in your browser. No AI runs and no files are read.</DemoNotice>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <fieldset>
            <legend className="text-lg font-bold">Tick the documents you hold</legend>
            <div className="mt-4 space-y-1">
              {docs.map((d) => (
                <label key={d.name} className="flex cursor-pointer items-center gap-3 rounded py-2 hover:text-gold-bright">
                  <input type="checkbox" className="size-5 accent-gold" checked={have.includes(d.name)}
                    onChange={(e) => setHave((h) => e.target.checked ? [...h, d.name] : h.filter((x) => x !== d.name))} />
                  <span>{d.name} <span className="text-sm text-silver">({d.required ? "required" : "recommended"})</span></span>
                </label>
              ))}
            </div>
          </fieldset>
        </Card>
        <Card className="bg-navy">
          <div aria-live="polite">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              {blockers ? <CircleDashed aria-hidden className="text-gold" /> : <CheckCircle2 aria-hidden className="text-gold" />}
              {blockers ? `Not ready: ${blockers} required ${blockers === 1 ? "item" : "items"} missing` : "All required items ticked"}
            </h3>
            <div role="progressbar" aria-label="Documents ticked" aria-valuemin={0} aria-valuemax={docs.length} aria-valuenow={have.length} className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full bg-gold transition-[width]" style={{ width: `${(have.length / docs.length) * 100}%` }} />
            </div>
            <p className="text-sm text-silver">{have.length} of {docs.length} documents ticked</p>
            <ul className="mt-4 space-y-3">
              {missing.map((d) => (
                <li key={d.name} className="flex gap-3 text-sm">
                  <AlertTriangle aria-hidden className={`size-4 shrink-0 ${d.required ? "text-danger" : "text-silver"}`} />
                  <span><strong>{d.name}.</strong> <span className="text-silver">{d.risk}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
