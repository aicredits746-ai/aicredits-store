"use client";

import * as m from "motion/react-m";
import { MessageCircle, MousePointerClick, Rocket } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const steps = [
  { icon: MousePointerClick, title: "Pick your credits", body: "Choose a provider and the credit amount that fits your workload." },
  { icon: MessageCircle, title: "DM to buy", body: "Send your order on Telegram — we confirm availability and today’s price." },
  { icon: Rocket, title: "Deploy instantly", body: "Credits land in your inbox and dashboard, usually within minutes." },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From checkout to cloud in <span className="text-gradient">3 steps</span>
            </>
          }
        />

        <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connecting line (desktop) */}
          <div className="absolute top-8 right-[16%] left-[16%] hidden h-px bg-white/10 md:block">
            <m.div
              className="h-full bg-gradient-to-r from-lime via-teal to-sky"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
              style={{ originX: 0 }}
            />
          </div>

          {steps.map((s, i) => (
            <Reveal key={s.title} delay={0.15 * i} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <div className="relative shrink-0">
                <div className="ring-glow glass grid size-16 place-items-center rounded-2xl bg-ink">
                  <s.icon className="size-7 text-lime" />
                </div>
                <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-white font-mono text-xs font-bold text-ink">
                  {i + 1}
                </span>
              </div>
              <div className="md:mt-6">
                <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 max-w-xs text-white/55">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
