import Link from "next/link";
import { ArrowRight, HandCoins, Send } from "lucide-react";
import { Reveal } from "./Reveal";
import { TelegramLink } from "./LeadForms";
import { sellSteps } from "@/lib/sell";

/** Home / platform pages: "We buy credits too" band linking to /sell. */
export function SellBand({ platform }: { platform?: string }) {
  const what = platform ? `${platform} credits` : "credits";
  return (
    <section id="sell" className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 p-6 sm:p-10 lg:p-12">
        <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-amber/20 glow" />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-xs font-semibold text-amber">
              <HandCoins className="size-3.5" /> We buy credits too
            </div>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Got unused {what}? <span className="text-gradient">Sell them to us.</span>
            </h2>
            <p className="mt-4 max-w-lg text-white/60">
              Credits expiring before you can use them? We buy AWS, Azure, Google Cloud, OpenAI and MongoDB credits and credit accounts. Get an
              offer within 2 hours and get paid fast.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/sell" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-lime px-6 py-3.5 font-semibold text-ink transition hover:shadow-[0_0_50px_-6px_var(--lime)]">
                Sell your credits <ArrowRight className="size-4" />
              </Link>
              <TelegramLink
                label="sell_band"
                message={`Hi! I'd like to sell my ${what}.\n• Credit balance: \n• Expiry date: `}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-6 py-3.5 font-medium text-white transition hover:bg-white/5"
              >
                <Send className="size-4" /> DM to sell
              </TelegramLink>
            </div>
          </div>
          <ol className="space-y-3">
            {sellSteps.map((s, i) => (
              <li key={s.t} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber/10 font-mono text-sm text-amber">{i + 1}</span>
                <div>
                  <div className="font-medium text-white">{s.t}</div>
                  <div className="mt-0.5 text-sm text-white/55">{s.d}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
