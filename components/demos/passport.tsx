"use client";
import { Tabs } from "@/components/ui/tabs";
import { Badge, Card } from "@/components/ui/card";
import { DemoNotice } from "@/components/sections/section";

const Rows = ({ rows }: { rows: [string, string][] }) => (
  <dl>{rows.map(([k, v]) => (
    <div key={k} className="flex flex-wrap justify-between gap-2 border-b border-line py-3"><dt className="text-silver">{k}</dt><dd className="font-semibold">{v}</dd></div>
  ))}</dl>
);

export function Passport() {
  return (
    <div>
      <DemoNotice>Sample Civils Group is fictional. Nothing shown here has been verified.</DemoNotice>
      <Card className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-2xl font-bold">Sample Civils Group</h3><Badge>Demo profile</Badge>
        </div>
        <div className="mt-4">
          <Tabs label="Passport sections" items={[
            { id: "profile", label: "Profile", content: <Rows rows={[["Base", "Gauteng"], ["Works in", "Gauteng, North West, Limpopo"], ["Team size", "Example: 20 to 50"], ["Contact", "name@example.com"]]} /> },
            { id: "quals", label: "Qualifications", content: <Rows rows={[["Contractor grading", "Example grade, civil works"], ["Professional staff", "Civil engineer, safety officer"], ["Trade qualifications", "Plant operators, surveyor"]]} /> },
            { id: "services", label: "Services", content: <ul className="flex flex-wrap gap-2">{["Roads", "Stormwater", "Bulk earthworks", "Water reticulation", "Paving"].map((s) => <li key={s}><Badge>{s}</Badge></li>)}</ul> },
            { id: "certs", label: "Certifications", content: <Rows rows={[["Tax compliance status", "Sample: current"], ["Safety management", "Sample: renew in 60 days"], ["Quality management", "Sample: not uploaded"]]} /> },
            { id: "insurance", label: "Insurance", content: <Rows rows={[["Public liability", "Sample: current"], ["Contract works", "Sample: per project"], ["Plant and equipment", "Sample: current"]]} /> },
            { id: "projects", label: "Completed projects", content: <Rows rows={[["Example access road", "2.4 km surfaced road"], ["Example stormwater upgrade", "Industrial park"], ["Example platform earthworks", "Warehouse site"]]} /> },
          ]} />
        </div>
      </Card>
    </div>
  );
}
