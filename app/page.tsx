import Image from "next/image";
import { Card, Badge } from "@/components/ui/card";
import { FaqAccordion } from "@/components/ui/accordion";
import { FinalCta } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { Workspace } from "@/components/sections/workspace";
import { Pricing } from "@/components/sections/pricing";
import { Section, SpecList } from "@/components/sections/section";
import { faqs, industries } from "@/lib/content";
import { pageMeta, site } from "@/lib/site";

export const metadata = {
  ...pageMeta("Construction and mining opportunities", site.description, "/"),
  title: { absolute: `${site.name}: ${site.tagline} For construction and mining` },
};

const steps = [
  ["Find", "Search by category, region and value, then keep the opportunities worth a closer look."],
  ["Qualify", "Compare the requirements with your Contractor Passport and see what is missing before you commit time."],
  ["Win", "Assemble partners, draft the proposal and submit a complete, professional bid."],
];

export default function Home() {
  return (
    <>
      <Hero />

      <Workspace />

      <Section title="How it works" className="bg-navy/60">
        <ol className="relative grid gap-10 md:grid-cols-3">
          <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-gold/20 via-gold to-gold-bright md:block" />
          {steps.map(([t, d], i) => (
            <li key={t} className="relative">
              <span className="grid size-12 place-items-center rounded-full border border-gold bg-navy font-bold text-gold-bright">{i + 1}</span>
              <h3 className="display mt-6 text-3xl">{t}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-silver">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Built for the industries that build">
        <div className="grid gap-4 md:grid-cols-3">
          {[["excavator", "Mining and earthworks"], ["hero-machines", "Construction and civils"], ["haul-truck", "Haulage and supply"]].map(([img, t]) => (
            <figure key={img} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/30">
              <Image src={`/images/${img}.jpg`} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent p-5 pt-14 text-xl font-bold">{t}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {industries.map((i) => <li key={i} className="rounded-full border border-gold/30 bg-navy px-4 py-2 text-sm font-medium">{i}</li>)}
        </ul>
      </Section>

      <Section title="What it is designed to change">
        <SpecList items={[
          ["Less searching", "Bring suitable work into one filtered view instead of checking many places by hand."],
          ["Earlier decisions", "See eligibility gaps before you spend days on a bid you cannot submit."],
          ["Complete submissions", "Work from a checklist so forms, certificates and declarations are not left out."],
          ["Stronger teams", "Find partners who add the capability or capacity a contract calls for."],
        ]} />
      </Section>

      <Section title="Pricing preview" className="horizon">
        <Pricing />
      </Section>

      <Section title="Customer stories" intro="LUCKYWAY has no customers to quote yet. These spaces are reserved for real, approved testimonials.">
        <ul className="grid gap-4 md:grid-cols-3">
          {["Contractor", "Supplier", "Mining company"].map((r) => (
            <li key={r}><Card className="h-full border-dashed">
              <Badge>Placeholder</Badge>
              <p className="mt-5 text-lg text-silver">A {r.toLowerCase()}&apos;s experience of using LUCKYWAY will appear here.</p>
              <p className="mt-6 text-sm">Name and company to be confirmed</p>
            </Card></li>
          ))}
        </ul>
      </Section>

      <Section title="Questions" className="border-t border-line"><FaqAccordion items={faqs} /></Section>
      <FinalCta />
    </>
  );
}
