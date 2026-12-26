"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { DemoNotice } from "@/components/sections/section";
import { demoPartners } from "@/lib/content";

export function PartnerDirectory() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const list = demoPartners.filter((p) => (!type || p.type === type) && [p.name, p.region, ...p.services].join(" ").toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div>
      <DemoNotice>Every company below is fictional. LUCKYWAY has no listed partners yet.</DemoNotice>
      <div className="my-5 grid gap-4 sm:grid-cols-[2fr_1fr]">
        <Field id="pq" label="Service, company or region"><Input id="pq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Blasting, steel, Western Cape" /></Field>
        <Field id="pt" label="Business type"><Select id="pt" value={type} onChange={(e) => setType(e.target.value)}><option value="">All types</option><option>Supplier</option><option>Subcontractor</option><option>Contractor</option></Select></Field>
      </div>
      <p role="status" className="mb-3 text-sm text-silver">{list.length} demonstration {list.length === 1 ? "business" : "businesses"}</p>
      {list.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <li key={p.name}><Card className="h-full p-5">
              <Badge>Demo {p.type.toLowerCase()}</Badge>
              <h3 className="mt-3 font-bold">{p.name}</h3>
              <p className="text-sm text-silver">{p.region}</p>
              <ul className="mt-3 text-sm">{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
            </Card></li>
          ))}
        </ul>
      ) : (
        <Card className="py-12 text-center">
          <p className="text-lg font-bold">No demonstration businesses match</p>
          <Button className="mt-4" onClick={() => { setQ(""); setType(""); }}>Clear search</Button>
        </Card>
      )}
    </div>
  );
}
