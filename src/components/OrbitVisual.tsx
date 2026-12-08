"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, useInView } from "motion/react";
import * as m from "motion/react-m";
import { CheckCircle2, Zap } from "lucide-react";
import { ProviderIcon } from "./ProviderIcon";

const colors: Record<string, string> = {
  aws: "#ffb547",
  gcp: "#3ec5ff",
  azure: "#4d8bff",
  openai: "#2ee6b8",
  mongodb: "#00ed64",
  claude: "#ff8a5c",
};
const names: Record<string, string> = {
  aws: "AWS credits",
  gcp: "Google Cloud credits",
  azure: "Azure credits",
  openai: "OpenAI credits",
  mongodb: "MongoDB Atlas credits",
  claude: "Claude credits (coming soon)",
};

const outer = ["aws", "gcp", "azure", "openai", "mongodb"];

const FEED_MS = 3200;
const feed = [
  { who: "Startup in Berlin", what: "$5,000 AWS credits", id: "aws" },
  { who: "ML team in Bengaluru", what: "$500 OpenAI credits", id: "openai" },
  { who: "Agency in Austin", what: "$1,000 GCP credits", id: "gcp" },
  { who: "SaaS in Singapore", what: "$25,000 Azure credits", id: "azure" },
  { who: "App studio in Lisbon", what: "$5,000 MongoDB credits", id: "mongodb" },
];

/**
 * A rotating ring of platforms. Rotation is CSS (`orbit-spin`); each icon counter-rotates so it stays upright.
 * Spokes link every platform to the core; the platform of the latest "order" lights up and gets a fresh beam.
 */
