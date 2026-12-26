import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/sections/section";

export default function NotFound() {
  return (
    <Section title="Page not found" intro="The address may be wrong or the page may have moved.">
      <Button asChild><Link href="/">Go to the home page</Link></Button>
    </Section>
  );
}
