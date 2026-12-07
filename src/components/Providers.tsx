"use client";

import Link from "next/link";
import { useRef } from "react";
import { useMotionTemplate, useMotionValue } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, Layers, Send, ShoppingCart, Sparkles } from "lucide-react";
import { creditRange, type Catalog, type Provider } from "@/lib/data";
import { tgLink } from "@/lib/site";
import { ProviderIcon } from "./ProviderIcon";
import { Reveal, SectionHeading } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

function GlowCard({ color, dashed, children }: { color: string; dashed?: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const glow = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, ${color}26, transparent 70%)`;

  return (
    <m.div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-300);
        y.set(-300);
      }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      style={{ ["--c" as string]: color }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] border p-6 transition-colors duration-300 sm:p-7 ${
        dashed ? "border-dashed border-white/15 bg-white/[0.015]" : "border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.015] hover:border-[color:var(--c)]/40"
      }`}
    >
      <m.div className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div
        className="absolute inset-x-8 top-0 h-px scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </m.div>
  );
}

function IconTile({ p }: { p: Provider }) {
  return (
    <div
      className="grid size-14 place-items-center rounded-2xl border transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
      style={{ background: `${p.color}14`, borderColor: `${p.color}33` }}
    >
      <ProviderIcon id={p.id} color={p.color} className="size-7" />
    </div>
  );
}

function PlatformCard({ p, count, range }: { p: Provider; count: number; range: string | null }) {
  return (
    <Link href={`/credits/${p.id}`} className="block h-full rounded-[26px] focus-visible:outline-2 focus-visible:outline-lime">
      <GlowCard color={p.color}>
        <div className="flex items-start justify-between">
          <IconTile p={p} />
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/65">
            <Layers className="size-3.5" />
            {count} credit {count === 1 ? "pack" : "packs"}
          </span>
        </div>

        <h3 className="font-display mt-6 text-xl font-semibold text-white sm:text-[22px]">{p.short} Credits</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-white/50 sm:text-[15px]">{p.description}</p>

        <div className="mt-auto pt-8">
          <div className="font-mono text-[11px] tracking-[0.2em] text-white/60 uppercase">Credits</div>
          <div className="font-display mt-1 text-2xl font-bold whitespace-nowrap text-white sm:text-3xl">{range ?? "—"}</div>
          {/* Whole card links to the platform page; this is its visible call to action. */}
          <span
            className="mt-5 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-ink transition group-hover:shadow-[0_0_36px_-8px_var(--c)]"
            style={{ background: p.color }}
          >
            <ShoppingCart className="size-4" /> Buy now
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </GlowCard>
    </Link>
  );
}

function ComingSoonCard({ p }: { p: Provider }) {
  return (
    <GlowCard color={p.color} dashed>
      <div className="flex items-start justify-between">
        <IconTile p={p} />
        <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide uppercase" style={{ background: `${p.color}1f`, color: p.color }}>
          <Sparkles className="size-3.5" /> Coming soon
        </span>
      </div>
      <h3 className="font-display mt-6 text-xl font-semibold text-white sm:text-[22px]">
        <Link href={`/credits/${p.id}`} className="hover:underline">
          {p.short} Credits
        </Link>
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-white/50 sm:text-[15px]">{p.description}</p>
      <div className="mt-auto pt-8">
        <WaitlistForm provider={p.id} color={p.color} />
      </div>
    </GlowCard>
  );
}

const bulkPerks = ["Custom credit amounts", "Volume pricing", "Dedicated account manager", "Mix platforms in one order"];

/** Full-width bulk / custom banner under the platform grid. */
function BulkBand() {
  return (
    <Reveal className="ring-glow relative mt-5 overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 lg:mt-6">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -bottom-40 left-1/4 h-72 w-[640px] rounded-full bg-gradient-to-r from-lime/25 via-teal/25 to-sky/25 blur-[100px]" />
      </div>
      <div className="relative flex flex-col gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl border border-lime/25 bg-lime/10">
            <Send className="size-6 text-lime" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Need <span className="text-gradient">bulk or custom</span> credits?
            </h3>
            <p className="mt-2.5 max-w-xl text-white/60 sm:text-lg">
              Agencies and teams get custom amounts and volume pricing across every platform — just tell us what you need.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {bulkPerks.map((perk) => (
                <li key={perk} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/75 sm:text-sm">
                  <Sparkles className="size-3.5 text-lime" aria-hidden /> {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href={tgLink("Hi! I'd like a quote for a bulk / custom credit order.")}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-lime px-7 py-4 font-semibold text-ink transition hover:shadow-[0_0_50px_-6px_var(--lime)]"
          >
            <Send className="size-4" /> Get a bulk quote
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-7 py-4 font-medium text-white transition hover:bg-white/5"
          >
            Talk to us
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

export function Providers({ catalog }: { catalog: Catalog }) {
  const total = catalog.products.length;

  return (
    <section id="credits" className="relative scroll-mt-24 overflow-x-clip py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute top-40 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-sky/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Credits"
          title={
            <>
              Credits for every major <span className="text-gradient">cloud &amp; AI platform</span>
            </>
          }
          sub="Choose a platform, pick your credit amount, and get a ready-to-use credit account in minutes."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {catalog.providers.map((p, i) => {
            const items = catalog.products.filter((x) => x.provider === p.id && !x.comingSoon);
            const range = creditRange(items);
            return (
              <Reveal key={p.id} delay={i * 0.07} className="h-full">
                {p.comingSoon ? <ComingSoonCard p={p} /> : <PlatformCard p={p} count={items.length} range={range} />}
              </Reveal>
            );
          })}
        </div>

        <BulkBand />

        <Reveal className="mt-10 flex justify-center">
          <Link
            href="/products"
            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-4 font-medium text-white/75 transition hover:border-lime/40 hover:text-white"
          >
            View all {total} credit packs
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
