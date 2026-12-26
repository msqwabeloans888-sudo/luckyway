import { Passport } from "@/components/demos/passport";
import { FinalCta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SpecList } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Contractor Passport", "A company profile for qualifications, services, certifications, insurance and completed projects.", "/contractor-passport");

export default function Page() {
  return (
    <>
      <PageHero image="haul-truck" title="Your company record, ready for the next bid" intro="Keep the details buyers ask for in one organised profile, and see what needs renewing." primary={["Try the demonstration", "#demo"]} secondary={["Get Started", "/register"]} />
      <Section title="What it is designed to do">
        <SpecList items={[
          ["Company profile", "Registration details, locations, operating regions and contacts."],
          ["Qualifications and services", "Gradings, professional registrations and the work your teams actually do."],
          ["Certifications and insurance", "Store certificates and policies with expiry dates so renewals are not missed."],
          ["Completed projects", "Record scope, location and references to show relevant experience."],
        ]} />
      </Section>
      <Section id="demo" title="Look inside a sample passport" className="bg-navy">
        <Passport />
      </Section>
      <FinalCta />
    </>
  );
}
