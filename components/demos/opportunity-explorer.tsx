"use client";
import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CalendarDays, Check, CircleDot, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { categories, opportunities, valueBands } from "@/lib/opportunities";

const regions = [...new Set(opportunities.map((o) => o.region))].sort();
const empty = { q: "", category: "", region: "", value: "", sort: "closing" };

export function OpportunityExplorer() {
  const params = useSearchParams();
  // Remount when the URL changes so a new search replaces the filters.
  return <Explorer key={params.toString()} q={params.get("q") ?? ""} category={params.get("category") ?? ""} />;
}

function Explorer({ q, category }: { q: string; category: string }) {
  const [f, setF] = useState({ ...empty, q, category: (categories as string[]).includes(category) ? category : "" });
  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = opportunities
    .filter((o) =>
      (!f.category || o.category === f.category) &&
      (!f.region || o.region === f.region) &&
      (!f.value || o.valueBand === f.value) &&
      words.every((w) => [o.title, o.summary, o.region, o.issuer, o.category, ...o.requirements].join(" ").toLowerCase().includes(w)))
    .sort((a, b) => f.sort === "closing" ? a.closesInDays - b.closesInDays
      : f.sort === "value" ? valueBands.indexOf(b.valueBand) - valueBands.indexOf(a.valueBand)
      : a.title.localeCompare(b.title));

  const options = (list: readonly string[]) => list.map((v) => <option key={v}>{v}</option>);

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:items-start">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="glass grid gap-4 rounded-lg p-5 sm:grid-cols-2 lg:sticky lg:top-24 lg:grid-cols-1">
        <Field id="q" label="Keyword"><Input id="q" type="search" value={f.q} onChange={set("q")} placeholder="Road, blasting, clinic" /></Field>
        <Field id="category" label="Category"><Select id="category" value={f.category} onChange={set("category")}><option value="">All categories</option>{options(categories)}</Select></Field>
        <Field id="region" label="Region"><Select id="region" value={f.region} onChange={set("region")}><option value="">All regions</option>{options(regions)}</Select></Field>
        <Field id="value" label="Value band"><Select id="value" value={f.value} onChange={set("value")}><option value="">Any value</option>{options(valueBands)}</Select></Field>
        <Field id="sort" label="Sort by"><Select id="sort" value={f.sort} onChange={set("sort")}><option value="closing">Closing soonest</option><option value="value">Highest value</option><option value="title">Title A to Z</option></Select></Field>
        <Button type="button" variant="outline" className="self-end" onClick={() => setF(empty)}>Clear filters</Button>
      </form>

      <div>
        <p role="status" className="mb-4 text-silver">{results.length} demonstration {results.length === 1 ? "record" : "records"}</p>
        {results.length === 0 ? (
          <div className="rounded-lg border border-dashed border-line px-6 py-16 text-center">
            <SearchX aria-hidden className="mx-auto size-10 text-gold" />
            <h2 className="mt-4 text-xl font-bold">No demonstration records match</h2>
            <p className="mt-2 text-silver">Try a broader keyword or remove a filter.</p>
            <Button className="mt-6" onClick={() => setF(empty)}>Clear filters</Button>
          </div>
        ) : (
          <ul className="grid gap-4 xl:grid-cols-2">
            {results.map((o) => {
              const strong = o.requirements.length <= 2;
              const thumb = o.category === "Mining contracts" ? "excavator" : o.category === "Suppliers" || o.category === "Subcontracting" ? "haul-truck" : o.category === "Infrastructure" ? "globe" : "hero-machines";
              return (
                <li key={o.id} className="panel flex flex-col rounded-2xl p-5 hover:!border-gold">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-gold-bright">
                      {strong ? <Check aria-hidden className="size-4" /> : <CircleDot aria-hidden className="size-4" />}
                      {strong ? "Strong fit" : "Possible fit"} (sample)
                    </span>
                    <Badge>Demo record {o.id}</Badge>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <Image src={`/images/${thumb}.jpg`} alt="" width={72} height={72} className="size-18 shrink-0 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm text-silver">{o.category}</p>
                      <h2 className="text-lg font-bold leading-snug">{o.title}</h2>
                      <p className="text-sm text-silver">{o.issuer} (fictional)</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-silver">{o.summary}</p>
                  <p className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                    <span className="rounded-lg border border-gold/50 bg-gold/10 px-3 py-1.5 text-gold-bright">{o.valueBand}</span>
                    <span className="rounded-lg border border-line px-3 py-1.5">{o.region}</span>
                  </p>
                  <div className="mt-auto pt-4">
                    <p className="flex items-center gap-2 border-t border-line pt-3 text-sm"><CalendarDays aria-hidden className="size-4 text-gold" />Closes in {o.closesInDays} days (illustrative)</p>
                    <details className="mt-3 text-sm">
                      <summary className="cursor-pointer font-semibold text-gold-bright">View requirements</summary>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-silver">{o.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
                    </details>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
