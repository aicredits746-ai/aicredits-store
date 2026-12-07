"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PackageX, ShoppingCart, Sparkles } from "lucide-react";
import { productPath, type Catalog, type Product, type Provider } from "@/lib/data";
import { ProviderIcon } from "./ProviderIcon";
import { SectionHeading } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export const FILTER_EVENT = "catalog:filter";

export function ProductCard({ p, prov, maxStock }: { p: Product; prov?: Provider; maxStock: number }) {
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const soldOut = !p.comingSoon && p.stock === 0;
  const low = !soldOut && !p.comingSoon && p.stock < 10;
  const platform = prov?.short ?? p.provider.toUpperCase();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
      className={`group relative flex flex-col rounded-3xl p-6 ${p.comingSoon ? "border border-dashed border-white/15 bg-white/[0.015]" : "glass"}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="grid size-10 place-items-center rounded-xl bg-ink-2">
            <ProviderIcon id={p.provider} color={prov?.color} className="size-6" />
          </div>
          <span className="text-sm text-white/60">{platform} Credits</span>
        </div>
        {p.comingSoon ? (
          <span className="flex items-center gap-1 rounded-full bg-[#ff8a5c]/15 px-2.5 py-1 text-[11px] font-semibold text-[#ff8a5c]">
            <Sparkles className="size-3" /> Coming soon
          </span>
        ) : (
          p.badge && <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-1 text-[11px] font-semibold text-lime">{p.badge}</span>
        )}
      </div>

      <div className="mt-6">
        <h3 className="font-display text-4xl font-bold text-white">
          <Link href={productPath(p)} className="hover:underline focus-visible:underline">
            {p.credit}
            <span className="sr-only"> {platform} credits</span>
          </Link>
        </h3>
        <p className="mt-1 text-sm text-white/50">
          {p.title}
          {p.validity && ` · valid ${p.validity}`}
        </p>
      </div>

      {p.comingSoon ? (
        <>
          <p className="mt-6 text-sm text-white/60">Launching soon. Join the waitlist for first access and launch pricing.</p>
          <div className="mt-auto pt-6">
            <WaitlistForm provider={p.provider} product={p.id} color={prov?.color} label="Notify me" />
          </div>
        </>
      ) : (
        <>
          <div className="mt-6 flex items-end gap-2">
            <span className="font-display text-2xl font-semibold text-white">${p.price.toLocaleString("en-US")}</span>
            {p.compareAt != null && <span className="pb-0.5 text-sm text-white/50 line-through">${p.compareAt.toLocaleString("en-US")}</span>}
            {off > 0 && <span className="ml-auto rounded-md bg-teal/15 px-2 py-0.5 text-xs font-semibold text-teal">-{off}%</span>}
          </div>

          <div className="mt-4">
            <span className={`text-xs ${soldOut ? "text-red-400" : low ? "text-amber" : "text-white/60"}`}>
              {soldOut ? "Sold out" : low ? `Only ${p.stock} left` : `${p.stock} in stock`}
            </span>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/8">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.min(100, (p.stock / maxStock) * 100)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className={`h-full rounded-full ${low ? "bg-amber" : "bg-gradient-to-r from-lime to-teal"}`}
              />
            </div>
          </div>

          {soldOut ? (
            <span className="mt-6 flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm font-semibold text-white opacity-40">
              <PackageX className="size-4" /> Sold out
            </span>
          ) : (
            <Link
              href={productPath(p)}
              className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm font-semibold text-white transition group-hover:border-lime group-hover:bg-lime group-hover:text-ink"
              aria-label={`Buy ${p.credit} ${platform} credit account`}
            >
              <ShoppingCart className="size-4" /> Buy
            </Link>
          )}
        </>
      )}
    </motion.article>
  );
}

export function Products({
  catalog,
  fixedProvider,
  eyebrow = "Pricing",
  title,
  sub = "Transparent pricing. Live stock. Instant delivery.",
}: {
  catalog: Catalog;
  fixedProvider?: string;
  eyebrow?: string;
  title?: ReactNode;
  sub?: string;
}) {
  const { products, providers } = catalog;
  const [filter, setFilter] = useState<string>(fixedProvider ?? "all");

  useEffect(() => {
    if (fixedProvider) return;
    const onFilter = (e: Event) => setFilter((e as CustomEvent<string>).detail);
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, [fixedProvider]);

  const list = useMemo(() => (filter === "all" ? products : products.filter((p) => p.provider === filter)), [filter, products]);
  const tabs = [{ id: "all", label: "All" }, ...providers.filter((p) => !p.comingSoon).map((p) => ({ id: p.id, label: p.short }))];
  const maxStock = Math.max(10, ...products.map((p) => p.stock));

  return (
    <section id="products" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-80 max-w-3xl rounded-full bg-teal/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow={eyebrow}
          title={
            title ?? (
              <>
                Credit packs that <span className="text-gradient">pay for themselves</span>
              </>
            )
          }
          sub={sub}
        />

        {!fixedProvider && (
          <div className="-mx-5 mt-10 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="mx-auto flex w-max gap-1 rounded-2xl border border-white/10 bg-white/[0.02] p-1" role="tablist" aria-label="Filter credits by platform">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={filter === t.id}
                  onClick={() => setFilter(t.id)}
                  className={`relative rounded-xl px-4 py-2 text-sm transition ${filter === t.id ? "text-ink" : "text-white/60 hover:text-white"}`}
                >
                  {filter === t.id && <motion.span layoutId="tab" className="absolute inset-0 rounded-xl bg-lime" transition={{ type: "spring", duration: 0.5 }} />}
                  <span className="relative font-medium">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <motion.div layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} prov={providers.find((x) => x.id === p.provider)} maxStock={maxStock} />
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="mt-10 text-center text-white/60">No credit packs here yet — check back soon.</p>}
      </div>
    </section>
  );
}
