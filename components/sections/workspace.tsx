import Link from "next/link";
import { Cloud, Globe, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsolePreview } from "@/components/demos/console-preview";
import { Heading } from "@/components/sections/section";

export function Workspace() {
  return (
    <section className="horizon relative overflow-hidden py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute -bottom-72 left-1/2 h-96 w-[140%] -translate-x-1/2 rounded-[100%] border-t-2 border-gold-bright/70 shadow-[0_-30px_80px_-20px_rgb(255_201_77/0.45)]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0 lg:[perspective:1600px]">
          <div className="rounded-xl shadow-[0_0_70px_-20px_rgb(70_130_255/0.6)] lg:[transform:rotateY(9deg)_rotateX(2deg)]"><ConsolePreview /></div>
        </div>
        <div>
          <Heading className="!text-3xl sm:!text-4xl">The complete <span className="gold-text">construction and mining opportunity ecosystem</span></Heading>
          <p className="mt-5 text-lg text-silver">Smarter tools for finding work, preparing bids and tracking what happens next.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/register">Get Started</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/opportunities">View the demo</Link></Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {([[ShieldCheck, "You approve every bid"], [Cloud, "Web-based"], [Globe, "Built to go global"]] as const).map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-2"><Icon aria-hidden className="size-5 text-gold" />{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
