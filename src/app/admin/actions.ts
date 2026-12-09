"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { CATALOG_TAG } from "@/lib/catalog";
import { creditSlug } from "@/lib/data";
import { createSessionClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type ActionState = { ok: boolean; message: string } | null;

const ok = (message: string): ActionState => {
  updateTag(CATALOG_TAG); // refresh public catalog + this admin page
  return { ok: true, message };
};
const fail = (message: string): ActionState => ({ ok: false, message });

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const num = (fd: FormData, k: string) => {
  const v = str(fd, k);
  return v === "" ? null : Number(v);
};

/* ───────────── Auth ───────────── */

export async function signIn(_: ActionState, fd: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return fail("Supabase is not configured. Add keys to .env.local first.");
  const db = await createSessionClient();
  const { data, error } = await db.auth.signInWithPassword({ email: str(fd, "email"), password: str(fd, "password") });
  if (error) return fail(error.message);
  // The login screen shows a short "Welcome back" loader, then opens the dashboard.
  const name = (data.user?.user_metadata?.name as string | undefined)?.trim() || "Vee";
  return { ok: true, message: name };
}

export async function signOut() {
  const db = await createSessionClient();
  await db.auth.signOut();
  redirect("/admin/login?logged_out=1");
}

/* ───────────── Products ───────────── */

const slugify = (v: string) =>
  v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

export async function saveProduct(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const id = str(fd, "id");
  const row = {
    provider_id: str(fd, "provider_id"),
    title: str(fd, "title"),
    credit_label: str(fd, "credit_label"),
    slug: slugify(str(fd, "slug")) || creditSlug(str(fd, "credit_label")),
    description: str(fd, "description"),
    price: num(fd, "price"),
    compare_at: num(fd, "compare_at"),
    validity: str(fd, "validity"),
    badge: str(fd, "badge") || null,
    sort: num(fd, "sort") ?? 0,
    active: fd.get("active") === "on",
    coming_soon: fd.get("coming_soon") === "on",
  };
  if (row.coming_soon && row.price == null) row.price = 0; // price not shown while coming soon
  if (!row.provider_id || !row.title || !row.credit_label || row.price == null || Number.isNaN(row.price)) {
    return fail("Platform, title, credit amount and price are required.");
  }
  if (!row.slug) return fail("URL slug is required.");
  const { error } = id ? await db.from("products").update(row).eq("id", id) : await db.from("products").insert(row);
  if (error?.code === "23505") return fail(`Another ${row.provider_id} product already uses the URL "${row.slug}".`);
  return error ? fail(error.message) : ok(id ? "Product updated." : "Product created.");
}

export async function deleteProduct(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const { error } = await db.from("products").delete().eq("id", str(fd, "id"));
  if (error?.code === "23503") return fail("This product has orders — deactivate it instead.");
  return error ? fail(error.message) : ok("Product deleted.");
}

/* ───────────── Inventory ───────────── */

export async function addInventory(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const product_id = str(fd, "product_id");
  const note = str(fd, "note") || null;
  const lines = [...new Set(str(fd, "items").split(/\r?\n/).map((l) => l.trim()).filter(Boolean))];
  if (!product_id) return fail("Choose a product.");
  if (!lines.length) return fail("Paste at least one item (one per line).");
  const { error } = await db.from("inventory").insert(lines.map((secret) => ({ product_id, secret, note })));
  return error ? fail(error.message) : ok(`Added ${lines.length} item${lines.length > 1 ? "s" : ""} to stock.`);
}

export async function setInventoryStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const status = str(fd, "status");
  if (!["available", "disabled"].includes(status)) return fail("Invalid status.");
  const { error } = await db.from("inventory").update({ status }).eq("id", str(fd, "id")).in("status", ["available", "disabled"]);
  return error ? fail(error.message) : ok(status === "disabled" ? "Item disabled." : "Item re-enabled.");
}

