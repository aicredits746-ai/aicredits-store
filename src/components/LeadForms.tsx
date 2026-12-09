"use client";

import { useActionState, useEffect } from "react";
import * as m from "motion/react-m";
import { BellRing, CheckCircle2, HandCoins, Loader2, Send } from "lucide-react";
import { submitLead, type LeadState } from "@/app/actions";
import { track } from "@/lib/analytics";
import { tgLink } from "@/lib/site";

const input =
  "w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/50 focus:border-lime/60";

/** Server action wrapper that records which page the lead came from. */
const withSource = (prev: LeadState, fd: FormData) => {
  fd.set("source", window.location.pathname);
  return submitLead(prev, fd);
};

/** Hidden field bots fill in and humans never see. */
function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Company website
        <input name="company_site" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function QuoteForm({ platforms, defaultPlatform }: { platforms: { id: string; short: string }[]; defaultPlatform?: string }) {
  const [state, action, pending] = useActionState(withSource, null);

  useEffect(() => {
    if (state?.ok) track("generate_lead", { method: "quote_form", page: window.location.pathname });
  }, [state]);

  if (state?.ok) {
    return (
      <m.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="size-12 text-teal" />
        <p className="font-display text-xl font-semibold text-white">{state.message}</p>
        <a href={tgLink("Hi! I just sent a quote request on your website — can we speed it up here?")} target="_blank" rel="noreferrer" className="text-sm text-white/55 hover:text-lime">
          Need it faster? Message us on Telegram →
        </a>
      </m.div>
    );
  }

  return (
    <form action={action} className="relative grid gap-3 sm:grid-cols-2">
      <Honeypot />
      <input type="hidden" name="kind" value="quote" />
      <label className="sr-only" htmlFor="q-name">Name</label>
      <input id="q-name" name="name" placeholder="Your name" autoComplete="name" className={input} />
      <label className="sr-only" htmlFor="q-email">Email</label>
      <input id="q-email" name="email" type="email" required placeholder="Email *" autoComplete="email" className={input} />
      <label className="sr-only" htmlFor="q-tg">Telegram username</label>
      <input id="q-tg" name="telegram" placeholder="Telegram @username" className={input} />
      <label className="sr-only" htmlFor="q-platform">Platform</label>
      <select id="q-platform" name="platform" defaultValue={defaultPlatform ?? ""} className={input}>
        <option value="">Platform…</option>
        {platforms.map((p) => (
          <option key={p.id} value={p.short}>
            {p.short}
          </option>
        ))}
        <option value="Multiple">Multiple platforms</option>
      </select>
      <label className="sr-only" htmlFor="q-amount">Credit amount / quantity</label>
      <input id="q-amount" name="amount" placeholder="Credit amount & quantity (e.g. 3 × $25K)" className={`${input} sm:col-span-2`} />
      <label className="sr-only" htmlFor="q-msg">Message</label>
      <textarea id="q-msg" name="message" rows={3} placeholder="Anything else we should know?" className={`${input} sm:col-span-2`} />
      {state && !state.ok && <p className="text-sm text-red-400 sm:col-span-2">{state.message}</p>}
      <button
        disabled={pending}
        className="flex items-center justify-center gap-2 rounded-xl bg-lime py-3.5 font-semibold text-ink transition hover:shadow-[0_0_40px_-8px_var(--lime)] disabled:opacity-60 sm:col-span-2"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        Get my quote
      </button>
      <p className="text-center text-xs text-white/50 sm:col-span-2">We reply within 2 hours. No spam, ever.</p>
    </form>
  );
}

