"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Catalog } from "@/lib/data";
import { ProductCard } from "./Products";

type Sort = "featured" | "price-asc" | "price-desc" | "credit-desc" | "discount";
const creditValue = (label: string) => Number(label.replace(/\D/g, "")) || 0;

export function ProductsExplorer({ catalog }: { catalog: Catalog }) {
  const { products, providers } = catalog;
  const [q, setQ] = useState("");
  const [platform, setPlatform] = useState("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [inStock, setInStock] = useState(false);
  const maxStock = Math.max(10, ...products.map((p) => p.stock));

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let r = products.filter((p) => {
      if (platform !== "all" && p.provider !== platform) return false;
      if (inStock && (p.comingSoon || p.stock === 0)) return false;
      if (!term) return true;
      const prov = providers.find((x) => x.id === p.provider);
      return [p.title, p.credit, prov?.name, prov?.short, p.badge].filter(Boolean).join(" ").toLowerCase().includes(term);
    });
    const disc = (p: (typeof r)[number]) => (p.compareAt ? 1 - p.price / p.compareAt : 0);
    const live = (p: (typeof r)[number]) => (p.comingSoon ? 1 : 0);
    if (sort === "price-asc") r = [...r].sort((a, b) => live(a) - live(b) || a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => live(a) - live(b) || b.price - a.price);
    if (sort === "credit-desc") r = [...r].sort((a, b) => creditValue(b.credit) - creditValue(a.credit));
    if (sort === "discount") r = [...r].sort((a, b) => disc(b) - disc(a));
    return r;
  }, [products, providers, q, platform, sort, inStock]);

  const field = "rounded-xl border border-white/10 bg-ink px-3.5 py-2.5 text-sm text-white outline-none focus:border-lime/60";
  const filtered = q || platform !== "all" || inStock || sort !== "featured";

  return (
    <div>
      <div className="glass sticky top-20 z-30 flex flex-col gap-3 rounded-2xl p-3 sm:top-24 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-white/50" />
          <label htmlFor="product-search" className="sr-only">Search credit packs</label>
          <input
            id="product-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search e.g. “AWS 25k”, “Azure”, “OpenAI”"
            className={`${field} w-full pl-10`}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="hidden size-4 text-white/50 lg:block" />
          <label htmlFor="product-platform" className="sr-only">Platform</label>
          <select id="product-platform" value={platform} onChange={(e) => setPlatform(e.target.value)} className={field}>
            <option value="all">All platforms</option>
            {providers.map((p) => (
              <option key={p.id} value={p.id}>{p.short}</option>
            ))}
          </select>
          <label htmlFor="product-sort" className="sr-only">Sort by</label>
          <select id="product-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={field}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="credit-desc">Credit: highest first</option>
            <option value="discount">Biggest discount</option>
          </select>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 px-3.5 py-2.5 text-sm text-white/75 select-none">
            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="accent-[var(--lime)]" />
            In stock only
          </label>
          {filtered && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                setPlatform("all");
                setSort("featured");
                setInStock(false);
              }}
              className="flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:text-white"
            >
              <X className="size-4" /> Reset
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm text-white/60" aria-live="polite">
        Showing {list.length} of {products.length} credit packs
      </p>

      <h2 className="sr-only">Credit packs</h2>
      <motion.div layout className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} prov={providers.find((x) => x.id === p.provider)} maxStock={maxStock} />
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="py-16 text-center text-white/60">No credit packs match your filters.</p>}
    </div>
  );
}
