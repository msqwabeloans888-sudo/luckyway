import * as React from "react";
import { cn } from "@/lib/utils";

export function Heading({ as: Tag = "h2", className, ...props }: React.ComponentProps<"h2"> & { as?: "h1" | "h2" | "h3" }) {
  const size = Tag === "h1" ? "display text-4xl sm:text-6xl lg:text-7xl" : Tag === "h2" ? "display text-3xl sm:text-5xl" : "text-xl font-bold";
  return <Tag className={cn(size, className)} {...props} />;
}

export function Section({ title, intro, children, className, id }: { title?: string; intro?: React.ReactNode; children?: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20 md:py-28", className)}>
      <div className="container-x">
        {title && (
          <div className="mb-12 max-w-3xl">
            <Heading>{title}</Heading>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** Two-column list of term and explanation, ruled like a schedule. */
export function SpecList({ items }: { items: [string, string][] }) {
  return (
    <dl className="border-t border-line">
      {items.map(([t, d]) => (
        <div key={t} className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_2fr] md:gap-10">
          <dt className="text-xl font-bold">{t}</dt>
          <dd className="max-w-2xl leading-relaxed text-silver">{d}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DemoNotice({ children }: { children: React.ReactNode }) {
  return <p className="rounded-[4px] border border-dashed border-gold/50 bg-gold/5 px-4 py-3 text-sm text-gold-bright"><strong>Demonstration.</strong> {children}</p>;
}
