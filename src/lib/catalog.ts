import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { fallbackCatalog, type Catalog } from "./data";
import { createPublicClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/env";

export const CATALOG_TAG = "catalog";

/** Products no longer offered — hidden even if a row is still active in the database. */
const RETIRED_SLUGS = new Set(["indian-new-sor", "indian-legacy-sor"]);

/** Public catalog: active providers + active products with in-stock flags (no prices or counts). Cached, refreshed on admin edits. */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag(CATALOG_TAG);
  // Admin edits refresh this instantly (updateTag); otherwise revalidate in the background once a day.
  cacheLife("days");

  if (!isSupabaseConfigured) return fallbackCatalog;

  const db = createPublicClient();
  const [prov, prod, stock] = await Promise.all([
    db.from("providers").select("*").eq("active", true).order("sort"),
    // Explicit public columns only — price / compare_at are not readable by anonymous visitors.
    db.from("products").select("id, slug, provider_id, title, credit_label, description, validity, badge, coming_soon, sort").eq("active", true).order("sort"),
    db.rpc("product_stock"),
  ]);

  if (prov.error || prod.error || stock.error) {
    console.error("[catalog] Supabase error", prov.error ?? prod.error ?? stock.error);
    return fallbackCatalog;
  }

  const stockMap = new Map<string, boolean>((stock.data as { product_id: string; in_stock: boolean }[]).map((s) => [s.product_id, Boolean(s.in_stock)]));

  return {
    providers: prov.data.map((p) => ({
      id: p.id,
      name: p.name,
      short: p.short,
      tagline: p.tagline,
      description: p.description,
      color: p.color,
      comingSoon: p.coming_soon,
    })),
    products: prod.data.filter((p) => !RETIRED_SLUGS.has(p.slug)).map((p) => ({
      id: p.id,
      slug: p.slug,
      provider: p.provider_id,
      title: p.title,
      credit: p.credit_label,
      description: p.description,
      inStock: stockMap.get(p.id) ?? false,
      validity: p.validity,
      badge: p.badge,
      comingSoon: Boolean(p.coming_soon),
    })),
  };
}