/** "Sell your credits to us" offer form (kind = "sell"). */
export function SellForm({ platforms, defaultPlatform }: { platforms: { id: string; short: string }[]; defaultPlatform?: string }) {
  const [state, action, pending] = useActionState(withSource, null);

  useEffect(() => {
    if (state?.ok) track("generate_lead", { method: "sell_form", page: window.location.pathname });
  }, [state]);

  if (state?.ok) {
    return (
      <m.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="size-12 text-teal" />
        <p className="font-display text-xl font-semibold text-white">{state.message}</p>
        <a href={tgLink("Hi! I just submitted credits to sell on your website — can we discuss the offer here?")} target="_blank" rel="noreferrer" className="text-sm text-white/55 hover:text-lime">
          Want it faster? Message us on Telegram →
        </a>
      </m.div>
    );
  }

  return (
    <form action={action} className="relative grid gap-3 sm:grid-cols-2">
      <Honeypot />
      <input type="hidden" name="kind" value="sell" />
      <label className="sr-only" htmlFor="s-name">Name</label>
      <input id="s-name" name="name" placeholder="Your name" autoComplete="name" className={input} />
      <label className="sr-only" htmlFor="s-email">Email</label>
      <input id="s-email" name="email" type="email" required placeholder="Email *" autoComplete="email" className={input} />
      <label className="sr-only" htmlFor="s-tg">Telegram username</label>
      <input id="s-tg" name="telegram" placeholder="Telegram @username" className={input} />
      <label className="sr-only" htmlFor="s-platform">Credits you want to sell</label>
      <select id="s-platform" name="platform" defaultValue={defaultPlatform ?? ""} className={input}>
        <option value="">Credits on…</option>
        {platforms.map((p) => (
          <option key={p.id} value={p.short}>
            {p.short}
          </option>
        ))}
        <option value="Other">Other cloud / AI platform</option>
      </select>
      <label className="sr-only" htmlFor="s-amount">Credit balance and expiry</label>
      <input id="s-amount" name="amount" placeholder="Credit balance & expiry (e.g. $25K, expires Aug 2027)" className={`${input} sm:col-span-2`} />
      <label className="sr-only" htmlFor="s-msg">Details</label>
      <textarea id="s-msg" name="message" rows={3} placeholder="How many accounts, credit type (Activate, sponsorship, promo…), anything else?" className={`${input} sm:col-span-2`} />
      {state && !state.ok && <p className="text-sm text-red-400 sm:col-span-2">{state.message}</p>}
      <button
        disabled={pending}
        className="flex items-center justify-center gap-2 rounded-xl bg-lime py-3.5 font-semibold text-ink transition hover:shadow-[0_0_40px_-8px_var(--lime)] disabled:opacity-60 sm:col-span-2"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <HandCoins className="size-4" />}
        Get my offer
      </button>
      <p className="text-center text-xs text-white/50 sm:col-span-2">We reply within 2 hours. Never send passwords or logins in this form.</p>
    </form>
  );
}

export function AlertsForm() {
  const [state, action, pending] = useActionState(withSource, null);

  useEffect(() => {
    if (state?.ok) track("generate_lead", { method: "restock_alerts", page: window.location.pathname });
  }, [state]);

  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-semibold text-white">
        <BellRing className="size-4 text-lime" /> Restock &amp; new-pack alerts
      </div>
      <p className="mt-2 text-sm text-white/60">Be first to know when high-value credit packs come back in stock.</p>
      {state?.ok ? (
        <p className="mt-3 flex items-center gap-2 text-sm text-teal">
          <CheckCircle2 className="size-4" /> {state.message}
        </p>
      ) : (
        <form action={action} className="relative mt-3 flex gap-2">
          <Honeypot />
          <input type="hidden" name="kind" value="alerts" />
              <label className="sr-only" htmlFor="alerts-email">Email</label>
          <input id="alerts-email" name="email" type="email" required placeholder="you@company.com" className={`${input} !py-2.5`} />
          <button disabled={pending} className="shrink-0 rounded-xl bg-white px-4 text-sm font-semibold text-ink disabled:opacity-60">
            {pending ? <Loader2 className="size-4 animate-spin" /> : "Subscribe"}
          </button>
        </form>
      )}
      {state && !state.ok && <p className="mt-2 text-xs text-red-400">{state.message}</p>}
    </div>
  );
}

/** Telegram link that records a lead event when clicked. */
export function TelegramLink({ className, children, label = "telegram", message }: { className?: string; children: React.ReactNode; label?: string; message?: string }) {
  return (
    <a href={tgLink(message)} target="_blank" rel="noreferrer" className={className} onClick={() => track("generate_lead", { method: "telegram", location: label })}>
      {children}
    </a>
  );
}
