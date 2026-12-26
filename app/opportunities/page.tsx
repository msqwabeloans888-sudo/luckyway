import { Suspense } from "react";
import { OpportunityExplorer } from "@/components/demos/opportunity-explorer";
import { ExplorerSkeleton } from "@/components/demos/explorer-skeleton";
import { PageHero } from "@/components/sections/page-hero";
import { DemoNotice, Section } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Opportunities", "Try searching and filtering demonstration construction, mining, infrastructure, tender and subcontracting records.", "/opportunities");

export default function Page() {
  return (
    <>
      <PageHero image="globe" title="Find work that fits your business" intro="Filter by category, region and value to see how Opportunity Radar is designed to work." />
      <Section className="!py-12">
        <div className="mb-8"><DemoNotice>These records and their fit labels are invented. They are not live contracts, and no tender portals or data sources are integrated.</DemoNotice></div>
        <Suspense fallback={<ExplorerSkeleton />}><OpportunityExplorer /></Suspense>
      </Section>
    </>
  );
}
