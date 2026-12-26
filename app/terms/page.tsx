import { Section } from "@/components/sections/section";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Terms and conditions", "Terms and conditions for LUCKYWAY.", "/terms");

export default function Page() {
  return <Section title="Terms and conditions" intro="This document is being prepared and has not yet been published." />;
}
