"use client";

import { useRef } from "react";
import { useMotionTemplate, useMotionValue } from "motion/react";
import * as m from "motion/react-m";
import { MessageCircle, Clock, Headphones, RefreshCcw, Tags, Users } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const features = [
  { icon: Clock, title: "Delivered in minutes", body: "Automated fulfilment. Most orders arrive before your coffee does." },
  { icon: RefreshCcw, title: "Replacement guarantee", body: "Something not right? We replace it or refund you. Simple." },
  { icon: Tags, title: "Up to 60% off", body: "Get more compute and AI usage for far less than paying the provider directly." },
  { icon: MessageCircle, title: "Simple ordering", body: "No sign-up, no carts, no paperwork — just DM us on Telegram with what you need." },
  { icon: Headphones, title: "Replies within 2 hours", body: "Real people on Telegram, every day — not a bot or ticket queue." },
  { icon: Users, title: "Bulk & team plans", body: "Custom amounts and pricing for agencies and growing teams." },
];

function SpotlightCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(200,255,77,0.12), transparent 70%)`;

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-200);
        y.set(-200);
      }}
      className="glass relative h-full overflow-hidden rounded-3xl p-6 sm:p-7"
    >
      <m.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative">{children}</div>
    </div>
  );
}

export function Features() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Why us"
          title={
            <>
              Built for builders who <span className="text-gradient">ship fast</span>
            </>
          }
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <SpotlightCard>
                <div className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-lime/20 to-teal/10">
                  <f.icon className="size-5 text-lime" />
                </div>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
