"use client";
import { Accordion as A } from "radix-ui";
import { Plus } from "lucide-react";
import type { Faq } from "@/types";

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <A.Root type="single" collapsible className="border-t border-line">
      {items.map((f) => (
        <A.Item key={f.q} value={f.q} className="border-b border-line">
          <A.Header>
            <A.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold hover:text-gold-bright">
              {f.q}
              <Plus aria-hidden className="size-5 shrink-0 text-gold transition-transform group-data-[state=open]:rotate-45" />
            </A.Trigger>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=closed]:animate-[close_200ms_ease-out] data-[state=open]:animate-[open_200ms_ease-out]">
            <p className="max-w-2xl pb-5 leading-relaxed text-silver">{f.a}</p>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
