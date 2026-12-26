"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, DropdownMenu } from "radix-ui";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { features } from "@/lib/content";
import { categories } from "@/lib/opportunities";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

const menus: Record<string, [string, string][]> = {
  "/opportunities": [["All opportunities", "/opportunities"], ...categories.map((c): [string, string] => [c, `/opportunities?category=${encodeURIComponent(c)}`])],
  "/solutions": [["All solutions", "/solutions"], ...features.filter((f) => f.href !== "/opportunities").map((f): [string, string] => [f.title, f.href])],
};
const pill = "rounded-full border border-transparent px-3.5 py-2 text-sm font-medium text-white/85 hover:text-gold-bright";
const activePill = "border-gold/70 bg-gold/10 !text-gold-bright";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const links = () =>
    nav.map((n) => (
      <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={path === n.href ? "page" : undefined}
        className={"border-b border-line py-4 text-xl font-medium hover:text-gold-bright aria-[current=page]:text-gold-bright"}>
        {n.label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="container-x flex h-18 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {nav.map((n) => menus[n.href] ? (
            <DropdownMenu.Root key={n.href} modal={false}>
              <DropdownMenu.Trigger className={cn(pill, "group flex items-center gap-1", path === n.href && activePill)}>
                {n.label}<ChevronDown aria-hidden className="size-4 group-data-[state=open]:rotate-180" />
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content align="start" sideOffset={10} className="panel z-50 min-w-60 rounded-xl p-2 backdrop-blur-xl">
                  {menus[n.href].map(([label, href]) => (
                    <DropdownMenu.Item key={href} asChild>
                      <Link href={href} className="block rounded-lg px-3 py-2 text-sm outline-none data-[highlighted]:bg-gold/15 data-[highlighted]:text-gold-bright">{label}</Link>
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          ) : (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined} className={cn(pill, path === n.href && activePill)}>{n.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <Button asChild variant="outline" size="sm"><Link href="/sign-in">Sign In</Link></Button>
          <Button asChild size="sm"><Link href="/register">Get Started</Link></Button>
        </div>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="grid size-11 place-items-center xl:hidden" aria-label="Open menu"><Menu /></Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-50 overflow-y-auto bg-navy xl:hidden">
              <div className="container-x flex h-18 items-center justify-between">
                <Dialog.Title className="font-semibold">Menu</Dialog.Title>
                <Dialog.Close className="grid size-11 place-items-center" aria-label="Close menu"><X /></Dialog.Close>
              </div>
              <nav aria-label="Mobile" className="container-x flex flex-col pb-10">
                {links()}
                <Button asChild variant="outline" size="lg" className="mt-8"><Link href="/sign-in" onClick={() => setOpen(false)}>Sign In</Link></Button>
                <Button asChild size="lg" className="mt-3"><Link href="/register" onClick={() => setOpen(false)}>Get Started</Link></Button>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
