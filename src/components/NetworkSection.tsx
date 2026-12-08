"use client";

import Link from "next/link";
import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight } from "lucide-react";
import type { Provider } from "@/lib/data";
import { ProviderIcon } from "./ProviderIcon";
import { Logo } from "./Logo";

/** Where each platform node sits on desktop (% of the section) + the service shown under it. */
const layout: Record<string, { x: number; y: number; service: string }> = {
  aws: { x: 12, y: 20, service: "EC2 · Bedrock" },
  mongodb: { x: 6, y: 54, service: "Atlas · Vector" },
  azure: { x: 18, y: 84, service: "VMs · OpenAI" },
  gcp: { x: 87, y: 18, service: "GKE · Vertex" },
  openai: { x: 93, y: 52, service: "GPT · Realtime" },
  claude: { x: 82, y: 84, service: "Coming soon" },
};
const HUB = { x: 50, y: 50 };

function Node({ p, i, still }: { p: Provider; i: number; still: boolean }) {
  const pos = layout[p.id];
  if (!pos) return null;
  return (
    <m.div
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 160, damping: 16 }}
    >
      <m.div animate={still ? undefined : { y: [0, -8, 0] }} transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}>
        <Link href={`/credits/${p.id}`} className="group flex flex-col items-center gap-2.5">
          <span className="relative grid size-16 place-items-center">
            {/* pulsing halo */}
            <m.span
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${p.color}55` }}
              animate={still ? undefined : { scale: [1, 1.5], opacity: [0.7, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35, ease: "easeOut" }}
            />
            <span
              className={`relative grid size-14 place-items-center rounded-full border bg-ink-2/80 transition duration-300 group-hover:scale-110 ${p.comingSoon ? "border-dashed" : ""}`}
              style={{ background: `${p.color}14`, borderColor: `${p.color}55`, boxShadow: `0 0 32px -6px ${p.color}66` }}
            >
              <ProviderIcon id={p.id} color={p.color} className="size-7" />
            </span>
          </span>
          <span className="text-center leading-tight">
            <span className="block text-sm font-semibold text-white/85 group-hover:text-white">{p.short}</span>
            <span className="block text-xs text-white/50">{pos.service}</span>
          </span>
        </Link>
      </m.div>
    </m.div>
  );
}

export function NetworkSection({ providers }: { providers: Provider[] }) {
  const ref = useRef<HTMLElement>(null);
  const onScreen = useInView(ref, { margin: "100px" });
  // Looping animations only run while visible (and never with reduced motion) — saves GPU/battery on phones.
  const reduce = useReducedMotion() || !onScreen;
  const nodes = providers.filter((p) => layout[p.id]);
  const live = providers.filter((p) => !p.comingSoon).length;

  return (
    <section ref={ref} aria-labelledby="network-title" className="relative overflow-hidden border-y border-white/[0.06] bg-ink-2/40">
      {/* grid + glow */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="relative md:h-[640px]">
          {/* connection lines (desktop) */}
          <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox="0 0 100 100" preserveAspectRatio="none">
            {nodes.map((p, i) => {
              const n = layout[p.id];
              const d = `M ${n.x} ${n.y} L ${HUB.x} ${HUB.y}`;
              return (
                <g key={p.id}>
                  <path d={d} stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" fill="none" />
                  {!reduce && !p.comingSoon && (
                    <m.path
                      d={d}
                      stroke={p.color}
                      strokeWidth="2"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      fill="none"
                      pathLength={1}
                      strokeDasharray="0.06 0.94"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: -1 }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "linear", delay: i * 0.45 }}
                      style={{ filter: `drop-shadow(0 0 4px ${p.color})` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* hub behind the copy (desktop) */}
          <div aria-hidden className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            {[0, 1, 2].map((r) => (
              <m.span
                key={r}
                className="absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal/20"
                animate={reduce ? undefined : { scale: [0.6, 2.4], opacity: [0.5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, delay: r * 1.5, ease: "easeOut" }}
              />
            ))}
          </div>

          {/* platform nodes (desktop) */}
          <div className="hidden md:block">
            {nodes.map((p, i) => (
              <Node key={p.id} p={p} i={i} still={reduce} />
            ))}
          </div>

          {/* copy */}
          <div className="relative z-20 flex flex-col items-center py-20 text-center md:absolute md:inset-x-0 md:top-1/2 md:-translate-y-1/2 md:py-0">
            <m.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/[0.06] px-4 py-1.5 text-xs text-teal sm:text-sm"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-teal" />
              </span>
              Global credit network
            </m.div>

            <m.h2
              id="network-title"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              One shop.
              <br />
              <span className="text-gradient">Every cloud &amp; AI.</span>
            </m.h2>

            <m.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-5 max-w-xl text-white/60 sm:text-lg"
            >
              Ready-to-use credit accounts for {live} major cloud, AI and database platforms — from $1K to $100K, ordered in one chat and
              delivered in minutes.
            </m.p>

            {/* platform chips (mobile) */}
            <div className="mt-8 flex flex-wrap justify-center gap-2 md:hidden">
              {providers.map((p) => (
                <Link
                  key={p.id}
                  href={`/credits/${p.id}`}
                  className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm text-white/80 ${p.comingSoon ? "border-dashed border-white/15" : "border-white/10 bg-white/[0.03]"}`}
                >
                  <ProviderIcon id={p.id} color={p.color} className="size-4" />
                  {p.short}
                </Link>
              ))}
            </div>

            <m.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-lime px-7 py-4 font-semibold text-ink transition hover:shadow-[0_0_50px_-6px_var(--lime)]"
              >
                Browse credits <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/credits"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/[0.03] px-7 py-4 font-medium text-white transition hover:border-white/25"
              >
                Explore platforms
              </Link>
            </m.div>

            <div aria-hidden className="mt-10 hidden opacity-60 md:block">
              <Logo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
