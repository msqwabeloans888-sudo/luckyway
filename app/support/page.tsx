import { FaqAccordion } from "@/components/ui/accordion";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { faqs } from "@/lib/content";
import { pageMeta, site } from "@/lib/site";

export const metadata = pageMeta("Support", "Frequently asked questions and contact details for LUCKYWAY.", "/support");

export default function Page() {
  return (
    <>
      <PageHero gold image="haul-truck" title="How can we help?" intro="Read the common questions or prepare a message for the team." primary={["Go to the contact form", "#contact"]} />
      <Section title="Common questions"><FaqAccordion items={faqs} /></Section>
      <Section id="contact" title="Contact us" className="bg-navy">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="panel rounded-2xl p-6 md:p-8"><ContactForm /></div>
          <dl className="space-y-6 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {[["Email", site.contactEmail || "To be confirmed"], ["Telephone", "To be confirmed"], ["Office address", "To be confirmed"], ["Support hours", "To be confirmed"]].map(([k, v]) => (
              <div key={k}><dt className="text-sm text-silver">{k}</dt><dd className="text-lg font-semibold">{v}</dd></div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}
