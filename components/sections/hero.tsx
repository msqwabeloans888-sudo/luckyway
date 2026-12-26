import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Globe, Layers, LayoutGrid, MonitorPlay, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { features } from "@/lib/content";
import { categories } from "@/lib/opportunities";

const popular = [["Mining Contracts", "Mining contracts"], ["Construction Projects", "Construction projects"], ["Infrastructure", "Infrastructure"], ["Suppliers", "Suppliers"], ["Subcontractors", "Subcontracting"]];

const facts = [
  { icon: Globe, title: "Global ambition", text: "Designed to grow market by market" },
  { icon: LayoutGrid, title: `${categories.length} opportunity categories`, text: "From tenders to subcontracts" },
  { icon: Layers, title: `${features.length} connected tools`, text: "One bidding workflow" },
  { icon: MonitorPlay, title: "Interactive preview", text: "Try it with demonstration data" },
];

export function Hero() {
  return (
    <section className="horizon relative isolate overflow-hidden">
      <div className="relative">
        <div className="relative aspect-[3/2] w-full sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%]">
          <Image src="/images/hero-machines.jpg" alt="Yellow excavator and mining haul truck at sunset in front of a networked globe" fill priority sizes="(min-width:1024px) 70vw, 100vw"
            className="object-cover object-[60%_50%] [mask-image:linear-gradient(to_bottom,#000_60%,transparent)] lg:[mask-composite:intersect] lg:object-[30%_50%] lg:[mask-image:linear-gradient(to_right,transparent,#000_20%),linear-gradient(to_bottom,#000_78%,transparent)]" />
        </div>
        <div className="survey-grid absolute inset-0 -z-10" />
        <div className="container-x relative -mt-10 pb-12 lg:mt-0 lg:pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ink/70 px-4 py-2 text-sm font-semibold text-gold-bright">
            <BarChart3 aria-hidden className="size-4" />Global business growth platform
          </p>
          <h1 className="display mt-6 text-[clamp(2.75rem,4.8vw,4.4rem)] [font-stretch:104%] drop-shadow-[0_4px_18px_rgb(0_0_0/0.8)]">
            <span className="block animate-[rise_700ms_both] sm:inline">Find. </span>
            <span className="block animate-[rise_700ms_120ms_both] sm:inline">Qualify. </span>
            <span className="gold-text block animate-[rise_700ms_240ms_both] pb-1 sm:inline-block">Win.</span>
          </h1>
          <p className="mt-4 max-w-md text-2xl font-bold leading-snug">
            Your AI-powered partner for <span className="text-gold-bright">construction and mining opportunities.</span>
          </p>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-white/85">Discover contracts, analyse tenders, prepare stronger bids and grow your business in one platform.</p>

          <Form action="/opportunities" role="search" className="mt-7 flex max-w-xl items-center gap-2 rounded-full border border-gold/60 bg-navy/90 p-1.5 pl-5 shadow-[0_0_44px_-14px_rgb(255_201_77/0.7)]">
            <Search aria-hidden className="size-5 shrink-0" />
            <label className="min-w-0 flex-1"><span className="sr-only">Keyword or region</span>
              <input name="q" placeholder="Search construction or mining work" className="h-11 w-full bg-transparent px-2 text-base placeholder:text-silver" />
            </label>
            <Button type="submit">Search</Button>
          </Form>
          <div className="mt-4 flex max-w-2xl flex-wrap items-center gap-1.5 text-xs">
            <span className="text-silver">Popular searches:</span>
            {popular.map(([label, c]) => (
              <Link key={c} href={`/opportunities?category=${encodeURIComponent(c)}`} className="rounded-full border border-line bg-navy/80 px-2.5 py-1.5 font-medium hover:border-gold hover:text-gold-bright">{label}</Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-silver">Searches demonstration records only. No live tender feeds are connected.</p>
        </div>
      </div>

      <div className="container-x pb-10">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {features.map((f) => (
            <li key={f.title}>
              <Link href={f.href} className="panel group flex h-full flex-col rounded-2xl p-4 hover:!border-gold hover:shadow-[0_0_34px_-12px_rgb(255_201_77/0.8)]">
                <f.icon aria-hidden className="size-9 text-gold-bright drop-shadow-[0_0_10px_rgb(255_201_77/0.6)]" />
                <h2 className="mt-4 font-bold leading-tight">{f.title}</h2>
                <p className="mb-3 mt-1.5 text-sm leading-snug text-silver">{f.short}</p>
                <span aria-hidden className="mt-auto grid size-8 place-items-center self-end rounded-full bg-gradient-to-b from-gold-bright to-gold text-ink"><ArrowRight className="size-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-y border-gold/30 bg-navy/70">
        <ul className="container-x grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.title} className="flex items-center gap-4">
              <f.icon aria-hidden className="size-9 shrink-0 text-gold" strokeWidth={1.5} />
              <div><p className="font-bold">{f.title}</p><p className="text-sm text-silver">{f.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
