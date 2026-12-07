import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Minus } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { creditValue, productPath } from "@/lib/data";
import { comparisons, profiles } from "@/lib/content";
import { breadcrumbLd, faqLd } from "@/lib/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { JsonLd } from "@/components/JsonLd";
import { ProviderIcon } from "@/components/ProviderIcon";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/Footer";

export const metadata: Metadata = {
  title: "AWS vs Azure vs Google Cloud vs OpenAI Credits — Compare",
  description:
    "Compare AWS, Azure, Google Cloud and OpenAI credit accounts side by side: credit amounts, prices, cost per $1 of credit, AI services and which platform suits your workload.",
  alternates: { canonical: "/compare" },
  openGraph: { title: "Compare AWS, Azure, GCP & OpenAI Credits", url: "/compare" },
};

const faqs = [
  { q: "Which is cheaper: AWS, Azure or Google Cloud credits?", a: "It depends on the pack. Use the cost-per-$1 table on this page — it shows exactly how much you pay for each dollar of credit across every platform and amount." },
  { q: "Which credits are best for AI workloads?", a: "For GPT models directly, OpenAI credits. For GPT inside a cloud environment, Azure (Azure OpenAI Service). For Gemini and data-heavy ML, Google Cloud. For Claude, Llama and other models via one API, AWS Bedrock." },
  { q: "Can I buy credits on more than one platform?", a: "Yes. Many teams run workloads across clouds. Request a bulk quote for a combined order and volume pricing." },
];

