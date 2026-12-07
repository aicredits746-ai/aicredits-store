"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Calculator, Lock, Send } from "lucide-react";
import { creditValue, productPath, type Product, type Provider } from "@/lib/data";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { ProviderIcon } from "./ProviderIcon";

const presets: Record<string, { label: string; monthly: number }[]> = {
  aws: [
    { label: "Small app (1–2 small instances + DB)", monthly: 150 },
    { label: "Growing SaaS (several services)", monthly: 800 },
    { label: "GPU / AI workloads", monthly: 3000 },
  ],
  azure: [
    { label: "Small app on App Service", monthly: 200 },
    { label: "Azure OpenAI production app", monthly: 2500 },
    { label: "Enterprise workloads", monthly: 8000 },
  ],
  gcp: [
    { label: "Cloud Run API + Cloud SQL", monthly: 120 },
    { label: "BigQuery analytics", monthly: 600 },
    { label: "Vertex AI / GPU training", monthly: 2000 },
  ],
  openai: [
    { label: "Prototype / internal tool", monthly: 50 },
    { label: "Chatbot with steady traffic", monthly: 300 },
    { label: "High-volume AI product", monthly: 1500 },
  ],
  mongodb: [
    { label: "Small M10 cluster", monthly: 60 },
    { label: "Production M30 + backups", monthly: 450 },
    { label: "Multi-region / Vector Search at scale", monthly: 1500 },
  ],
};

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export function CreditCalculator({ providers, products }: { providers: Provider[]; products: Product[] }) {
  const live = providers.filter((p) => !p.comingSoon);
  const [platform, setPlatform] = useState(live[0]?.id ?? "aws");
  const [monthly, setMonthly] = useState(500);
  const [months, setMonths] = useState(12);

  const prov = providers.find((p) => p.id === platform);
  const packs = useMemo(
    () =>
      products
        .filter((p) => p.provider === platform && !p.comingSoon)
        .map((p) => ({ p, credit: creditValue(p) }))
        .sort((a, b) => a.credit - b.credit)
        .map((x) => ({ ...x, covers: monthly > 0 ? x.credit / monthly : Infinity })),
    [products, platform, monthly],
  );
  const need = monthly * months;
  const best = packs.find((x) => x.credit >= need) ?? packs[packs.length - 1];
  const qty = best ? Math.max(1, Math.ceil(need / best.credit)) : 0;
  const lasts = best ? Math.floor((best.credit * qty) / Math.max(monthly, 1)) : 0;

  const message = best
    ? [
        "Hi! I used your credit calculator and would like the exact price for:",
        "",
        `• Platform: ${prov?.name}`,
        `• Pack: ${qty > 1 ? `${qty} × ` : ""}${best.p.credit} credits`,
        `• Est. monthly spend: ${usd(monthly)} for ${months} months (~${usd(need)} total)`,
      ].join("\n")
    : "";
  const telegramHref = `${site.telegram}${site.telegramUser && message ? `?text=${encodeURIComponent(message)}` : ""}`;

  const input = "w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-white outline-none focus:border-lime/50";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="glass space-y-5 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-lime">
          <Calculator className="size-5" />
          <span className="font-semibold">Your usage</span>
        </div>
        <div>
          <label htmlFor="calc-platform" className="mb-1.5 block text-sm text-white/70">Platform</label>
          <select id="calc-platform" value={platform} onChange={(e) => setPlatform(e.target.value)} className={input}>
            {live.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="calc-monthly" className="mb-1.5 block text-sm text-white/70">Estimated monthly spend (USD)</label>
          <input id="calc-monthly" type="number" min={0} step={10} value={monthly} onChange={(e) => setMonthly(Math.max(0, Number(e.target.value)))} className={input} />
          <div className="mt-2 flex flex-wrap gap-2">
            {(presets[platform] ?? []).map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => setMonthly(pr.monthly)}
                className={`rounded-full border px-3 py-1.5 text-xs transition ${monthly === pr.monthly ? "border-lime/50 text-lime" : "border-white/10 text-white/65 hover:text-white"}`}
              >
                {pr.label} · ${pr.monthly}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="calc-months" className="mb-1.5 flex justify-between text-sm text-white/70">
            Months of runway <span className="font-mono text-white">{months}</span>
          </label>
          <input id="calc-months" type="range" min={1} max={24} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full accent-[#c8ff4d]" />
        </div>
        <p className="rounded-2xl bg-white/[0.03] px-4 py-3 text-sm text-white/70">
          You need about <span className="font-semibold text-white">{usd(need)}</span> in credits.
        </p>
      </div>

      <div className="glass rounded-3xl p-6 sm:p-8" aria-live="polite">
        <div className="flex items-center gap-2.5">
          {prov && <ProviderIcon id={prov.id} color={prov.color} className="size-6" />}
          <h2 className="font-display text-xl font-semibold text-white">Recommended</h2>
        </div>
        {best ? (
          <div className="mt-4 rounded-2xl border border-lime/25 bg-lime/[0.06] p-5">
            <div className="font-display text-3xl font-bold text-white">
              {qty > 1 && <span className="text-lime">{qty} × </span>}
              {best.p.credit} <span className="text-lg font-semibold text-white/70">{prov?.short}</span>
            </div>
            <p className="mt-1 text-sm text-white/70">Covers about {lasts} months at {usd(monthly)}/month.</p>

            <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/10 bg-ink/60 p-4">
              <Lock className="mt-0.5 size-4 shrink-0 text-lime" />
              <p className="text-sm text-white/75">
                <span className="font-semibold text-white">Want the exact price?</span> DM us on Telegram — your calculation is pre-filled and we’ll reply with
                today’s best price.
              </p>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={telegramHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => track("generate_lead", { method: "calculator", platform, pack: best.p.id, quantity: qty })}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:shadow-[0_0_40px_-8px_var(--lime)]"
              >
                <Send className="size-4" /> DM for exact price
              </a>
              <Link
                href={productPath(best.p)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/12 px-5 py-3 text-sm font-semibold text-white hover:border-white/25"
              >
                View pack <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-white/60">No packs available for this platform right now — message us for a custom amount.</p>
        )}
        <table className="mt-6 w-full text-sm">
          <thead>
            <tr className="text-left text-white/55">
              <th scope="col" className="pb-2 font-medium">Pack</th>
              <th scope="col" className="pb-2 font-medium">Lasts at your usage</th>
              <th scope="col" className="pb-2 font-medium">
                <span className="sr-only">Details</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {packs.map((x) => (
              <tr key={x.p.id} className={`border-t border-white/[0.06] ${best?.p.id === x.p.id ? "text-lime" : ""}`}>
                <td className="py-2.5 font-medium text-white">{x.p.credit}</td>
                <td className="py-2.5 text-white/80">{Number.isFinite(x.covers) ? `${x.covers < 1 ? "<1" : Math.floor(x.covers)} months` : "—"}</td>
                <td className="py-2.5 text-right">
                  <Link href={productPath(x.p)} className="text-white/60 hover:text-lime">View →</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs text-white/50">Estimates only. Actual usage depends on your services and region.</p>
      </div>
    </div>
  );
}
