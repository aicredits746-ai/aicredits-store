import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { fallbackCatalog, type Catalog } from "./data";
import { createPublicClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/env";

export const CATALOG_TAG = "catalog";

/** Public catalog: active providers + active products with live stock counts. Cached, refreshed on admin edits. */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag(CATALOG_TAG);
  cacheLife("minutes");

  if (!isSupabaseConfigured) return fallbackCatalog;

  const db = createPublicClient();
  const [prov, prod, stock] = await Promise.all([
    db.from("providers").select("*").eq("active", true).order("sort"),
    db.from("products").select("*").eq("active", true).order("sort"),
    db.rpc("product_stock"),
  ]);

  if (prov.error || prod.error || stock.error) {
    console.error("[catalog] Supabase error", prov.error ?? prod.error ?? stock.error);
    return fallbackCatalog;
  }

  const stockMap = new Map<string, number>(
    (stock.data as { product_id: string; available: number }[]).map((s) => [s.product_id, Number(s.available)]),
  );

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
    products: prod.data.map((p) => ({
      id: p.id,
      slug: p.slug,
      provider: p.provider_id,
      title: p.title,
      credit: p.credit_label,
      description: p.description,
      price: Number(p.price),
      compareAt: p.compare_at == null ? null : Number(p.compare_at),
      stock: stockMap.get(p.id) ?? 0,
      validity: p.validity,
      badge: p.badge,
      comingSoon: Boolean(p.coming_soon),
    })),
  };
}
