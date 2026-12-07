import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { creditRange } from "@/lib/data";
import { getPlatformSeo } from "@/lib/seo";
import { breadcrumbLd, faqLd, productListLd } from "@/lib/schema";
import { Navbar } from "@/components/Navbar";
import { Products } from "@/components/Products";
import { ServiceGrid } from "@/components/ServiceGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { Faq } from "@/components/Faq";
import { CtaBand, Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { JsonLd } from "@/components/JsonLd";
import { ProviderIcon } from "@/components/ProviderIcon";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";
import { QuoteSection } from "@/components/QuoteSection";
import { Testimonials } from "@/components/Testimonials";
import { guidesFor } from "@/lib/guides";

// Known params are fully prerendered at build time; unknown ones render on request.
export const instant = false;

export async function generateStaticParams() {
  const { providers } = await getCatalog();
  return providers.map((p) => ({ platform: p.id }));
}

async function load(platform: string) {
  const catalog = await getCatalog();
  const provider = catalog.providers.find((p) => p.id === platform);
  if (!provider) return null;
  const products = catalog.products.filter((p) => p.provider === platform);
  return { catalog, provider, products, seo: getPlatformSeo(provider.id, provider.name, provider.short) };
}

export async function generateMetadata({ params }: PageProps<"/credits/[platform]">): Promise<Metadata> {
  const { platform } = await params;
  const data = await load(platform);
  if (!data) return {};
  const { seo } = data;
  const path = `/credits/${platform}`;
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: path },
    openGraph: { type: "website", title: seo.title, description: seo.description, url: path },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  };
}

export default function PlatformPage({ params }: PageProps<"/credits/[platform]">) {
  return (
    <>
      <Navbar />
      <PlatformBody params={params} />
      <Footer />
      <ContactFab />
    </>
  );
}


