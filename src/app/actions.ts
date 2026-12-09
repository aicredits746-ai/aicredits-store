"use server";

import { createPublicClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type WaitlistState = { ok: boolean; message: string } | null;

export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const provider = String(formData.get("provider") ?? "");
  const productRaw = String(formData.get("product") ?? "");
  const product_id = /^[0-9a-f-]{36}$/i.test(productRaw) ? productRaw : null; // fallback demo ids aren't UUIDs

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, message: "Enter a valid email." };
  if (!isSupabaseConfigured) return { ok: true, message: "You’re on the list!" };

  const { error } = await createPublicClient().from("waitlist").insert({ email, provider_id: provider, product_id });
  if (error && error.code !== "23505") {
    console.error("[waitlist]", error);
    return { ok: false, message: "Something went wrong. Try again." };
  }
  return { ok: true, message: "You’re on the list!" };
}

export type LeadState = { ok: boolean; message: string } | null;

/** Quote requests, restock alerts and "sell your credits" offers. Includes a honeypot field ("company_site") to drop bots. */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const get = (k: string, max = 200) => String(formData.get(k) ?? "").trim().slice(0, max);
  if (get("company_site")) return { ok: true, message: "Thanks! We’ll be in touch shortly." }; // bot

  const rawKind = get("kind");
  const kind = rawKind === "alerts" || rawKind === "sell" ? rawKind : "quote";
  const email = get("email").toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, message: "Enter a valid email." };

  const lead = {
    kind,
    email,
    name: get("name") || null,
    telegram: get("telegram").replace(/^@/, "") || null,
    platform: get("platform") || null,
    amount: get("amount") || null,
    message: get("message", 2000) || null,
    source: get("source") || null,
  };

  if (isSupabaseConfigured) {
    const db = createPublicClient();
    let { error } = await db.from("leads").insert(lead);
    // Until migration 0003 runs, the database only accepts quote/alerts: store sell offers as tagged quotes.
    if (error?.code === "23514" && kind === "sell") {
      ({ error } = await db.from("leads").insert({ ...lead, kind: "quote", message: `[SELL] ${lead.message ?? ""}`.trim() }));
    }
    if (error) {
      console.error("[lead]", error);
      return { ok: false, message: "Something went wrong. Please message us on Telegram." };
    }
  }
  return {
    ok: true,
    message:
      kind === "sell"
        ? "Thanks! We’ll review your credits and send you an offer within 2 hours."
        : kind === "quote"
          ? "Thanks! We’ll send your quote within a few hours."
          : "You’re subscribed to restock alerts.",
  };
}