function Ring({ size, duration, reverse, items, dim, active }: { size: string; duration: number; reverse?: boolean; items: string[]; dim?: boolean; active?: string }) {
  const spin = { animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" } as const;
  const counter = { animationDuration: `${duration}s`, animationDirection: reverse ? "normal" : "reverse" } as const;
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: size, height: size }}>
      <div className="orbit-spin absolute inset-0 rounded-full border border-white/10" style={spin}>
        {/* spokes + beams (rotate with the ring) */}
        {items.map((id, i) => {
          const angle = (360 / items.length) * i - 90;
          const on = active === id;
          const c = colors[id];
          return (
            <div
              key={`spoke-${id}`}
              aria-hidden
              className="absolute top-1/2 left-1/2 h-px w-1/2 origin-left transition-opacity duration-700"
              style={{
                transform: `rotate(${angle}deg)`,
                background: dim
                  ? `repeating-linear-gradient(90deg, ${c}40 0 4px, transparent 4px 9px)`
                  : `linear-gradient(90deg, transparent 18%, ${c}${on ? "aa" : "33"})`,
                ["--c" as string]: c,
              }}
            >
              {!dim && <span key={on ? `on-${active}` : "idle"} className="orbit-beam" style={{ animationDelay: on ? "0s" : `${i * 0.55}s`, opacity: on ? 1 : 0.45 }} />}
            </div>
          );
        })}

        {/* little satellites riding the track */}
        {!dim &&
          [36, 180, 252].map((a) => (
            <span
              key={a}
              aria-hidden
              className="absolute size-1.5 rounded-full bg-white/60 shadow-[0_0_8px_rgba(255,255,255,.7)]"
              style={{ left: `${50 + 50 * Math.cos((a * Math.PI) / 180)}%`, top: `${50 + 50 * Math.sin((a * Math.PI) / 180)}%`, transform: "translate(-50%,-50%)" }}
            />
          ))}

        {/* platform tiles */}
        {items.map((id, i) => {
          const rad = ((360 / items.length) * i - 90) * (Math.PI / 180);
          const on = active === id;
          const c = colors[id];
          return (
            <div key={id} className="absolute" style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}>
              <div className="orbit-spin -mt-6 -ml-6 sm:-mt-7 sm:-ml-7" style={counter}>
                <Link
                  href={`/credits/${id}`}
                  title={names[id]}
                  className={`glass relative grid size-12 place-items-center rounded-2xl transition duration-500 hover:scale-110 sm:size-14 ${dim ? "border-dashed" : ""} ${on ? "scale-110" : ""}`}
                  style={{
                    background: `linear-gradient(145deg, ${c}${on ? "2e" : "14"}, rgba(255,255,255,0.02))`,
                    borderColor: `${c}${on ? "88" : "33"}`,
                    boxShadow: on ? `0 0 44px -6px ${c}, inset 0 0 18px -8px ${c}` : `0 10px 30px -14px ${c}aa`,
                  }}
                >
                  {on && <span aria-hidden className="absolute inset-0 animate-ping rounded-2xl border [animation-iteration-count:2]" style={{ borderColor: `${c}99` }} />}
                  <span className="sr-only">{names[id]}</span>
                  <ProviderIcon id={id} className="size-6 sm:size-7" />
                  {dim && <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#ff8a5c] px-1.5 text-[9px] font-bold text-ink">SOON</span>}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function OrbitVisual() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref, { margin: "100px" });
  useEffect(() => {
    if (!onScreen) return; // no feed updates while scrolled away
    const t = setInterval(() => setI((v) => (v + 1) % feed.length), FEED_MS);
    return () => clearInterval(t);
  }, [onScreen]);
  const item = feed[i];
  const c = colors[item.id];

  return (
    <div ref={ref} className={`relative mx-auto w-full max-w-[340px] sm:max-w-[480px] ${onScreen ? "" : "anim-paused"}`}>
      <div className="relative aspect-square">
        {/* glow — tints toward the platform of the latest order */}
        <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-lime/25 via-teal/20 to-sky/20 blur-3xl" />
        <div aria-hidden className="absolute inset-[30%] rounded-full opacity-20 blur-3xl transition-colors duration-1000" style={{ background: c }} />

        {/* dashed guide + comet */}
        <div className="absolute inset-[4%] rounded-full border border-dashed border-white/[0.06]" />
        <div aria-hidden className="orbit-comet inset-[4%]" />

        {/* ripples from the core */}
        <div aria-hidden className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 sm:size-32">
          {[0, 1.5, 3].map((d) => (
            <span key={d} className="core-ripple absolute inset-0 rounded-full border border-lime/15" style={{ animationDelay: `${d}s` }} />
          ))}
        </div>

        <Ring size="88%" duration={44} items={outer} active={item.id} />
        <Ring size="52%" duration={28} reverse items={["claude"]} dim />

        {/* core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="core-breathe ring-glow glass relative grid size-24 place-items-center rounded-[28px] sm:size-32">
            <div className="text-center">
              <Zap className="mx-auto size-6 text-lime drop-shadow-[0_0_10px_rgba(200,255,77,.7)] sm:size-8" fill="currentColor" />
              <div className="font-display mt-1 text-[11px] font-semibold tracking-widest text-white/75 uppercase sm:text-xs">Instant</div>
              <div className="mt-0.5 hidden text-[10px] text-white/45 sm:block">delivery</div>
            </div>
          </div>
        </div>

        {/* floating badge */}
        <div className="animate-float glass absolute -top-4 -right-12 z-10 hidden rounded-xl px-3 py-2 text-xs sm:block">
          <div className="text-white/50">You save</div>
          <div className="font-display text-base font-bold text-lime">up to 60%</div>
        </div>
      </div>

      {/* live order feed — sits below the orbit so it never covers a platform */}
      <div className="relative z-10 mx-auto mt-3 w-[92%] sm:w-[340px]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={i}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="glass relative overflow-hidden rounded-2xl px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)]"
            style={{ borderColor: `${c}40` }}
          >
            <div className="flex items-center gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-xl" style={{ background: `${c}1a` }}>
                <ProviderIcon id={item.id} className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-white">{item.what}</div>
                <div className="truncate text-xs text-white/50">{item.who} · just now</div>
              </div>
              <CheckCircle2 className="size-5 shrink-0" style={{ color: c }} />
            </div>
            {/* time until the next order */}
            <span
              aria-hidden
              className="absolute bottom-0 left-0 h-0.5 w-full origin-left"
              style={{ background: `linear-gradient(90deg, transparent, ${c})`, animation: `toast-progress ${FEED_MS}ms linear both` }}
            />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
