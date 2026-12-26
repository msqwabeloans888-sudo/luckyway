"use client";
import { BriefcaseBusiness, FileCheck2, FileText, Files, LayoutDashboard, Search, Send, Users } from "lucide-react";
import { Tabs } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/card";
import { opportunities } from "@/lib/opportunities";

const stages = ["Discovered", "Analysed", "Prepared", "Submitted", "Outcome"];
const metrics = [
  [BriefcaseBusiness, "New matches", "12"], [FileCheck2, "Readiness", "4 of 6"],
  [Send, "Active bids", "3"], [FileText, "Drafts", "2"],
] as const;
const side = [[LayoutDashboard, "Dashboard"], [Search, "Opportunities"], [Send, "My bids"], [Files, "Documents"], [Users, "Partners"]] as const;

export function ConsolePreview() {
  return (
    <div className="panel flex overflow-hidden rounded-xl">
      <ul aria-hidden className="hidden w-40 shrink-0 space-y-1 border-r border-line bg-ink/60 p-3 text-sm sm:block">
        {side.map(([Icon, t], i) => (
          <li key={t} className={`flex items-center gap-2 rounded-lg px-2 py-2 ${i === 0 ? "bg-gradient-to-r from-gold to-gold/30 font-semibold text-ink" : "text-silver"}`}><Icon className="size-4" />{t}</li>
        ))}
      </ul>
      <div className="min-w-0 flex-1 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-bold">Welcome, Contractor</p><Badge>Illustrative preview</Badge>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
          {metrics.map(([Icon, k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-ink/60 p-3">
              <Icon aria-hidden className="size-6 text-gold-bright" />
              <dt className="mt-2 text-xs text-silver">{k}</dt><dd className="text-2xl font-extrabold">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3">
          <Tabs label="Workspace views" items={[
            { id: "pipeline", label: "Pipeline", content: (
              <ol className="relative grid grid-cols-5 pb-2 text-center text-[0.7rem] sm:text-xs">
                <li aria-hidden className="absolute left-[10%] right-[10%] top-2 h-0.5 bg-gold" />
                {stages.map((s) => (
                  <li key={s} className="relative"><span className="mx-auto block size-4 rounded-full border-2 border-gold-bright bg-navy shadow-[0_0_12px_rgb(255_201_77/0.8)]" /><span className="mt-2 block">{s}</span></li>
                ))}
              </ol>) },
            { id: "radar", label: "Radar", content: (
              <ul>{opportunities.slice(4, 7).map((o) => (
                <li key={o.id} className="flex flex-wrap justify-between gap-2 border-b border-line py-2 text-sm"><span className="font-semibold">{o.title}</span><span className="text-silver">{o.region}</span></li>
              ))}</ul>) },
          ]} />
        </div>
      </div>
    </div>
  );
}
