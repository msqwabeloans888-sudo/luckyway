import { Section } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Privacy notice", "Privacy notice for LUCKYWAY.", "/privacy");

export default function Page() {
  return <Section title="Privacy notice" intro="This document is being prepared and has not yet been published." />;
}
