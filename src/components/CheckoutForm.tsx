"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Minus, Plus, Send, ShieldCheck, Zap } from "lucide-react";
import type { Product, Provider } from "@/lib/data";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";

const COINS = ["USDT (TRC20)", "USDT (BEP20)", "USDT (ERC20)"];

export function CheckoutForm({ product: p, provider }: { product: Product; provider: Provider }) {
  const [qty, setQty] = useState(1);
  const [coin, setCoin] = useState(COINS[0]);
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const soldOut = !p.inStock;
  const max = 20;

  const message = useMemo(
    () =>
      [
        "Hi! I'd like a price quote for:",
        "",
        `• Product: ${p.credit} ${provider.short} Credit Account`,
        `• Quantity: ${qty}`,
        `• Pay with: ${coin}`,
        email && `• Email: ${email}`,
        `• Ref: ${provider.id}/${p.slug}`,
      ]
        .filter(Boolean)
        .join("\n"),
     
    [p, provider, qty, coin, email],
  );
  const telegramHref = `${site.telegram}${site.telegramUser ? `?text=${encodeURIComponent(message)}` : ""}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
      {/* Options */}
      <div className="space-y-6">
        <section className="glass rounded-3xl p-6 sm:p-7">
          <h2 className="font-display text-lg font-semibold text-white">1. Quantity</h2>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center rounded-2xl border border-white/10 bg-ink">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                className="grid size-12 place-items-center text-white/70 hover:text-white disabled:opacity-30"
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </button>
              <span className="font-display w-10 text-center text-lg font-semibold text-white" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(max, q + 1))}
                disabled={qty >= max}
                className="grid size-12 place-items-center text-white/70 hover:text-white disabled:opacity-30"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <span className={`text-sm ${soldOut ? "text-amber" : "text-teal"}`}>
              {soldOut ? "Restocking — ask us on Telegram" : "Available now"}
            </span>
          </div>
        </section>

        <section className="glass rounded-3xl p-6 sm:p-7">
          <h2 className="font-display text-lg font-semibold text-white">2. Pay with crypto</h2>
          <p className="mt-1 text-sm text-white/60">We accept USDT only. Choose your network and we’ll send the payment address on Telegram.</p>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {COINS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCoin(c)}
                aria-pressed={coin === c}
                className={`relative rounded-xl border px-3 py-3 text-sm font-medium transition ${
                  coin === c ? "border-lime bg-lime/10 text-white" : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                }`}
              >
                {coin === c && (
                  <motion.span layoutId="coin" className="absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-lime">
                    <Check className="size-3 text-ink" />
                  </motion.span>
                )}
                {c}
              </button>
            ))}
          </div>
        </section>

        <section className="glass rounded-3xl p-6 sm:p-7">
          <h2 className="font-display text-lg font-semibold text-white">
            3. Your email <span className="text-sm font-normal text-white/60">(optional)</span>
          </h2>
          <p className="mt-1 text-sm text-white/60">For your receipt and a backup copy of your account details.</p>
          <label htmlFor="checkout-email" className="sr-only">
            Email
          </label>
          <input
            id="checkout-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-4 w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-lime/60"
          />
        </section>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="ring-glow glass rounded-3xl p-6 sm:p-7">
          <h2 className="font-display text-lg font-semibold text-white">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-white/55">
                {p.credit} {provider.short} account × {qty}
              </dt>
              <dd className="text-white">{qty}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/55">Payment</dt>
              <dd className="text-white">{coin}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/55">Delivery</dt>
              <dd className="text-white">Instant · Telegram &amp; email</dd>
            </div>
          </dl>
          <div className="mt-5 rounded-2xl border border-lime/20 bg-lime/[0.06] p-4">
            <div className="font-display text-lg font-semibold text-white">Price on request</div>
            <p className="mt-1 text-sm text-white/65">DM us on Telegram for today’s best price — we reply within minutes.</p>
          </div>

          <a
            href={telegramHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => track("generate_lead", { method: "telegram_checkout", item: p.id, quantity: qty, network: coin })}
            className="group relative mt-6 flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-teal to-sky py-4 font-semibold text-ink transition hover:shadow-[0_0_50px_-8px_var(--teal)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Send className="size-4" />
            {soldOut ? "Ask about restock on Telegram" : "Get price on Telegram"}
          </a>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(message);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm text-white/55 transition hover:text-white"
          >
            {copied ? <Check className="size-4 text-teal" /> : <Copy className="size-4" />}
            {copied ? "Order details copied" : "Copy order details"}
          </button>

          <p className="mt-4 text-center text-xs leading-relaxed text-white/60">
            Your order details are sent to our team on Telegram. We confirm availability and price, share the USDT payment address and deliver right after payment.
          </p>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-white/55">
          <li className="glass flex items-center gap-2 rounded-xl px-3 py-2.5">
            <Zap className="size-4 text-lime" /> Instant delivery
          </li>
          <li className="glass flex items-center gap-2 rounded-xl px-3 py-2.5">
            <ShieldCheck className="size-4 text-teal" /> Replacement guarantee
          </li>
        </ul>
      </aside>
    </div>
  );
}
