"use client";
import * as React from "react";
import { Tabs as T } from "radix-ui";

export function Tabs({ items, label }: { items: { id: string; label: string; content: React.ReactNode }[]; label: string }) {
  return (
    <T.Root defaultValue={items[0].id}>
      <T.List aria-label={label} className="flex gap-1 overflow-x-auto border-b border-line">
        {items.map((i) => (
          <T.Trigger key={i.id} value={i.id} className="shrink-0 border-b-2 border-transparent px-4 py-3 text-sm font-semibold text-silver hover:text-white data-[state=active]:border-gold data-[state=active]:text-white">
            {i.label}
          </T.Trigger>
        ))}
      </T.List>
      {items.map((i) => <T.Content key={i.id} value={i.id} className="pt-6">{i.content}</T.Content>)}
    </T.Root>
  );
}
