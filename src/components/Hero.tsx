"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Catalog } from "@/lib/data";
import { ProviderIcon } from "./ProviderIcon";
import { OrbitVisual } from "./OrbitVisual";
import { Counter } from "./Counter";

const rotating = ["AWS", "Azure", "Google Cloud", "OpenAI"];

// Entrance animations are CSS (.hero-fade / .hero-slide in globals.css) so the hero paints fully
// on first render instead of waiting for JS — the headline is the LCP element.
const step = (i: number) => ({ ["--i" as string]: i });

export function Hero({ catalog }: { catalog: Catalog }) {
  const { providers, products } = catalog;
  const stats = [
    { value: 10000, prefix: "", suffix: "+", label: "Orders delivered" },
    { value: products.length, prefix: "", suffix: "", label: "Credit packs" },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % rotating.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      {/* Aurora background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="aurora-a absolute -top-40 left-1/2 h-[520px] w-[900px] rounded-full bg-teal/20 blur-[120px] will-change-transform" />
        <div className="aurora-b absolute top-40 -right-40 h-[420px] w-[420px] rounded-full bg-lime/15 blur-[110px] will-change-transform" />
        <div className="aurora-c absolute bottom-0 -left-40 h-[380px] w-[380px] rounded-full bg-sky/15 blur-[110px] will-change-transform" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div>
          <a
            href="#credits"
            style={step(0)}
            className="hero-fade inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-3.5 pl-1.5 text-xs text-white/70 sm:text-sm"
          >
            <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[11px] font-semibold text-lime">NEW</span>
            MongoDB credits now live · Claude coming soon
          </a>

          <h1
            style={step(1)}
            className="hero-slide font-display mt-6 text-[2.6rem] leading-[1.02] font-bold tracking-tight text-white sm:text-6xl lg:text-[4.4rem]"
          >
            <span className="sr-only">Buy AWS, Azure, Google Cloud, OpenAI &amp; MongoDB credits</span>
            <span aria-hidden>Power your stack with</span>
            <span aria-hidden className="relative mt-1 block h-[1.12em] overflow-hidden">
              {/* initial={false}: the first word is visible in the server HTML (no wait for hydration) */}
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={rotating[idx]}
                  initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient absolute left-0"
                >
                  {rotating[idx]}
                </m.span>
              </AnimatePresence>
            </span>
            <span aria-hidden>credits.</span>
          </h1>

          <p style={step(2)} className="hero-slide mt-6 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg"
          >
            Ready-to-use AWS, Azure, Google Cloud, OpenAI &amp; MongoDB credit accounts from $1K to $100K — at up to{" "}
            <span className="text-white">60% off</span>. DM to buy, delivered in minutes.
          </p>

          <div style={step(3)} className="hero-fade mt-7 flex flex-wrap gap-2">
            {providers.map((p) => (
              <Link
                key={p.id}
                href={`/credits/${p.id}`}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition hover:border-white/30 ${
                  p.comingSoon ? "border-dashed border-white/15 text-white/60" : "border-white/10 bg-white/[0.03] text-white/85"
                }`}
              >
                <ProviderIcon id={p.id} color={p.color} className="size-4" />
                {p.short}
                {p.comingSoon && (
                  <span className="rounded-full bg-[#ff8a5c]/15 px-1.5 py-px text-[10px] font-semibold tracking-wide text-[#ff8a5c] uppercase">
                    Soon
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div style={step(4)} className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-lime px-7 py-4 font-semibold text-ink transition hover:shadow-[0_0_50px_-6px_var(--lime)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Browse credits
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Link>
            <a
              href="#how"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/[0.03] px-7 py-4 font-medium text-white transition hover:border-white/25 hover:bg-white/[0.06]"
            >
              How it works
            </a>
          </div>

          <div
            style={step(5)}
            className="hero-fade mt-12 grid max-w-md grid-cols-2 gap-x-6 gap-y-6 border-t border-white/8 pt-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs tracking-wide text-white/60 uppercase">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-white/50">
            <ShieldCheck className="size-4 text-teal" /> Order in one Telegram chat
          </div>
        </div>

        <div className="hero-fade" style={step(3)}>
          <OrbitVisual />
        </div>
      </div>
    </section>
  );
}
