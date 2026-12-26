import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/sections/section";

export function FinalCta({ title = "Your next contract starts with a clear view." }: { title?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-t border-gold/40">
      <Image src="/images/hero-machines.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/70 to-ink/90" />
      <div className="container-x py-24 text-center md:py-32">
        <Heading className="mx-auto max-w-3xl">{title}</Heading>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link href="/register">Get Started</Link></Button>
          <Button asChild size="lg" variant="outline"><Link href="/opportunities">Explore demo opportunities</Link></Button>
        </div>
      </div>
    </section>
  );
}
