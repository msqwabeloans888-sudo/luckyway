import { FaqAccordion } from "@/components/ui/accordion";
import { FinalCta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Pricing } from "@/components/sections/pricing";
import { Section } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Pricing", "Introductory Free, Professional, Business and Enterprise pricing, subject to confirmation.", "/pricing");

export default function Page() {
  return (
    <>
      <PageHero image="haul-truck" title="Start small and add as you grow" intro="Four plans for businesses of different sizes. Prices are introductory and not yet final." />
      <Section><h2 className="sr-only">Plans</h2><Pricing /></Section>
      <Section title="Pricing questions" className="bg-navy">
        <FaqAccordion items={[
          { q: "Can I pay today?", a: "No. Payment processing is not built. Choosing a plan opens the registration preview." },
          { q: "Are these the final prices?", a: "No. They are demonstration figures and are subject to confirmation before launch." },
          { q: "Do prices include VAT?", a: "Tax treatment will be confirmed with final pricing." },
          { q: "How do I ask about Enterprise?", a: "Use the contact form on the Support page and choose Enterprise pricing as the topic." },
        ]} />
      </Section>
      <FinalCta />
    </>
  );
}
