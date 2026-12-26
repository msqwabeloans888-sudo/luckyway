import { BidCheck } from "@/components/demos/bid-check";
import { FinalCta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SpecList } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("AI Bid Intelligence", "Document analysis, eligibility checks, missing-document detection, risk flags and bid checklists, shown as a demonstration.", "/ai-bid-intelligence");

export default function Page() {
  return (
    <>
      <PageHero image="excavator" title="Know what a bid requires before you commit" intro="AI Bid Intelligence is planned to turn long tender packs into a clear view of requirements, gaps and risks." primary={["Try the demonstration", "#demo"]} secondary={["Get Started", "/register"]} />
      <Section title="What it is designed to do">
        <SpecList items={[
          ["Document analysis", "Pull key dates, submission rules and evaluation criteria out of a tender pack, with a pointer back to the source page."],
          ["Eligibility checks", "Compare stated criteria with your company profile and highlight what needs a human decision."],
          ["Missing-document detection", "List required certificates, forms and declarations that you have not attached."],
          ["Risk flags", "Draw attention to items such as short deadlines, penalties or compulsory briefings."],
          ["Preparation checklists", "Turn requirements into tasks your team can work through before submission."],
        ]} />
      </Section>
      <Section id="demo" title="Try a readiness check" className="bg-navy">
        <BidCheck />
      </Section>
      <FinalCta />
    </>
  );
}