/** Set a product's stock to an exact number (customers only ever see Available / Restocking). */
export async function setStock(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const product_id = str(fd, "product_id");
  const target = Math.floor(Number(str(fd, "count")));
  if (!product_id) return fail("Choose a product.");
  if (!Number.isFinite(target) || target < 0 || target > 999) return fail("Enter a number from 0 to 999.");

  const { data: rows, error: readErr } = await db
    .from("inventory")
    .select("id")
    .eq("product_id", product_id)
    .eq("status", "available")
    .order("created_at", { ascending: false });
  if (readErr) return fail(readErr.message);
  const current = rows.length;
  if (target === current) return ok(`Stock is already ${target}.`);

  if (target > current) {
    const add = Array.from({ length: target - current }, () => ({
      product_id,
      secret: `unit-${crypto.randomUUID().slice(0, 8)}`,
      note: "stock count",
    }));
    const { error } = await db.from("inventory").insert(add);
    if (error) return fail(error.message);
  } else {
    const ids = rows.slice(0, current - target).map((r) => r.id);
    const { error } = await db.from("inventory").delete().in("id", ids);
    if (error) return fail(error.message);
  }
  return ok(target ? `Stock set to ${target}.` : "Marked as out of stock.");
}

export async function deleteInventory(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const { error } = await db.from("inventory").delete().eq("id", str(fd, "id")).in("status", ["available", "disabled"]);
  return error ? fail(error.message) : ok("Item deleted.");
}

/* ───────────── Orders ───────────── */

export async function createOrder(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const product_id = str(fd, "product_id");
  const email = str(fd, "email").toLowerCase();
  if (!product_id || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail("Valid email and product are required.");

  let amount = num(fd, "amount_usd");
  if (amount == null) {
    const { data } = await db.from("products").select("price").eq("id", product_id).single();
    amount = Number(data?.price ?? 0);
  }

  const { data: order, error } = await db
    .from("orders")
    .insert({
      email,
      product_id,
      amount_usd: amount,
      crypto_currency: str(fd, "crypto_currency") || null,
      tx_hash: str(fd, "tx_hash") || null,
      payment_provider: "manual",
      status: "paid",
      paid_at: new Date().toISOString(),
      notes: str(fd, "notes") || null,
    })
    .select("id")
    .single();
  if (error) return fail(error.message);

  if (fd.get("deliver") === "on") {
    const { error: fe } = await db.rpc("fulfill_order", { p_order_id: order.id });
    if (fe) return fail(`Order created, but not delivered: ${fe.message}`);
    return ok("Order created and delivered.");
  }
  return ok("Order created.");
}

export async function fulfillOrder(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const { error } = await db.rpc("fulfill_order", { p_order_id: str(fd, "id") });
  return error ? fail(error.message) : ok("Order delivered.");
}

export async function replaceOrderItem(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const { error } = await db.rpc("replace_order_item", { p_order_id: str(fd, "id") });
  return error ? fail(error.message) : ok("Replacement delivered.");
}

export async function setOrderStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const status = str(fd, "status");
  if (!["pending", "paid", "refunded", "cancelled"].includes(status)) return fail("Invalid status.");
  const patch: Record<string, unknown> = { status };
  if (status === "paid") patch.paid_at = new Date().toISOString();
  const { error } = await db.from("orders").update(patch).eq("id", str(fd, "id"));
  return error ? fail(error.message) : ok(`Order marked ${status}.`);
}

/* ───────────── Providers ───────────── */

export async function saveProvider(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const id = str(fd, "id").toLowerCase();
  if (!/^[a-z0-9-]+$/.test(id)) return fail("ID must be lowercase letters, numbers or dashes.");
  const row = {
    id,
    name: str(fd, "name"),
    short: str(fd, "short"),
    tagline: str(fd, "tagline"),
    description: str(fd, "description"),
    color: str(fd, "color") || "#c8ff4d",
    sort: num(fd, "sort") ?? 0,
    coming_soon: fd.get("coming_soon") === "on",
    active: fd.get("active") === "on",
  };
  if (!row.name || !row.short) return fail("Name and short name are required.");
  const { error } = await db.from("providers").upsert(row);
  return error ? fail(error.message) : ok("Platform saved.");
}

/* ───────────── Waitlist ───────────── */

export async function deleteWaitlist(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const { error } = await db.from("waitlist").delete().eq("id", str(fd, "id"));
  return error ? fail(error.message) : ok("Removed.");
}

/* ───────────── Leads ───────────── */

export async function setLeadStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const status = str(fd, "status");
  if (!["new", "contacted", "won", "lost"].includes(status)) return fail("Invalid status.");
  const { error } = await db.from("leads").update({ status }).eq("id", str(fd, "id"));
  return error ? fail(error.message) : ok(`Lead marked ${status}.`);
}

export async function deleteLead(_: ActionState, fd: FormData): Promise<ActionState> {
  const { db } = await requireAdmin();
  const { error } = await db.from("leads").delete().eq("id", str(fd, "id"));
  return error ? fail(error.message) : ok("Lead deleted.");
}