async function PlatformBody({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const data = await load(platform);
  if (!data) notFound();
  const { catalog, provider: p, products, seo } = data;

  const live = products.filter((x) => !x.comingSoon);
  const range = creditRange(live);
  const others = catalog.providers.filter((x) => x.id !== p.id);
  const scoped = { providers: catalog.providers, products };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Credits", path: "/credits" },
            { name: `${p.short} Credits`, path: `/credits/${p.id}` },
          ]),
          ...(products.length ? [productListLd(products, catalog.providers, `${p.short} credit accounts`)] : []),
          faqLd(seo.faqs),
        ]}
      />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden pt-28 pb-10 sm:pt-36">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute -top-32 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full blur-[120px]" style={{ background: `${p.color}2e` }} />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/60 sm:text-sm">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <ChevronRight className="size-3.5" />
              <Link href="/credits" className="hover:text-white">
                Credits
              </Link>
              <ChevronRight className="size-3.5" />
              <span className="text-white/75" aria-current="page">
                {p.short} Credits
              </span>
            </nav>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <div
                  className="grid size-16 place-items-center rounded-2xl border"
                  style={{ background: `${p.color}14`, borderColor: `${p.color}40` }}
                >
                  <ProviderIcon id={p.id} color={p.color} className="size-9" />
                </div>
                <h1 className="font-display mt-6 text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl">
                  {seo.h1}
                  {p.comingSoon && (
                    <span className="ml-3 inline-block rounded-full px-3 py-1 align-middle text-sm font-semibold tracking-wide uppercase" style={{ background: `${p.color}1f`, color: p.color }}>
                      Coming soon
                    </span>
                  )}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">{seo.intro}</p>

                {p.comingSoon ? (
                  <div className="mt-8 max-w-md">
                    <WaitlistForm provider={p.id} color={p.color} label="Join the waitlist" />
                  </div>
                ) : (
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="#products"
                      className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-lime px-7 py-4 font-semibold text-ink transition hover:shadow-[0_0_50px_-6px_var(--lime)]"
                    >
                      See {p.short} credit packs
                      <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                    </a>
                  </div>
                )}
              </div>

              {!p.comingSoon && (
                <dl className="glass grid grid-cols-3 gap-4 rounded-3xl p-6 lg:grid-cols-1 lg:gap-6 lg:p-8">
                  <div>
                    <dt className="text-xs tracking-wide text-white/60 uppercase">Credit amounts</dt>
                    <dd className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">{range ?? "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-white/60 uppercase">Credit packs</dt>
                    <dd className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">{products.length}</dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wide text-white/60 uppercase">Delivery</dt>
                    <dd className="font-display mt-1 text-2xl font-bold sm:text-3xl" style={{ color: p.color }}>
                      Instant
                    </dd>
                  </div>
                </dl>
              )}
            </div>
          </div>
        </section>

        {products.length > 0 && (
          <Products
            catalog={scoped}
            fixedProvider={p.id}
            eyebrow={`${p.short} credit packs`}
            title={
              <>
                Choose your <span className="text-gradient">{p.short} credit</span> amount
              </>
            }
            sub={`Every ${p.short} credit account is verified before delivery and covered by our replacement guarantee.`}
          />
        )}

        {seo.spotlight && (
          <section id={seo.spotlight.id} className="scroll-mt-24 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
              <div className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: p.color }}>{seo.spotlight.eyebrow}</div>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{seo.spotlight.title}</h2>
              <p className="mt-4 max-w-2xl text-white/60">{seo.spotlight.intro}</p>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {seo.spotlight.options.map((o) => (
                  <div key={o.slug} className="glass flex flex-col rounded-3xl p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold text-white">{o.name}</h3>
                      <span className="rounded-full border px-3 py-1 text-xs font-medium" style={{ color: p.color, borderColor: `${p.color}55` }}>{o.tag}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {o.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-sm text-white/75">
                          <Check className="size-4 shrink-0" style={{ color: p.color }} /> {pt}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/credits/${p.id}/${o.slug}`}
                      className="mt-6 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-ink"
                      style={{ background: p.color }}
                    >
                      Buy {o.name} account <ArrowRight className="size-4" />
                    </Link>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-white/55">{seo.spotlight.tip}</p>
            </div>
          </section>
        )}

        {seo.uses.length > 0 && (
          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
              <Reveal>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">What you can use {p.short} credits for</h2>
              </Reveal>
              <p className="mt-3 max-w-2xl text-white/60">
                {p.short} credits apply to your {p.name} bill, so you can spend them across {seo.uses.length}+ services — here are the most popular.
              </p>
              <ServiceGrid items={seo.uses} color={p.color} className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" />
            </div>
          </section>
        )}

        <HowItWorks />
        {/* our reviews are from AWS customers in India, so they live on the AWS page (and the home page) */}
        {p.id === "aws" && (
          <Testimonials
            title={
              <>
                What AWS customers <span className="text-gradient">say about us</span>
              </>
            }
            sub="Founders and CTOs across India on buying AWS credits with us."
          />
        )}
        {!p.comingSoon && <QuoteSection platforms={catalog.providers.filter((x) => !x.comingSoon)} defaultPlatform={p.short} />}
        <Faq faqs={seo.faqs} title={`${p.short} credits FAQ`} />

        {guidesFor(p.id).length > 0 && (
          <section className="pb-14">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
              <h2 className="font-display text-2xl font-bold text-white">{p.short} credits guides</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {guidesFor(p.id).map((g) => (
                  <Link key={g.slug} href={`/guides/${g.slug}`} className="group glass rounded-2xl p-5 transition hover:border-white/20">
                    <div className="font-semibold text-white group-hover:text-lime">{g.title}</div>
                    <p className="mt-1 line-clamp-2 text-sm text-white/50">{g.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Internal links to other platforms */}
        <section className="pb-8">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-white">Explore other credits</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o) => (
                <Link
                  key={o.id}
                  href={`/credits/${o.id}`}
                  className="group glass flex items-center gap-3 rounded-2xl px-5 py-4 transition hover:border-white/20"
                >
                  <ProviderIcon id={o.id} color={o.color} className="size-6" />
                  <span className="font-medium text-white">{o.short} Credits</span>
                  {o.comingSoon && <span className="text-[11px] text-white/60">soon</span>}
                  <ArrowRight className="ml-auto size-4 text-white/60 transition group-hover:translate-x-1 group-hover:text-white" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
    </>
  );
}
