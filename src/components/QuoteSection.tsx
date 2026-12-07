import { Building2, Clock3, Percent } from "lucide-react";
import { QuoteForm } from "./LeadForms";
import { Reveal } from "./Reveal";

export function QuoteSection({ platforms, defaultPlatform }: { platforms: { id: string; short: string }[]; defaultPlatform?: string }) {
  return (
    <section id="quote" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <div className="font-mono text-xs tracking-[0.25em] text-lime uppercase">Bulk &amp; custom</div>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Need more credits? <span className="text-gradient">Get a custom quote.</span>
          </h2>
          <p className="mt-4 text-white/55 sm:text-lg">
            Buying multiple accounts or need a credit amount we don’t list? Tell us what you need and we’ll send volume pricing.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              { icon: Percent, t: "Volume pricing", d: "Better rates when you buy several accounts." },
              { icon: Building2, t: "Custom amounts", d: "Credit amounts beyond our standard packs." },
              { icon: Clock3, t: "Fast response", d: "A real person replies within a few hours." },
            ].map((x) => (
              <li key={x.t} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-lime/10">
                  <x.icon className="size-5 text-lime" />
                </span>
                <span>
                  <span className="block font-semibold text-white">{x.t}</span>
                  <span className="text-sm text-white/50">{x.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="ring-glow glass rounded-3xl p-6 sm:p-8">
            <QuoteForm platforms={platforms} defaultPlatform={defaultPlatform} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
