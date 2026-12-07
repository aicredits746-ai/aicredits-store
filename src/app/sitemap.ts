import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog";
import { guides } from "@/lib/guides";
import { abs } from "@/lib/site";

const SITE_UPDATED = new Date("2026-12-07");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { providers } = await getCatalog();
  return [
    { url: abs("/"), lastModified: SITE_UPDATED, changeFrequency: "daily", priority: 1 },
    ...providers.map((p) => ({
      url: abs(`/credits/${p.id}`),
      lastModified: SITE_UPDATED,
      changeFrequency: "daily" as const,
      priority: p.comingSoon ? 0.6 : 0.9,
    })),
    { url: abs("/guides"), lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 0.7 },
    ...guides.map((g) => ({ url: abs(`/guides/${g.slug}`), lastModified: new Date(g.updated), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...["/terms", "/privacy", "/refund-policy"].map((path) => ({ url: abs(path), lastModified: SITE_UPDATED, changeFrequency: "yearly" as const, priority: 0.2 })),
  ];
}
