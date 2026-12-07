"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <div className="font-mono text-xs tracking-[0.25em] text-lime uppercase">{eyebrow}</div>
      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-white/55 sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
