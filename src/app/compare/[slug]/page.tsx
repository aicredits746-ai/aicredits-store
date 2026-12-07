import type { Metadata } from "next";
import { fitTitle } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Trophy } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { creditValue, productPath, type Product, type Provider } from "@/lib/data";
import { comparisons, getComparison, profileRows, profiles } from "@/lib/content";
import { faqLd } from "@/lib/schema";
import { PageShell } from "@/components/PageShell";
import { ProviderIcon } from "@/components/ProviderIcon";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/Footer";

export const instant = false;

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/compare/[slug]">): Promise<Metadata> {
  const c = getComparison((await params).slug);
  if (!c) return {};
  return {
    title: fitTitle(c.title),
    description: c.description,
    alternates: { canonical: `/compare/${c.slug}` },
    openGraph: { images: ["/opengraph-image"], type: "article", title: c.title, description: c.description, url: `/compare/${c.slug}` },
  };
}

function Packs({ prov, products }: { prov: Provider; products: Product[] }) {
  const items = products.filter((p) => p.provider === prov.id).sort((a, b) => creditValue(a) - creditValue(b));
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center gap-3">
        <ProviderIcon id={prov.id} color={prov.color} className="size-6" />
        <h3 className="font-display text-lg font-semibold text-white">{prov.short} credit packs</h3>
      </div>
      <ul className="mt-4 divide-y divide-white/[0.06]">
        {items.map((p) => (
          <li key={p.id}>
            <Link href={productPath(p)} className="group flex items-center justify-between py-3 text-sm">
              <span className="font-medium text-white">{p.credit}</span>
              <span className="flex items-center gap-2 text-white/70">
                {p.comingSoon ? "Coming soon" : "Get price"}
                <ArrowRight className="size-3.5 transition group-hover:translate-x-1 group-hover:text-lime" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ComparisonPage({ params }: PageProps<"/compare/[slug]">) {
  const c = getComparison((await params).slug);
  if (!c) notFound();
  const { providers, products } = await getCatalog();
  const A = providers.find((p) => p.id === c.a);
  const B = providers.find((p) => p.id === c.b);
  if (!A || !B) notFound();
  const pa = profiles[A.id];
  const pb = profiles[B.id];
  const others = comparisons.filter((x) => x.slug !== c.slug);

  return (
    <PageShell
      crumbs={[{ name: "Compare", path: "/compare" }, { name: `${A.short} vs ${B.short}`, path: `/compare/${c.slug}` }]}
      title={<>{A.short} vs {B.short} <span className="text-gradient">credits</span></>}
      intro={<p>{c.intro}</p>}
      jsonLd={[faqLd(c.faqs)]}
      after={
        <>
          <Faq faqs={c.faqs} title={`${A.short} vs ${B.short} FAQ`} />
          <CtaBand />
        </>
      }
    >
      <div className="glass mt-10 flex items-start gap-4 rounded-3xl border-lime/20 p-6">
        <Trophy className="mt-0.5 size-6 shrink-0 text-lime" />
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Quick verdict</h2>
          <p className="mt-1 text-white/70">{c.verdict}</p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">Side by side</h2>
        <div className="glass mt-6 overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th scope="col" className="px-5 py-4 text-left font-medium text-white/60">Feature</th>
                {[A, B].map((p) => (
                  <th key={p.id} scope="col" className="px-5 py-4 text-left">
                    <span className="flex items-center gap-2 font-display font-semibold text-white">
                      <ProviderIcon id={p.id} color={p.color} className="size-5" /> {p.short}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {profileRows.map(([label, key]) => (
                <tr key={key} className="border-b border-white/[0.05] last:border-0">
                  <th scope="row" className="px-5 py-3.5 text-left font-medium text-white/70">{label}</th>
                  <td className="px-5 py-3.5 text-white/85">{String(pa?.[key] ?? "—")}</td>
                  <td className="px-5 py-3.5 text-white/85">{String(pb?.[key] ?? "—")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        {[
          [A, c.chooseA, pa],
          [B, c.chooseB, pb],
        ].map(([p, text, prof]) => {
          const prov = p as Provider;
          return (
            <div key={prov.id} className="glass rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-white">Choose {prov.short} if…</h2>
              <p className="mt-2 text-white/70">{text as string}</p>
              <ul className="mt-4 space-y-2">
                {((prof as typeof pa)?.strengths ?? []).map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-sm text-white/70">
                    <Check className="size-4 shrink-0" style={{ color: prov.color }} /> {s}
                  </li>
                ))}
              </ul>
              <Link href={`/credits/${prov.id}`} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: prov.color }}>
                Buy {prov.short} credits <ArrowRight className="size-4" />
              </Link>
            </div>
          );
        })}
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">Credit packs available</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Packs prov={A} products={products} />
          <Packs prov={B} products={products} />
        </div>
        <p className="mt-4 text-sm text-white/60">
          Not sure how much you need? Try the <Link href="/tools/credit-calculator" className="text-lime underline underline-offset-2">credit calculator</Link>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">More comparisons</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {others.map((o) => (
            <Link key={o.slug} href={`/compare/${o.slug}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/75 hover:border-lime/40 hover:text-white">
              {providers.find((p) => p.id === o.a)?.short} vs {providers.find((p) => p.id === o.b)?.short}
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
