import { FileSearch, IdCard, KanbanSquare, Network, PenLine, Radar } from "lucide-react";
import type { Faq, Partner, Plan } from "@/types";

export const features = [
  { title: "Opportunity Radar", short: "Discover tenders and projects", icon: Radar, href: "/opportunities", text: "Search and filter tenders, contracts and subcontracting work by category, region and value." },
  { title: "AI Bid Intelligence", short: "Analyse requirements with confidence", icon: FileSearch, href: "/ai-bid-intelligence", text: "Break a tender pack into eligibility criteria, required documents, risks and a checklist." },
  { title: "Contractor Passport", short: "Showcase your business and compliance", icon: IdCard, href: "/contractor-passport", text: "Keep your company profile, certificates, insurance and project record in one place." },
  { title: "Proposal Studio", short: "Prepare professional proposals", icon: PenLine, href: "/proposal-studio", text: "Draft structured bid documents with AI assistance, then edit and approve every line." },
  { title: "Partner Network", short: "Find suppliers and subcontractors", icon: Network, href: "/partner-network", text: "Find suppliers, subcontractors and contractors who cover the gaps in your bid." },
  { title: "Project Pipeline", short: "Track opportunities to contract", icon: KanbanSquare, href: "/solutions#pipeline", text: "Track each opportunity from first sighting to submission and outcome." },
];

export const industries = [
  "Building construction", "Civil engineering", "Surface and underground mining", "Roads and transport",
  "Water and sanitation", "Energy and power", "Plant hire and equipment", "Materials supply",
  "Engineering services", "Facilities and maintenance",
];

export const faqs: Faq[] = [
  { q: "Is the platform available now?", a: "Not yet. This website introduces LUCKYWAY. Accounts, live opportunity data, AI features and payments arrive in later phases. Screens and records shown here are demonstrations." },
  { q: "Are the listed opportunities real?", a: "No. Every record on this site is a demonstration created to show how search and filtering will work. Do not bid on or rely on any of them." },
  { q: "Who is LUCKYWAY for?", a: "Contractors, construction companies, mining businesses, suppliers, subcontractors and the procurement teams that buy from them." },
  { q: "Will AI decide whether I am eligible?", a: "No. The analysis is designed to help you spot requirements and gaps. You remain responsible for checking the official tender documents." },
  { q: "Does LUCKYWAY guarantee that I will win work?", a: "No. It is designed to help you find suitable work and prepare better. The buyer makes the award." },
  { q: "What will it cost?", a: "The pricing page shows introductory demonstration pricing, which is subject to confirmation before launch." },
];

export const plans: Plan[] = [
  { name: "Free", summary: "For getting set up and looking around.", monthly: 0, features: ["Basic opportunity search", "One company profile", "Saved searches: 3"], cta: "Start free", href: "/register?plan=free" },
  { name: "Professional", summary: "For owner-led contractors and suppliers.", monthly: 499, features: ["Everything in Free", "Opportunity alerts", "Contractor Passport", "Bid document analysis", "1 user"], cta: "Choose Professional", href: "/register?plan=professional", highlighted: true },
  { name: "Business", summary: "For teams bidding every month.", monthly: 1499, features: ["Everything in Professional", "Proposal Studio", "Project Pipeline", "Partner Network introductions", "Up to 10 users"], cta: "Choose Business", href: "/register?plan=business" },
  { name: "Enterprise", summary: "For large operators and procurement teams.", monthly: null, features: ["Everything in Business", "Custom user limits", "Supplier management workflows", "Onboarding support"], cta: "Talk to us", href: "/support#contact" },
];
/** Annual billing charges this many months. Change to adjust the discount. */
export const ANNUAL_MONTHS_CHARGED = 10;

export const demoPartners: Partner[] = [
  { name: "Demo Aggregates Co.", type: "Supplier", region: "Gauteng", services: ["Aggregates", "Ready-mix concrete"] },
  { name: "Sample Steelworks", type: "Supplier", region: "KwaZulu-Natal", services: ["Structural steel", "Fabrication"] },
  { name: "Example Drill & Blast", type: "Subcontractor", region: "Limpopo", services: ["Drilling", "Blasting"] },
  { name: "Placeholder Electrical", type: "Subcontractor", region: "Western Cape", services: ["Electrical installation", "Substations"] },
  { name: "Demo Haulage Partners", type: "Subcontractor", region: "Northern Cape", services: ["Bulk haulage", "Plant hire"] },
  { name: "Sample Civils Group", type: "Contractor", region: "Gauteng", services: ["Roads", "Stormwater"] },
  { name: "Example Build Ltd", type: "Contractor", region: "Western Cape", services: ["Commercial building", "Refurbishment"] },
  { name: "Illustrative Mining Services", type: "Contractor", region: "Mpumalanga", services: ["Load and haul", "Rehabilitation"] },
];
