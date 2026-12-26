import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/sections/section";

export function PageHero({ title, intro, image = "excavator", primary, secondary, gold }: {
  title: string; intro: string; image?: "excavator" | "haul-truck" | "hero-machines" | "globe"; gold?: boolean;
  primary?: [string, string]; secondary?: [string, string];
}) {
  return (
    <section className="horizon relative isolate overflow-hidden border-b border-gold/30">
      <Image src={`/images/${image}.jpg`} alt="" fill priority sizes="100vw" className="-z-20 !left-auto !w-full object-cover object-center lg:!w-[68%] lg:[mask-image:linear-gradient(to_right,transparent,#000_40%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
      <div className="survey-grid absolute inset-0 -z-10" />
      <div className="container-x py-20 md:py-32">
        <Heading as="h1" className={gold ? "gold-text max-w-3xl pb-2" : "max-w-3xl"}>{title}</Heading>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">{intro}</p>
        {(primary || secondary) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {primary && <Button asChild size="lg"><Link href={primary[1]}>{primary[0]}</Link></Button>}
            {secondary && <Button asChild size="lg" variant="outline"><Link href={secondary[1]}>{secondary[0]}</Link></Button>}
          </div>
        )}
      </div>
    </section>
  );
}
