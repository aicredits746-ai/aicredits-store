import type { Metadata } from "next";
import { fitTitle } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { getGuide, guides } from "@/lib/guides";
import { getCatalog } from "@/lib/catalog";
import { creditRange } from "@/lib/data";
import { articleLd, breadcrumbLd, faqLd } from "@/lib/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { JsonLd } from "@/components/JsonLd";
import { ProviderIcon } from "@/components/ProviderIcon";

// Known params are fully prerendered at build time; unknown ones render on request.
export const instant = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const path = `/guides/${g.slug}`;
  return {
    title: fitTitle(g.title),
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: path },
    openGraph: { type: "article", title: g.title, description: g.description, url: path, publishedTime: g.published, modifiedTime: g.updated },
    twitter: { card: "summary_large_image", title: g.title, description: g.description },
  };
}

export default function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  return (
    <>
      <Navbar />
      <GuideBody params={params} />
      <Footer />
      <ContactFab />
    </>
  );
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

async function GuideBody({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const { providers, products } = await getCatalog();
  const prov = g.platform ? providers.find((p) => p.id === g.platform) : undefined;
  const live = prov ? products.filter((p) => p.provider === prov.id && !p.comingSoon) : [];
  const range = creditRange(live);
  const related = guides.filter((x) => x.slug !== g.slug).slice(0, 3);

  return (
    <main className="relative flex-1 overflow-x-clip pt-28 pb-20 sm:pt-36">
      <JsonLd
        data={[
          articleLd(g),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: g.title, path: `/guides/${g.slug}` }]),
          ...(g.faqs?.length ? [faqLd(g.faqs)] : []),
        ]}
      />
      <article className="relative mx-auto max-w-3xl px-5 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRight className="size-3.5" />
          <Link href="/guides" className="hover:text-white">Guides</Link>
        </nav>
        <h1 className="font-display mt-6 text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl">{g.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/60">
          <span className="flex items-center gap-1.5"><Clock className="size-4" /> {g.readMins} min read</span>
          <span>·</span>
          <time dateTime={g.updated}>Updated {fmt(g.updated)}</time>
        </div>
        <p className="mt-8 text-lg leading-relaxed text-white/75">{g.intro}</p>

        {g.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-white">{s.h}</h2>
            {s.p?.map((t) => <p key={t.slice(0, 40)} className="mt-4 leading-relaxed text-white/65">{t}</p>)}
            {s.list && (
              <ul className="mt-4 space-y-2.5">
                {s.list.map((t) => (
                  <li key={t.slice(0, 40)} className="flex gap-3 leading-relaxed text-white/65">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lime" />
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {prov && (
          <aside className="ring-glow glass mt-12 flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="grid size-14 shrink-0 place-items-center rounded-2xl border" style={{ background: `${prov.color}14`, borderColor: `${prov.color}40` }}>
              <ProviderIcon id={prov.id} color={prov.color} className="size-8" />
            </div>
            <div className="flex-1">
              <div className="font-display text-xl font-semibold text-white">Get {prov.short} credits today</div>
              <p className="mt-1 text-sm text-white/55">
                Ready-to-use {prov.short} credit accounts{range ? ` with ${range} in credits` : ""}. Pay with USDT, delivered in minutes.
              </p>
            </div>
            <Link href={`/credits/${prov.id}`} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-lime px-5 py-3 font-semibold text-ink">
              View {prov.short} credits <ArrowRight className="size-4" />
            </Link>
          </aside>
        )}

        {g.faqs?.length ? (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold text-white">FAQ</h2>
            <dl className="mt-4 space-y-4">
              {g.faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <dt className="font-semibold text-white">{f.q}</dt>
                  <dd className="mt-2 leading-relaxed text-white/60">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <section className="mt-14 border-t border-white/10 pt-10">
          <h2 className="font-display text-xl font-bold text-white">More guides</h2>
          <ul className="mt-4 grid gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/guides/${r.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 px-5 py-4 text-white/80 transition hover:border-white/25 hover:text-white">
                  {r.title}
                  <ArrowRight className="size-4 shrink-0 transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
