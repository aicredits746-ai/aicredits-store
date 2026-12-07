import type { Metadata } from "next";
import { fitTitle } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Lightbulb } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { creditRange } from "@/lib/data";
import { getUseCase, useCases } from "@/lib/content";
import { faqLd } from "@/lib/schema";
import { PageShell } from "@/components/PageShell";
import { ProviderIcon } from "@/components/ProviderIcon";
import { Faq } from "@/components/Faq";
import { ServiceGrid } from "@/components/ServiceGrid";
import { CtaBand } from "@/components/Footer";

export const instant = false;

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/use-cases/[slug]">): Promise<Metadata> {
  const u = getUseCase((await params).slug);
  if (!u) return {};
  return {
    title: fitTitle(u.title),
    description: u.description,
    alternates: { canonical: `/use-cases/${u.slug}` },
    openGraph: { images: ["/opengraph-image"], type: "article", title: u.title, description: u.description, url: `/use-cases/${u.slug}` },
  };
}

export default async function UseCasePage({ params }: PageProps<"/use-cases/[slug]">) {
  const u = getUseCase((await params).slug);
  if (!u) notFound();
  const { providers, products } = await getCatalog();

  return (
    <PageShell
      crumbs={[{ name: "Use cases", path: "/use-cases" }, { name: u.name, path: `/use-cases/${u.slug}` }]}
      title={u.title}
      intro={<p>{u.intro}</p>}
      jsonLd={[faqLd(u.faqs)]}
      after={
        <>
          <Faq faqs={u.faqs} title={`${u.name} FAQ`} />
          <CtaBand />
        </>
      }
    >
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">Our picks, ranked</h2>
        <ol className="mt-6 space-y-4">
          {u.picks.map((pick, i) => {
            const prov = providers.find((p) => p.id === pick.platform);
            if (!prov) return null;
            const live = products.filter((p) => p.provider === prov.id && !p.comingSoon);
            const range = creditRange(live);
            return (
              <li key={pick.platform} className="glass flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center">
                <span className="font-display grid size-10 shrink-0 place-items-center rounded-full bg-lime text-lg font-bold text-ink">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold text-white">
                    <ProviderIcon id={prov.id} color={prov.color} className="size-6" /> {prov.name}
                  </h3>
                  <p className="mt-2 text-white/70">{pick.why}</p>
                  <ServiceGrid
                    items={pick.services.split(",").map((x) => x.trim()).filter(Boolean)}
                    color={prov.color}
                    compact
                    className="mt-3 flex flex-wrap gap-2 [&>li]:py-1.5"
                  />
                </div>
                <Link
                  href={`/credits/${prov.id}`}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-5 py-3 text-sm font-semibold"
                  style={{ color: prov.color, borderColor: `${prov.color}55` }}
                >
                  {range ? `${range} credits` : `View ${prov.short}`} <ArrowRight className="size-4" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">Tips to make credits last</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {u.tips.map((t) => (
            <li key={t} className="glass flex items-start gap-3 rounded-2xl p-5 text-sm text-white/75">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber" /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/60">
          Estimate how long a credit pack will last with the <Link href="/tools/credit-calculator" className="text-lime underline underline-offset-2">credit calculator</Link>, or{" "}
          <Link href="/compare" className="text-lime underline underline-offset-2">compare all platforms</Link>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-white">Other use cases</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {useCases.filter((x) => x.slug !== u.slug).map((x) => (
            <Link key={x.slug} href={`/use-cases/${x.slug}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/75 hover:border-lime/40 hover:text-white">
              {x.name}
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
