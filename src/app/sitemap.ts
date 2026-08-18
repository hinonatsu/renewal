import type { MetadataRoute } from "next";
import { companies } from "@/data/companies";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  const paths = new Set<string>(["/"]);
  for (const company of companies) {
    paths.add(`/renewal/${company.slug}`);
    paths.add(`/renewal/${company.slug}/company`);
    paths.add(`/renewal/${company.slug}/contact`);
    paths.add(`/renewal/${company.slug}/policy`);
    for (const item of company.nav) paths.add(item.href);
  }
  return [...paths].map((path) => ({
    url: new URL(path, base).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : path.split("/").length === 3 ? .9 : .7,
  }));
}
