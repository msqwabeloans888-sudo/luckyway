import { PartnerDirectory } from "@/components/demos/partner-directory";
import { FinalCta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SpecList } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Partner Network", "Discover suppliers, subcontractors and contractors, demonstrated with fictional businesses.", "/partner-network");

export default function Page() {
  return (
    <>
      <PageHero image="globe" title="Find the partners your bid is missing" intro="Search by service and region to build a team with the capability and capacity a contract needs." primary={["Try the demonstration", "#demo"]} secondary={["Get Started", "/register"]} />
      <Section title="What it is designed to do">
        <SpecList items={[
          ["Supplier discovery", "Find materials, equipment and service suppliers that cover your site location."],
          ["Subcontractor discovery", "Fill specialist trade gaps with businesses that describe the work they do."],
          ["Contractor discovery", "Help buyers and suppliers find lead contractors by capability and region."],
          ["Informed introductions", "Review a partner profile before contact. You remain responsible for due diligence."],
        ]} />
      </Section>
      <Section id="demo" title="Search a sample directory" className="bg-navy">
        <PartnerDirectory />
      </Section>
      <FinalCta />
    </>
  );
}
