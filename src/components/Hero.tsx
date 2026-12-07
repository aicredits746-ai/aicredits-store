"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Catalog } from "@/lib/data";
import { ProviderIcon } from "./ProviderIcon";
import { OrbitVisual } from "./OrbitVisual";
import { Counter } from "./Counter";

const rotating = ["AWS", "Azure", "Google Cloud", "OpenAI"];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
};
// Headline + intro stay fully opaque from the first paint (good LCP), they only slide in.
const rise = {
  hidden: { opacity: 1, y: 18 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
};

export function Hero({ catalog }: { catalog: Catalog }) {
  const { providers, products } = catalog;
  const stats = [
    { value: 10000, prefix: "", suffix: "+", label: "Orders delivered" },
    { value: products.length, prefix: "", suffix: "", label: "Credit packs" },
    { value: 8, prefix: "≤", suffix: "h", label: "Delivery time" },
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
        <motion.div
          className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-teal/20 blur-[120px]"
          animate={{ x: ["-55%", "-45%", "-55%"], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 -right-40 h-[420px] w-[420px] rounded-full bg-lime/15 blur-[110px]"
          animate={{ y: [0, 60, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 -left-40 h-[380px] w-[380px] rounded-full bg-sky/15 blur-[110px]"
          animate={{ y: [0, -50, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div>
          <motion.a
            href="#credits"
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-3.5 pl-1.5 text-xs text-white/70 sm:text-sm"
          >
            <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[11px] font-semibold text-lime">NEW</span>
            OpenAI credits now live · Claude coming soon
          </motion.a>

          <motion.h1
            custom={1}
            variants={rise}
            initial="hidden"
            animate="show"
            className="font-display mt-6 text-[2.6rem] leading-[1.02] font-bold tracking-tight text-white sm:text-6xl lg:text-[4.4rem]"
          >
            <span className="sr-only">Buy AWS, Azure, Google Cloud, OpenAI &amp; MongoDB credits</span>
            <span aria-hidden>Power your stack with</span>
            <span aria-hidden className="relative mt-1 block h-[1.12em] overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={rotating[idx]}
                  initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="text-gradient absolute left-0"
                >
                  {rotating[idx]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span aria-hidden>credits.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg"
          >
            Ready-to-use AWS, Azure, Google Cloud, OpenAI &amp; MongoDB credit accounts — from $1K to $100K, at up to{" "}
            <span className="text-white">40% off</span>. Pay with crypto, delivered to your inbox in minutes.
          </motion.p>

          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show" className="mt-7 flex flex-wrap gap-2">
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
          </motion.div>

          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-9 flex flex-col gap-3 sm:flex-row">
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
          </motion.div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/8 pt-8 sm:grid-cols-3"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <Counter to={s.value} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs tracking-wide text-white/60 uppercase">{s.label}</div>
              </div>
            ))}
          </motion.div>
          <div className="mt-6 flex items-center gap-2 text-sm text-white/50">
            <ShieldCheck className="size-4 text-teal" /> Pay with crypto
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <OrbitVisual />
        </motion.div>
      </div>
    </section>
  );
}
