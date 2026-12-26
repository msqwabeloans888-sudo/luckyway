import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 sm:gap-2.5">
      <Image src="/images/logo-icon.png" alt="" width={480} height={175} priority sizes="120px" className="h-7 w-auto shrink-0 sm:h-10" />
      <span className="leading-none">
        <span className="gold-text block pr-1 text-base font-extrabold sm:text-xl italic tracking-[0.02em] [font-stretch:120%]">{site.name}</span>
        <span className="mt-1 block whitespace-nowrap text-[0.4rem] font-semibold tracking-[0.08em] sm:text-[0.5rem] sm:tracking-[0.12em] text-white">{site.descriptor}</span>
      </span>
    </Link>
  );
}
