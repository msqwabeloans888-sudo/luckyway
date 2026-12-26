"use client";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { DemoNotice } from "@/components/sections/section";

const sections = [
  ["Cover letter", "Sample Civils Group is pleased to submit this proposal for the rural access road upgrade. We have set out our method, team and programme in the sections that follow.", "Name the signatory and confirm the tender reference."],
  ["Company profile", "We are a civil works contractor based in Gauteng, with services covering roads, stormwater and bulk earthworks.", "Attach registration and grading certificates."],
  ["Method statement", "Work will proceed in four stages: site establishment, earthworks and drainage, layer works, then surfacing and handover.", "Add traffic accommodation and quality control points."],
  ["Programme", "The proposed programme runs for an illustrative 24 weeks, with drainage completed before layer works begin.", "Check durations against the tender's completion date."],
  ["Health and safety", "A site-specific safety plan will be submitted before work starts, with daily briefings and named responsibilities.", "Name the appointed safety officer."],
];

export function ProposalDemo() {
  const [i, setI] = useState(0);
  const [title, text, todo] = sections[i];
  return (
    <div>
      <DemoNotice>Pre-written sample text for a fictional bid. No AI generation is connected.</DemoNotice>
      <div className="mt-4 grid gap-4 md:grid-cols-[15rem_1fr]">
        <ul className="flex gap-2 overflow-x-auto md:flex-col">
          {sections.map(([t], n) => (
            <li key={t} className="shrink-0">
              <button type="button" aria-pressed={n === i} onClick={() => setI(n)}
                className="w-full rounded-[4px] border border-line px-4 py-3 text-left text-sm font-semibold text-silver aria-pressed:border-gold aria-pressed:bg-navy aria-pressed:text-white">{t}</button>
            </li>
          ))}
        </ul>
        <Card aria-live="polite">
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{text}</p>
          <p className="mt-8 border-t border-line pt-4 text-sm text-gold-bright">Before submitting: {todo}</p>
        </Card>
      </div>
    </div>
  );
}
