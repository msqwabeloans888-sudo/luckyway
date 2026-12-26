import type { Category, Opportunity, ValueBand } from "@/types";

export const categories: Category[] = ["Construction projects", "Mining contracts", "Infrastructure", "Government tenders", "Private contracts", "Suppliers", "Subcontracting"];
export const valueBands: ValueBand[] = ["Under R1m", "R1m to R10m", "R10m to R50m", "Over R50m"];

const o = (id: string, title: string, category: Category, region: string, issuer: string, valueBand: ValueBand, closesInDays: number, summary: string, requirements: string[]): Opportunity =>
  ({ id, title, category, region, issuer, valueBand, closesInDays, summary, requirements });

/** DEMONSTRATION DATA ONLY. None of these are real contracts or organisations. */
export const opportunities: Opportunity[] = [
  o("DEMO-001", "Office block shell and core", "Construction projects", "Gauteng", "Example Property Developer", "Over R50m", 28, "Concrete frame, facade and base services for a four-storey office building.", ["Building contractor grading", "Health and safety file", "Three reference projects"]),
  o("DEMO-002", "Warehouse extension and paving", "Construction projects", "Western Cape", "Sample Logistics Company", "R10m to R50m", 14, "Steel-framed extension with heavy-duty yard paving.", ["Structural steel capability", "Public liability insurance"]),
  o("DEMO-003", "Open-pit load and haul services", "Mining contracts", "Limpopo", "Illustrative Minerals", "Over R50m", 35, "Multi-year load, haul and dump services including fleet supervision.", ["Mine safety certification", "Fleet schedule", "Operator competency records"]),
  o("DEMO-004", "Tailings facility earthworks", "Mining contracts", "North West", "Demo Resources", "R10m to R50m", 21, "Bulk earthworks and drainage for a tailings facility raise.", ["Geotechnical experience", "Environmental management plan"]),
  o("DEMO-005", "Bulk water pipeline, phase two", "Infrastructure", "Eastern Cape", "Example Water Authority", "Over R50m", 42, "Supply and installation of a bulk pipeline with valve chambers.", ["Civil contractor grading", "Pipeline references", "Quality plan"]),
  o("DEMO-006", "Rural access road upgrade", "Infrastructure", "KwaZulu-Natal", "Sample Roads Agency", "R10m to R50m", 18, "Gravel to surfaced upgrade with stormwater works.", ["Civil contractor grading", "Local participation plan"]),
  o("DEMO-007", "Clinic refurbishment", "Government tenders", "Free State", "Demo Department of Works", "R1m to R10m", 12, "Roof, plumbing and electrical refurbishment of an occupied clinic.", ["Tax compliance status", "Supplier registration", "Building grading"]),
  o("DEMO-008", "Municipal street lighting maintenance", "Government tenders", "Mpumalanga", "Example Local Municipality", "R1m to R10m", 9, "Term contract for inspection and repair of street lighting.", ["Registered electrician", "Tax compliance status"]),
  o("DEMO-009", "Retail centre fit-out", "Private contracts", "Gauteng", "Placeholder Retail Group", "R1m to R10m", 16, "Interior fit-out of common areas and two anchor units.", ["Fit-out portfolio", "Contract works insurance"]),
  o("DEMO-010", "Plant workshop construction", "Private contracts", "Northern Cape", "Illustrative Mining Services", "R10m to R50m", 31, "Heavy vehicle workshop with crane rails and wash bay.", ["Structural design partner", "Health and safety file"]),
  o("DEMO-011", "Cement and aggregate supply panel", "Suppliers", "Western Cape", "Sample Civils Group", "R1m to R10m", 24, "Twelve-month supply panel with scheduled deliveries.", ["Product test certificates", "Delivery capacity statement"]),
  o("DEMO-012", "PPE and site consumables", "Suppliers", "Limpopo", "Demo Resources", "Under R1m", 7, "Recurring supply of protective equipment and consumables.", ["Product compliance certificates"]),
  o("DEMO-013", "Drill and blast subcontract", "Subcontracting", "Mpumalanga", "Example Quarry Operator", "R1m to R10m", 11, "Production drilling and blasting for an aggregate quarry.", ["Blasting certificate", "Explosives handling compliance"]),
  o("DEMO-014", "Electrical reticulation package", "Subcontracting", "Gauteng", "Example Build Ltd", "Under R1m", 19, "Low-voltage reticulation for a new residential block.", ["Registered electrician", "Public liability insurance"]),
];
