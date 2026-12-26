import type { MetadataRoute } from "next";
import { routes, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: new URL(r, site.url).toString(), changeFrequency: "monthly", priority: r === "/" ? 1 : 0.7 }));
}
