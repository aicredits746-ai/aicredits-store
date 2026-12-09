import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { guides } from "@/lib/guides";
import { comparisons, useCases } from "@/lib/content";
import { abs } from "@/lib/site";
import { productPath } from "@/lib/data";

const SITE_UPDATED = new Date("2026-12-09");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { providers, products } = await getCatalog();
  return [
    { url: abs("/"), lastModified: SITE_UPDATED, changeFrequency: "daily", priority: 1 },
    { url: abs("/products"), lastModified: SITE_UPDATED, changeFrequency: "daily", priority: 0.9 },
    { url: abs("/credits"), lastModified: SITE_UPDATED, changeFrequency: "daily", priority: 0.9 },
    { url: abs("/sell"), lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: abs("/compare"), lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    ...providers.map((p) => ({
      url: abs(`/credits/${p.id}`),
      lastModified: SITE_UPDATED,
      changeFrequency: "daily" as const,
      priority: p.comingSoon ? 0.6 : 0.9,
    })),
    ...products.map((p) => ({
      url: abs(productPath(p)),
      lastModified: SITE_UPDATED,
      changeFrequency: "daily" as const,
      priority: p.comingSoon ? 0.5 : 0.8,
    })),
    { url: abs("/guides"), lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 0.7 },
    ...guides.map((g) => ({ url: abs(`/guides/${g.slug}`), lastModified: new Date(g.updated), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...comparisons.map((c) => ({ url: abs(`/compare/${c.slug}`), lastModified: SITE_UPDATED, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: abs("/use-cases"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    ...useCases.map((u) => ({ url: abs(`/use-cases/${u.slug}`), lastModified: SITE_UPDATED, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: abs("/tools/credit-calculator"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: abs("/faq"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    ...["/about", "/contact"].map((path) => ({ url: abs(path), lastModified: SITE_UPDATED, changeFrequency: "yearly" as const, priority: 0.4 })),
    ...["/terms", "/privacy", "/refund-policy"].map((path) => ({ url: abs(path), lastModified: SITE_UPDATED, changeFrequency: "yearly" as const, priority: 0.2 })),
  ];
}
