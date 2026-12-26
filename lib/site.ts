import type { Metadata } from "next";

export const site = {
  name: "LUCKYWAY",
  descriptor: "FOR CONSTRUCTION & MINING",
  tagline: "FIND. QUALIFY. WIN.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://luckyway.co.za",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  description:
    "An AI-powered platform in development for contractors, construction and mining businesses, suppliers and subcontractors to find, qualify for and win work.",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
];

export const routes = [
  "/", "/opportunities", "/solutions", "/ai-bid-intelligence", "/contractor-passport",
  "/proposal-studio", "/partner-network", "/pricing", "/about", "/support", "/sign-in", "/register",
];

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${site.name}`;
  const images = [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", locale: "en_ZA", images },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}
