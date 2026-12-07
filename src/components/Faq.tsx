"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs as defaultFaqs } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function Faq({ faqs = defaultFaqs, title = "Questions, answered" }: { faqs?: { q: string; a: string }[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <SectionHeading eyebrow="FAQ" title={title} />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className={`rounded-2xl border transition-colors ${isOpen ? "border-lime/30 bg-white/[0.04]" : "border-white/10 bg-white/[0.015]"}`}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    aria-expanded={isOpen}
                  >
                    <h3 className="font-medium text-white">{f.q}</h3>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10">
                      <Plus className={`size-4 ${isOpen ? "text-lime" : "text-white/60"}`} />
                    </motion.span>
                  </button>
                  {/* Answer is always in the DOM (indexable); only its height animates. */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 leading-relaxed text-white/60 sm:px-6">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
