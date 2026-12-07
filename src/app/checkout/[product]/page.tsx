import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2, ChevronRight, Clock, KeyRound, Mail, Send } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFab } from "@/components/ContactFab";
import { ProviderIcon } from "@/components/ProviderIcon";
import { CheckoutForm } from "@/components/CheckoutForm";

// Known params are fully prerendered at build time; unknown ones render on request.
export const instant = false;

export async function generateStaticParams() {
  const { products } = await getCatalog();
  return products.filter((p) => !p.comingSoon).map((p) => ({ product: p.id }));
}

async function load(id: string) {
  const { products, providers } = await getCatalog();
  const product = products.find((p) => p.id === id);
  const provider = product && providers.find((x) => x.id === product.provider);
  return product && provider ? { product, provider } : null;
}

export async function generateMetadata({ params }: PageProps<"/checkout/[product]">): Promise<Metadata> {
  const data = await load((await params).product);
  if (!data) return {};
  return {
    title: `Checkout — ${data.product.credit} ${data.provider.short} Credit Account`,
    // Checkout pages are thin/duplicate content: keep them out of the index, but let crawlers follow links.
    robots: { index: false, follow: true },
  };
}

export default function CheckoutPage({ params }: PageProps<"/checkout/[product]">) {
  return (
    <>
      <Navbar />
      <CheckoutBody params={params} />
      <Footer />
      <ContactFab />
    </>
  );
}

async function CheckoutBody({ params }: { params: Promise<{ product: string }> }) {
  const data = await load((await params).product);
  if (!data) notFound();
  const { product: p, provider } = data;
  if (p.comingSoon) redirect(`/credits/${provider.id}`);

  const included = [
    { icon: KeyRound, text: `Ready-to-use ${provider.short} account with ${p.credit} in credits applied` },
    { icon: Clock, text: p.validity ? `Credits valid for ${p.validity}` : "Long credit validity" },
    { icon: Mail, text: "Login details delivered on Telegram (and email if provided)" },
    { icon: CheckCircle2, text: "7-day replacement guarantee" },
  ];

  return (
    <>
      <main className="relative flex-1 overflow-x-clip pt-28 pb-20 sm:pt-32">
        <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full blur-[120px]" style={{ background: `${provider.color}22` }} />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/60 sm:text-sm">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href={`/credits/${provider.id}`} className="hover:text-white">
              {provider.short} Credits
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white/75" aria-current="page">
              Checkout
            </span>
          </nav>

          {/* Product header */}
          <div className="glass mt-6 flex flex-col gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl border" style={{ background: `${provider.color}14`, borderColor: `${provider.color}40` }}>
              <ProviderIcon id={provider.id} color={provider.color} className="size-9" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm text-white/50">{provider.short} Credits</div>
              <h1 className="font-display mt-1 text-3xl font-bold text-white sm:text-4xl">
                {p.credit} {provider.short} Credit Account
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className="font-display text-xl font-semibold text-white">${p.price.toLocaleString("en-US")}</span>
                {p.compareAt != null && <span className="text-white/50 line-through">${p.compareAt.toLocaleString("en-US")}</span>}
                {p.compareAt != null && p.compareAt > p.price && (
                  <span className="rounded-md bg-teal/15 px-2 py-0.5 text-xs font-semibold text-teal">
                    -{Math.round((1 - p.price / p.compareAt) * 100)}%
                  </span>
                )}
                {p.badge && <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-0.5 text-xs font-semibold text-lime">{p.badge}</span>}
              </div>
            </div>
          </div>

          {/* What's included */}
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((it) => (
              <li key={it.text} className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-4 py-3.5 text-sm text-white/70">
                <it.icon className="mt-0.5 size-4 shrink-0" style={{ color: provider.color }} />
                {it.text}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <CheckoutForm product={p} provider={provider} />
          </div>

          {/* How ordering works */}
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold text-white">How ordering works</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                { t: "Send your order", d: "Tap “Continue on Telegram” — your order details are pre-filled in the chat." },
                { t: "Pay with crypto", d: "We confirm stock and share the payment address for your chosen coin." },
                { t: "Receive your account", d: "Login details are delivered right after your payment confirms on-chain." },
              ].map((s, i) => (
                <li key={s.t} className="glass rounded-2xl p-5">
                  <span className="grid size-8 place-items-center rounded-full bg-lime font-mono text-sm font-bold text-ink">{i + 1}</span>
                  <h3 className="mt-4 font-semibold text-white">{s.t}</h3>
                  <p className="mt-1 text-sm text-white/55">{s.d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
              <Send className="size-4 text-teal" /> Questions first? Message us on Telegram — we usually reply within minutes.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
