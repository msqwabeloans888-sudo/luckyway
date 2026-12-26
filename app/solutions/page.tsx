import { FinalCta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SpecList } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Solutions", "How LUCKYWAY is designed for contractors, construction and mining companies, suppliers, subcontractors and procurement teams.", "/solutions");

export default function Page() {
  return (
    <>
      <PageHero image="hero-machines" title="One platform, built around your role" intro="Whether you bid for work, supply it or buy it, start with the jobs you need to get done." primary={["Get Started", "/register"]} />
      <Section title="Who it serves">
        <SpecList items={[
          ["Contractors", "Find suitable tenders, check requirements early and keep your compliance documents ready for the next submission."],
          ["Construction companies", "Give estimating and business development teams a shared view of opportunities, deadlines and bid status."],
          ["Mining companies", "Present work packages clearly and discover contractors and suppliers with relevant services."],
          ["Suppliers", "Show what you supply and where you deliver, and spot supply panels and project demand."],
          ["Subcontractors", "Be discoverable to lead contractors and find specialist packages that match your trade."],
          ["Procurement teams", "Shortlist businesses by capability and region, and review profiles in a consistent format."],
        ]} />
      </Section>
      <Section id="pipeline" title="Project Pipeline" intro="One record for every opportunity you pursue, so deadlines and next actions are visible to the whole team." className="bg-navy">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[["Watching", "Saved for review"], ["Qualifying", "Requirements being checked"], ["Preparing", "Documents and pricing in progress"], ["Submitted", "Awaiting the buyer"], ["Outcome", "Won, lost or withdrawn"]].map(([t, d]) => (
            <li key={t} className="border-t-2 border-gold pt-4"><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-silver">{d}</p></li>
          ))}
        </ol>
      </Section>
      <FinalCta />
    </>
  );
}
