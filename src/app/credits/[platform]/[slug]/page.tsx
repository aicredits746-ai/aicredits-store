import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight, Clock, KeyRound, Mail, Send } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { isCreditPack, productName, productPath } from "@/lib/data";
import { getPlatformSeo } from "@/lib/seo";
import { breadcrumbLd, faqLd } from "@/lib/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { JsonLd } from "@/components/JsonLd";
import { ProviderIcon } from "@/components/ProviderIcon";
import { CheckoutForm } from "@/components/CheckoutForm";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Faq } from "@/components/Faq";

// Known products are fully prerendered at build time; new ones render on request.
export const instant = false;

export async function generateStaticParams() {
  const { products } = await getCatalog();
  return products.map((p) => ({ platform: p.provider, slug: p.slug }));
}

async function load(platform: string, slug: string) {
  const { products, providers } = await getCatalog();
  const product = products.find((p) => p.provider === platform && p.slug === slug);
  const provider = providers.find((x) => x.id === platform);
  if (!product || !provider) return null;
  return { product, provider, siblings: products.filter((p) => p.provider === platform && p.id !== product.id) };
}

export async function generateMetadata({ params }: PageProps<"/credits/[platform]/[slug]">): Promise<Metadata> {
  const { platform, slug } = await params;
  const data = await load(platform, slug);
  if (!data) return {};
  const { product: p, provider } = data;
  const title = isCreditPack(p) ? `Buy ${p.credit} ${provider.short} Credits — Instant Delivery` : `Buy ${productName(p, provider.short)}`;
  const description = p.comingSoon
    ? `${p.credit} ${provider.name} credit accounts are coming soon. Join the waitlist to get first access and launch pricing.`
    : isCreditPack(p)
      ? `Buy a ready-to-use ${provider.name} account with ${p.credit} in credits at a discount. Pay with USDT, instant delivery, replacement guarantee. DM for today’s price.`
      : `Buy a verified ${p.title} (${p.credit}) — ready to use, delivered on Telegram. Pay with USDT, replacement guarantee. DM for today’s price.`;
  const path = productPath(p);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, images: [`/credits/${provider.id}/opengraph-image`] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProductPage({ params }: PageProps<"/credits/[platform]/[slug]">) {
  const { platform, slug } = await params;
  const data = await load(platform, slug);
  if (!data) notFound();
  const { product: p, provider, siblings } = data;
  const seo = getPlatformSeo(provider.id, provider.name, provider.short);

  const pack = isCreditPack(p);
  const included = [
    { icon: KeyRound, text: pack ? `Ready-to-use ${provider.short} account with ${p.credit} in credits applied` : `Verified ${p.title} (${p.credit}), ready to use` },
    { icon: Clock, text: !pack ? "Account details confirmed with you before payment" : p.validity ? `Credits valid for ${p.validity}` : "Long credit validity" },
    { icon: Mail, text: "Login details delivered on Telegram (and email if provided)" },
    { icon: CheckCircle2, text: "Replacement guarantee" },
  ];
  const specs = [
    ["Platform", provider.name],
    pack ? ["Credit balance", p.credit] : ["Account type", productName(p, provider.short)],
    ["Price", p.comingSoon ? "Announced at launch" : "On request — DM us on Telegram"],
    ["Validity", p.validity || "—"],
    ["Delivery", "Instant, via Telegram"],
    ["Payment", "USDT — TRC20, BEP20 or ERC20"],
    ["Guarantee", "Replacement if not as described"],
    ["Use it for", seo.uses.slice(0, 3).join(", ") || provider.tagline],
  ] as [string, string][];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Credits", path: "/credits" },
            { name: `${provider.short} Credits`, path: `/credits/${provider.id}` },
            { name: productName(p, provider.short), path: productPath(p) },
          ]),
          faqLd(seo.faqs),
        ]}
      />
      <Navbar />
      <main className="relative flex-1 overflow-x-clip pt-28 pb-10 sm:pt-32">
        <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full blur-[120px]" style={{ background: `${provider.color}22` }} />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/60 sm:text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <Link href="/credits" className="hover:text-white">Credits</Link>
            <ChevronRight className="size-3.5" />
            <Link href={`/credits/${provider.id}`} className="hover:text-white">{provider.short} Credits</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white/80" aria-current="page">{p.credit}</span>
          </nav>

          {/* Product header */}
          <div className="glass mt-6 flex flex-col gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl border" style={{ background: `${provider.color}14`, borderColor: `${provider.color}40` }}>
              <ProviderIcon id={provider.id} color={provider.color} className="size-9" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm text-white/60">{provider.name}</div>
              <h1 className="font-display mt-1 text-3xl font-bold text-white sm:text-4xl">
                {productName(p, provider.short)}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                {p.comingSoon ? (
                  <span className="rounded-full bg-[#ff8a5c]/15 px-2.5 py-0.5 text-xs font-semibold text-[#ff8a5c]">Coming soon</span>
                ) : (
                  <>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.inStock ? "bg-teal/15 text-teal" : "bg-amber/15 text-amber"}`}>
                      {p.inStock ? "Available" : "Restocking"}
                    </span>
                    <span className="text-white/60">Price on request</span>
                    {p.badge && <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-0.5 text-xs font-semibold text-lime">{p.badge}</span>}
                  </>
                )}
              </div>
            </div>
          </div>

          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((it) => (
              <li key={it.text} className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-4 py-3.5 text-sm text-white/70">
                <it.icon className="mt-0.5 size-4 shrink-0" style={{ color: provider.color }} />
                {it.text}
              </li>
            ))}
          </ul>

          {/* Buy / waitlist */}
          <div id="buy" className="mt-8 scroll-mt-28">
            {p.comingSoon ? (
              <div className="glass mx-auto max-w-lg rounded-3xl p-6 text-center sm:p-8">
                <h2 className="font-display text-xl font-semibold text-white">Get notified at launch</h2>
                <p className="mt-2 text-sm text-white/60">Waitlist members get first access and launch pricing.</p>
                <div className="mt-6">
                  <WaitlistForm provider={provider.id} product={p.id} color={provider.color} label="Join the waitlist" />
                </div>
              </div>
            ) : (
              <CheckoutForm product={p} provider={provider} />
            )}
          </div>

          {/* Details */}
          <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <section>
              <h2 className="font-display text-2xl font-bold text-white">About this {provider.short} credit account</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-white/65">
                {p.description ? <p>{p.description}</p> : null}
                <p>
                  {pack
                    ? `This is a ready-to-use ${provider.name} account with ${p.credit} in credits already applied. There’s no application, approval or waiting period — sign in, secure the account and start deploying as soon as it’s delivered.`
                    : `This is a verified ${p.title} (${p.credit}), ready to use as soon as it’s delivered — no sign-up, verification or approval wait on your side.`}
                </p>
                <p>{seo.intro}</p>
              </div>
              {seo.uses.length > 0 && (
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {seo.uses.map((u) => (
                    <li key={u} className="flex items-center gap-2.5 text-sm text-white/75">
                      <CheckCircle2 className="size-4 shrink-0" style={{ color: provider.color }} /> {u}
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section>
              <h2 className="font-display text-2xl font-bold text-white">Specifications</h2>
              <dl className="glass mt-4 divide-y divide-white/[0.06] overflow-hidden rounded-2xl">
                {specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[130px_1fr] gap-3 px-5 py-3.5 text-sm">
                    <dt className="text-white/55">{k}</dt>
                    <dd className="text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Other packs */}
          {siblings.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold text-white">Other {provider.short} credit packs</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {siblings.map((s) => (
                  <Link key={s.id} href={productPath(s)} className="group glass flex flex-col rounded-2xl p-5 transition hover:border-white/20">
                    <span className="font-display text-2xl font-bold text-white">{s.credit}</span>
                    <span className="mt-1 text-sm text-white/60">{s.comingSoon ? "Coming soon" : "Price on request"}</span>
                    <span className="mt-4 flex items-center gap-1 text-sm font-semibold" style={{ color: provider.color }}>
                      View <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold text-white">How ordering works</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                { t: "Send your order", d: "Tap “Get price on Telegram” — your order details are pre-filled in the chat." },
                { t: "Get your price & pay", d: "We confirm availability, quote today’s price and share the USDT address for your network." },
                { t: "Receive your account", d: "Login details are delivered right after your payment confirms on-chain." },
              ].map((s, i) => (
                <li key={s.t} className="glass rounded-2xl p-5">
                  <span className="grid size-8 place-items-center rounded-full bg-lime font-mono text-sm font-bold text-ink">{i + 1}</span>
                  <h3 className="mt-4 font-semibold text-white">{s.t}</h3>
                  <p className="mt-1 text-sm text-white/60">{s.d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
              <Send className="size-4 text-teal" /> Questions first? Message us on Telegram — we reply within 2 hours.
            </p>
          </section>

          <section className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">After delivery: first steps</h2>
              <ol className="mt-5 space-y-3">
                {[
                  "Sign in with the details we send you.",
                  "Change the password and enable multi-factor authentication.",
                  pack ? `Open billing and confirm the ${p.credit} credit balance.` : "Open billing and confirm the account details and Seller of Record.",
                  "Set a budget alert so you always know your remaining credits.",
                  "Start building — deploy your first service.",
                ].map((s, i) => (
                  <li key={s} className="flex items-start gap-3 text-white/70">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-white/15 font-mono text-xs text-white/80">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="glass rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-white">Not sure this is the right pack?</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li><Link href="/tools/credit-calculator" className="flex items-center gap-1.5 text-lime underline underline-offset-2">{pack ? `Calculate how long ${p.credit} lasts` : "Estimate the credits you’ll need"} <ArrowRight className="size-4" /></Link></li>
                <li><Link href="/compare" className="flex items-center gap-1.5 text-lime underline underline-offset-2">Compare all platforms <ArrowRight className="size-4" /></Link></li>
                <li><Link href="/contact" className="flex items-center gap-1.5 text-lime underline underline-offset-2">Need a custom amount? Talk to us <ArrowRight className="size-4" /></Link></li>
              </ul>
            </div>
          </section>
        </div>
        <Faq faqs={seo.faqs} title={`${provider.short} credits FAQ`} />
      </main>
      <Footer />
      <ContactFab />
    </>
  );
}
