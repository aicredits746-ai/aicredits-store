"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { MessageCircle, Send, ShoppingCart, Sparkles } from "lucide-react";
import { tgLink } from "@/lib/site";
import { track } from "@/lib/analytics";
import { isCreditPack, productName, productPath, type Catalog, type Product, type Provider } from "@/lib/data";
import { ProviderIcon } from "./ProviderIcon";
import { SectionHeading, useReveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export const FILTER_EVENT = "catalog:filter";

export function ProductCard({ p, prov }: { p: Product; prov?: Provider }) {
  const soldOut = !p.comingSoon && !p.inStock;
  const name = productName(p, prov?.short ?? p.provider.toUpperCase());
  const dmHref = tgLink(`Hi! I'm interested in the ${name}. What's today's price?`);
  const platform = prov?.short ?? p.provider.toUpperCase();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, 0, "pop-sm");

  return (
    <m.article
      ref={ref}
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
            <span className="sr-only"> {isCreditPack(p) ? `${platform} credits` : p.title}</span>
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
          <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <span className="flex items-center gap-2 text-sm text-white/70">
              <MessageCircle className="size-4 text-lime" /> Price on request
            </span>
            <span className={`flex items-center gap-1.5 text-xs font-medium ${soldOut ? "text-white/50" : "text-teal"}`}>
              <span className={`size-1.5 rounded-full ${soldOut ? "bg-white/40" : "animate-pulse bg-teal"}`} />
              {soldOut ? "Restocking" : "Available"}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2">
            <Link
              href={productPath(p)}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm font-semibold text-white transition group-hover:border-lime group-hover:bg-lime group-hover:text-ink"
              aria-label={`Buy ${name}`}
            >
              <ShoppingCart className="size-4" /> Buy
            </Link>
            <a
              href={dmHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("generate_lead", { method: "card_dm", item: p.id })}
              className="flex items-center justify-center gap-2 rounded-xl border border-teal/30 bg-teal/10 py-3 text-sm font-semibold text-teal transition hover:border-teal hover:bg-teal hover:text-ink"
              aria-label={`DM us on Telegram about the ${name}`}
            >
              <Send className="size-4" /> DM
            </a>
          </div>
        </>
      )}
    </m.article>
  );
}

export function Products({
  catalog,
  fixedProvider,
  eyebrow = "Pricing",
  title,
  sub = "From $1K to $100K in credits. DM us for today’s price — instant delivery.",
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

  return (
    <section id="products" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-80 max-w-3xl rounded-full bg-teal/10 glow" />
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
                  {filter === t.id && <m.span layoutId="tab" className="absolute inset-0 rounded-xl bg-lime" transition={{ type: "spring", duration: 0.5 }} />}
                  <span className="relative font-medium">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <m.div layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <ProductCard key={p.id} p={p} prov={providers.find((x) => x.id === p.provider)} />
            ))}
          </AnimatePresence>
        </m.div>
        {list.length === 0 && <p className="mt-10 text-center text-white/60">No credit packs here yet — check back soon.</p>}
      </div>
    </section>
  );
}
