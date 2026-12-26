import { ProposalDemo } from "@/components/demos/proposal";
import { FinalCta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SpecList } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Proposal Studio", "AI-assisted proposal drafting and professional bid document preparation.", "/proposal-studio");

export default function Page() {
  return (
    <>
      <PageHero image="excavator" title="Turn your experience into a clear proposal" intro="Proposal Studio is planned to draft from your own profile and project record. You review and approve everything." primary={["Try the demonstration", "#demo"]} secondary={["Get Started", "/register"]} />
      <Section title="What it is designed to do">
        <SpecList items={[
          ["Guided structure", "Start with sections that follow what the tender asks for."],
          ["AI-assisted drafting", "Produce a first draft from your passport and the tender requirements, for you to correct and improve."],
          ["Document preparation", "Keep attachments, declarations and numbering consistent across the submission."],
          ["Team review", "Assign sections and record who approved the final version."],
        ]} />
      </Section>
      <Section id="demo" title="Browse a sample proposal" className="bg-navy">
        <ProposalDemo />
      </Section>
      <FinalCta />
    </>
  );
}
