import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Clock, HandCoins, RefreshCcw, Send, Users } from "lucide-react";
import { getCatalog } from "@/lib/catalog";
import { faqLd } from "@/lib/schema";
import { site } from "@/lib/site";
import { sellFaqs, sellReasons, sellSeo, sellSteps } from "@/lib/sell";
import { PageShell } from "@/components/PageShell";
import { ProviderIcon } from "@/components/ProviderIcon";
import { SellForm, TelegramLink } from "@/components/LeadForms";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/Footer";

export const metadata: Metadata = {
  title: { absolute: sellSeo.title },
  description: sellSeo.description,
  keywords: sellSeo.keywords,
  alternates: { canonical: "/sell" },
  openGraph: { images: ["/opengraph-image"], title: `Sell your cloud & AI credits | ${site.name}`, description: sellSeo.description, url: "/sell" },
};

const SELL_MSG = "Hi! I'd like to sell my credits.\n• Platform: \n• Credit balance: \n• Expiry date: \n• Number of accounts: ";

export default async function SellPage() {
  const { providers } = await getCatalog();
  const platforms = providers.filter((p) => !p.comingSoon);

  return (
    <PageShell
      crumbs={[{ name: "Sell your credits", path: "/sell" }]}
      jsonLd={[faqLd(sellFaqs)]}
      fabMessage="Hi! I'd like to sell my credits."
      title={
        <>
          Sell your unused <span className="text-gradient">cloud &amp; AI credits</span>
        </>
      }
      intro={
        <p>
          We don’t just sell credits — we buy them too. Have AWS, Azure, Google Cloud, OpenAI or MongoDB credits you won’t use before they
          expire? Get a fair offer within 2 hours and get paid fast.
        </p>
      }
      after={
        <>
          <Faq faqs={sellFaqs} title="Selling credits: FAQ" />
          <CtaBand />
        </>
      }
    >
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="#offer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-lime px-7 py-4 font-semibold text-ink transition hover:shadow-[0_0_50px_-6px_var(--lime)]">
          <HandCoins className="size-4" /> Get an offer
        </a>
        <TelegramLink label="sell_hero" message={SELL_MSG} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-7 py-4 font-medium text-white transition hover:bg-white/5">
          <Send className="size-4" /> DM to sell
        </TelegramLink>
      </div>

      {/* What we buy */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Credits we buy</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((p) => (
            <li key={p.id} className="glass flex items-center gap-4 rounded-2xl px-5 py-4">
              <ProviderIcon id={p.id} color={p.color} className="size-7 shrink-0" />
              <div>
                <div className="font-medium text-white">Sell {p.short} credits</div>
                <div className="text-sm text-white/55">{p.tagline}</div>
              </div>
            </li>
          ))}
          <li className="flex items-center gap-4 rounded-2xl border border-dashed border-white/15 px-5 py-4">
            <BadgeCheck className="size-7 shrink-0 text-white/50" />
            <div>
              <div className="font-medium text-white">Other cloud &amp; AI credits</div>
              <div className="text-sm text-white/55">Credits on another platform? Just ask us</div>
            </div>
          </li>
        </ul>
      </section>

      {/* How selling works */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">How selling your credits works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {sellSteps.map((s, i) => (
            <li key={s.t} className="rounded-3xl border border-white/[0.08] bg-white/[0.015] p-6">
              <span className="font-mono text-sm text-lime">0{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Why people sell */}
      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Why teams sell their credits to us</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {sellReasons.map((r, i) => {
            const Icon = [Clock, RefreshCcw, Users][i];
            return (
              <div key={r.t} className="glass rounded-3xl p-6">
                <Icon className="size-5 text-teal" />
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{r.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">{r.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Offer form */}
      <section id="offer" className="glass mx-auto mt-16 mb-6 max-w-2xl scroll-mt-28 rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-white">Get an offer for your credits</h2>
        <p className="mt-1 mb-6 text-sm text-white/60">Tell us what you have — we reply with an offer within 2 hours. No obligation.</p>
        <SellForm platforms={platforms} />
      </section>

      <p className="mb-16 text-center text-sm text-white/55">
        Looking to buy instead?{" "}
        <Link href="/products" className="text-lime hover:underline">
          Browse credit packs at up to 60% off →
        </Link>
      </p>
    </PageShell>
  );
}
