import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { site } from "@/lib/site";

const columns = [
  { title: "Platform", links: [["Opportunities", "/opportunities"], ["AI Bid Intelligence", "/ai-bid-intelligence"], ["Contractor Passport", "/contractor-passport"], ["Proposal Studio", "/proposal-studio"], ["Partner Network", "/partner-network"]] },
  { title: "Company", links: [["Solutions", "/solutions"], ["Pricing", "/pricing"], ["About", "/about"], ["Support", "/support"]] },
  { title: "Account", links: [["Sign In", "/sign-in"], ["Get Started", "/register"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-navy">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 text-xl font-extrabold [font-stretch:118%]">{site.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-silver">LUCKYWAY is in early development. Product screens, records and prices on this site are demonstrations.</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="font-semibold">{c.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-silver">
              {c.links.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-gold-bright">{l}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-x border-t border-line py-6 text-sm text-silver">© 2026 {site.name}. luckyway.co.za</div>
    </footer>
  );
}