export default async function ComparePage() {
  const { providers, products } = await getCatalog();
  const live = providers.filter((p) => !p.comingSoon);
  const rows = products
    .filter((p) => !p.comingSoon && p.price > 0)
    .map((p) => ({ p, prov: providers.find((x) => x.id === p.provider)!, per: p.price / (creditValue(p) || 1) }))
    .sort((a, b) => a.per - b.per);

  const stat = (id: string) => {
    const items = products.filter((p) => p.provider === id);
    const sellable = items.filter((p) => !p.comingSoon);
    return {
      amounts: items.map((p) => p.credit + (p.comingSoon ? " (soon)" : "")).join(", ") || "—",
      from: sellable.length ? `$${Math.min(...sellable.map((p) => p.price)).toLocaleString("en-US")}` : "—",
      max: items.length ? items.map((p) => p.credit).sort((a, b) => (Number(b.replace(/\D/g, "")) || 0) - (Number(a.replace(/\D/g, "")) || 0))[0] : "—",
      validity: [...new Set(items.map((p) => p.validity).filter(Boolean))].join(" / ") || "—",
    };
  };
  const tableRows: [string, (id: string) => React.ReactNode][] = [
    ["Credit amounts", (id) => stat(id).amounts],
    ["Starting price", (id) => stat(id).from],
    ["Largest pack", (id) => stat(id).max],
    ["Validity", (id) => stat(id).validity],
    ["Best for", (id) => profiles[id]?.bestFor ?? "—"],
    ["AI services", (id) => profiles[id]?.ai ?? "—"],
    ["Instant delivery", () => <Check className="mx-auto size-4 text-teal" />],
    ["Pay with USDT", () => <Check className="mx-auto size-4 text-teal" />],
    ["7-day replacement", () => <Check className="mx-auto size-4 text-teal" />],
  ];

  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare" }]), faqLd(faqs)]} />
      <Navbar />
      <main className="relative flex-1 overflow-x-clip pt-28 sm:pt-36">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-96" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white/80" aria-current="page">Compare</span>
          </nav>
          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Compare <span className="text-gradient">cloud &amp; AI credits</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/60 sm:text-lg">
            AWS vs Azure vs Google Cloud vs OpenAI — credit amounts, prices and what each platform is best at, side by side.
          </p>

          {/* Platform comparison table */}
          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold text-white">Platforms side by side</h2>
            <div className="glass mt-6 overflow-x-auto rounded-3xl">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    <th scope="col" className="px-5 py-4 text-left font-medium text-white/60">Feature</th>
                    {live.map((p) => (
                      <th key={p.id} scope="col" className="px-5 py-4 text-center">
                        <Link href={`/credits/${p.id}`} className="inline-flex flex-col items-center gap-2 hover:opacity-80">
                          <ProviderIcon id={p.id} color={p.color} className="size-7" />
                          <span className="font-display font-semibold text-white">{p.short}</span>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map(([label, cell]) => (
                    <tr key={label} className="border-b border-white/[0.05] last:border-0">
                      <th scope="row" className="px-5 py-3.5 text-left font-medium text-white/70">{label}</th>
                      {live.map((p) => (
                        <td key={p.id} className="px-5 py-3.5 text-center text-white/85">{cell(p.id)}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row" className="px-5 py-4"><span className="sr-only">Details</span></th>
                    {live.map((p) => (
                      <td key={p.id} className="px-5 py-4 text-center">
                        <Link href={`/credits/${p.id}`} className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: p.color }}>
                          View <ArrowRight className="size-4" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Cost per $1 */}
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white">Cost per $1 of credit</h2>
            <p className="mt-2 text-white/60">Every pack ranked by how much you pay for each dollar of credit — lower is better.</p>
            <div className="glass mt-6 overflow-x-auto rounded-3xl">
              <table className="w-full min-w-[620px] text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] text-left text-white/60">
                    <th scope="col" className="px-5 py-4 font-medium">Credit pack</th>
                    <th scope="col" className="px-5 py-4 font-medium">Price</th>
                    <th scope="col" className="px-5 py-4 font-medium">Cost per $1</th>
                    <th scope="col" className="px-5 py-4 font-medium">Availability</th>
                    <th scope="col" className="px-5 py-4"><span className="sr-only">Buy</span></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ p, prov, per }, i) => (
                    <tr key={p.id} className="border-b border-white/[0.05] last:border-0">
                      <td className="px-5 py-3.5">
                        <span className="flex items-center gap-3">
                          <ProviderIcon id={prov.id} color={prov.color} className="size-5" />
                          <span className="font-medium text-white">{p.credit} {prov.short}</span>
                          {i === 0 && <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[11px] font-semibold text-lime">Best value</span>}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-white/85">${p.price.toLocaleString("en-US")}</td>
                      <td className="px-5 py-3.5 font-mono text-white">${per.toFixed(3)}</td>
                      <td className="px-5 py-3.5">
                        {p.stock > 0 ? <span className="text-teal">In stock</span> : <span className="flex items-center gap-1 text-white/50"><Minus className="size-3.5" /> Sold out</span>}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link href={productPath(p)} className="inline-flex items-center gap-1 font-semibold text-lime">
                          Buy <ArrowRight className="size-4" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Head-to-head */}
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white">Head-to-head comparisons</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {comparisons.map((c) => {
                const a = providers.find((x) => x.id === c.a);
                const b = providers.find((x) => x.id === c.b);
                return (
                  <Link key={c.slug} href={`/compare/${c.slug}`} className="group glass flex items-center justify-between gap-3 rounded-2xl p-5 transition hover:border-white/20">
                    <span className="flex items-center gap-3">
                      <span className="flex -space-x-1.5">
                        <ProviderIcon id={c.a} color={a?.color} className="size-6" />
                        <ProviderIcon id={c.b} color={b?.color} className="size-6" />
                      </span>
                      <span className="font-medium text-white">{a?.short ?? c.a} vs {b?.short ?? c.b}</span>
                    </span>
                    <ArrowRight className="size-4 text-white/50 transition group-hover:translate-x-1 group-hover:text-lime" />
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Which to choose */}
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white">Which credits should you choose?</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {live.map((p) => (
                <div key={p.id} className="glass rounded-3xl p-6">
                  <div className="flex items-center gap-3">
                    <ProviderIcon id={p.id} color={p.color} className="size-7" />
                    <h3 className="font-display text-lg font-semibold text-white">Choose {p.short} if…</h3>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {(profiles[p.id]?.strengths ?? [p.tagline]).map((s) => (
                      <li key={s} className="flex items-center gap-2.5 text-sm text-white/70">
                        <Check className="size-4 shrink-0" style={{ color: p.color }} /> {s}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/credits/${p.id}`} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: p.color }}>
                    See {p.short} credits <ArrowRight className="size-4" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
        <Faq faqs={faqs} title="Comparison FAQ" />
        <CtaBand />
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
