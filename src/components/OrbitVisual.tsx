"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Zap } from "lucide-react";
import { ProviderIcon } from "./ProviderIcon";

const outer: string[] = ["aws", "gcp", "azure", "openai", "mongodb"];

const feed = [
  { who: "Startup in Berlin", what: "$5,000 AWS credits", id: "aws" as string },
  { who: "ML team in Bengaluru", what: "$500 OpenAI credits", id: "openai" as string },
  { who: "Agency in Austin", what: "$1,000 GCP credits", id: "gcp" as string },
  { who: "SaaS in Singapore", what: "$25,000 Azure credits", id: "azure" as string },
  { who: "App studio in Lisbon", what: "$5,000 MongoDB credits", id: "mongodb" as string },
];

function Ring({
  size,
  duration,
  reverse,
  items,
  dim,
}: {
  size: string;
  duration: number;
  reverse?: boolean;
  items: string[];
  dim?: boolean;
}) {
  const dir = reverse ? -360 : 360;
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 rounded-full border border-white/10"
      style={{ width: size, height: size, x: "-50%", y: "-50%" }}
      animate={{ rotate: dir }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {items.map((id, i) => {
        const rad = ((360 / items.length) * i - 90) * (Math.PI / 180);
        return (
          <div
            key={id}
            className="absolute"
            style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}
          >
            <motion.div
              animate={{ rotate: -dir }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
              className={`glass relative -mt-6 -ml-6 grid size-12 place-items-center rounded-2xl sm:-mt-7 sm:-ml-7 sm:size-14 ${
                dim ? "border-dashed" : ""
              }`}
            >
              <ProviderIcon id={id} className="size-6 sm:size-7" />
              {dim && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#ff8a5c] px-1.5 text-[9px] font-bold text-ink">SOON</span>
              )}
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

export function OrbitVisual() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % feed.length), 3200);
    return () => clearInterval(t);
  }, []);
  const item = feed[i];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[480px]">
      {/* glow */}
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-lime/30 via-teal/25 to-sky/25 blur-3xl" />

      {/* dashed guide */}
      <div className="absolute inset-[4%] rounded-full border border-dashed border-white/[0.06]" />

      <Ring size="88%" duration={40} items={outer} />
      <Ring size="52%" duration={26} reverse items={["claude"]} dim />

      {/* core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="ring-glow glass relative grid size-24 place-items-center rounded-[28px] sm:size-32"
        >
          <div className="text-center">
            <Zap className="mx-auto size-6 text-lime sm:size-8" fill="currentColor" />
            <div className="font-display mt-1 text-[11px] font-semibold tracking-widest text-white/70 uppercase sm:text-xs">
              Instant
            </div>
          </div>
        </motion.div>
      </div>

      {/* live feed toast */}
      <div className="absolute z-10 -bottom-4 left-1/2 w-[92%] -translate-x-1/2 sm:bottom-2 sm:w-auto sm:min-w-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)]"
          >
            <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/5">
              <ProviderIcon id={item.id} className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-white">{item.what}</div>
              <div className="truncate text-xs text-white/50">{item.who} · just now</div>
            </div>
            <CheckCircle2 className="size-5 shrink-0 text-teal" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* floating badge */}
      <div className="animate-float glass absolute top-2 -right-1 rounded-xl px-3 py-2 text-xs sm:top-6 sm:right-0">
        <div className="text-white/50">Credits</div>
        <div className="font-display text-base font-bold text-lime">$1K – $100K</div>
      </div>
    </div>
  );
}
