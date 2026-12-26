import Image from "next/image";
import { FinalCta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SpecList } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("About", "LUCKYWAY is an ambitious international technology company for construction and mining.", "/about");

export default function Page() {
  return (
    <>
      <PageHero image="globe" title="Technology for the people who build and mine" intro="LUCKYWAY is an ambitious construction and mining technology company with international plans and a South African web home at luckyway.co.za." />
      <Section title="Why we are building it">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-xl space-y-5 text-lg leading-relaxed text-silver">
            <p>Winning work takes more than doing it well. Businesses must first hear about an opportunity, prove they qualify and submit a complete bid on time.</p>
            <p>LUCKYWAY aims to bring those steps together, so that capable contractors and suppliers of every size can compete with a clearer picture.</p>
          </div>
          <Image src="/images/excavator.jpg" alt="Yellow excavator loading rock at sunset" width={1400} height={1256} sizes="(min-width:1024px) 50vw, 100vw" className="rounded-2xl border border-gold/30" />
        </div>
      </Section>
      <Section title="How we intend to work" className="bg-navy">
        <SpecList items={[
          ["Honest information", "We label demonstrations as demonstrations and will not present invented results as real."],
          ["People decide", "AI should support judgement. Bid decisions and submissions stay with you."],
          ["Practical first", "Features should save time on site and in the office, on a phone as well as a desktop."],
          ["International outlook", "Start with a strong foundation and design for more markets, currencies and procurement rules over time."],
        ]} />
      </Section>
      <FinalCta />
    </>
  );
}
