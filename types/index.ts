export type Category =
  | "Construction projects"
  | "Mining contracts"
  | "Infrastructure"
  | "Government tenders"
  | "Private contracts"
  | "Suppliers"
  | "Subcontracting";

export type ValueBand = "Under R1m" | "R1m to R10m" | "R10m to R50m" | "Over R50m";

export interface Opportunity {
  id: string;
  title: string;
  category: Category;
  region: string;
  issuer: string;
  valueBand: ValueBand;
  closesInDays: number;
  summary: string;
  requirements: string[];
}

export interface Partner {
  name: string;
  type: "Supplier" | "Subcontractor" | "Contractor";
  region: string;
  services: string[];
}

export interface Plan {
  name: string;
  summary: string;
  /** Monthly price in ZAR. null means quoted individually. */
  monthly: number | null;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
}

export interface Faq { q: string; a: string }
