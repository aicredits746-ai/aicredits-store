import Link from "next/link";
import { RefreshCw, Search, Send } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { fulfillOrder, replaceOrderItem, setOrderStatus } from "../../actions";
import { Badge, Empty, PageHeader, Panel, fmtDate, fmtUsd, td, th } from "@/components/admin/shared";
import { ActionForm, Secret, Submit, inputCls } from "@/components/admin/ui";
import { NewOrder } from "@/components/admin/NewOrder";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

const TABS = ["all", "pending", "paid", "delivered", "refunded", "cancelled"] as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function OrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "all";
  const search = typeof sp.q === "string" ? sp.q.trim() : "";
  const { db } = await requireAdmin();

  let q = db
    .from("orders")
    .select("*, products(title, credit_label), inventory!orders_inventory_id_fkey(secret)")
    .order("created_at", { ascending: false })
    .limit(200);
  if (status !== "all") q = q.eq("status", status);
  if (search) q = UUID.test(search) ? q.eq("id", search) : q.ilike("email", `%${search.replace(/[%_]/g, "")}%`);

  const [orders, products, summary] = await Promise.all([
    q,
    db.from("products").select("id, title, credit_label, price").eq("active", true).eq("coming_soon", false).order("provider_id").order("sort"),
    db.rpc("inventory_summary"),
  ]);
  const avail = new Map<string, number>(
    ((summary.data ?? []) as { product_id: string; available: number }[]).map((s) => [s.product_id, Number(s.available)]),
  );

  return (
    <>
      <PageHeader
        title="Orders"
        sub="Deliver, replace or refund orders."
        action={
          <NewOrder
            products={(products.data ?? []).map((p) => ({
              id: p.id,
              label: `${p.credit_label} ${p.title}`,
              price: Number(p.price),
              stock: avail.get(p.id) ?? 0,
            }))}
          />
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02] p-1">
          {TABS.map((s) => (
            <Link
              key={s}
              href={`/admin/orders?status=${s}${search ? `&q=${encodeURIComponent(search)}` : ""}`}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${status === s ? "bg-lime text-ink" : "text-white/55 hover:text-white"}`}
            >
              {s}
            </Link>
          ))}
        </div>
        <form action="/admin/orders" className="relative sm:w-72">
          <input type="hidden" name="status" value={status} />
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/30" />
          <input name="q" defaultValue={search} placeholder="Search email or order ID" className={`${inputCls} !py-2 pl-9`} />
        </form>
      </div>

      <Panel>
        {orders.data?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className={th}>Customer</th>
                  <th className={th}>Product</th>
                  <th className={th}>Payment</th>
                  <th className={th}>Status</th>
                  <th className={th}>Delivered item</th>
                  <th className={th} />
                </tr>
              </thead>
              <tbody>
                {orders.data.map((o) => {
                  const p = o.products as { title: string; credit_label: string } | null;
                  const inv = o.inventory as { secret: string } | null;
                  const canDeliver = !o.inventory_id && (o.status === "pending" || o.status === "paid");
                  const canReplace = o.status === "delivered";
                  const canRefund = o.status !== "refunded" && o.status !== "cancelled";
                  return (
                    <tr key={o.id} className="border-b border-white/[0.04] align-top last:border-0">
                      <td className={td}>
                        <div className="max-w-[200px] truncate font-medium text-white">{o.email}</div>
                        <div className="text-[11px] text-white/35">
                          {fmtDate(o.created_at)} · <span className="font-mono">{o.id.slice(0, 8)}</span>
                        </div>
                      </td>
                      <td className={td}>{p ? `${p.credit_label} ${p.title}` : "—"}</td>
                      <td className={td}>
                        <div>{fmtUsd(Number(o.amount_usd))}</div>
                        <div className="text-[11px] text-white/40">
                          {o.crypto_currency ?? "—"}
                          {o.tx_hash && <span className="ml-1 font-mono" title={o.tx_hash}>{o.tx_hash.slice(0, 10)}…</span>}
                        </div>
                      </td>
                      <td className={td}>
                        <Badge status={o.status} />
                      </td>
                      <td className={`${td} max-w-[220px]`}>{inv ? (
                          inv.secret.startsWith("unit-") ? <span className="text-xs text-teal">1 taken from stock</span> : <Secret value={inv.secret} />
                        ) : (
                          <span className="text-white/30">—</span>
                        )}</td>
                      <td className={`${td} text-right`}>
                        <div className="flex flex-wrap justify-end gap-1">
                          {canDeliver && (
                            <ActionForm action={fulfillOrder}>
                              <input type="hidden" name="id" value={o.id} />
                              <Submit size="sm">
                                <Send className="size-3.5" /> Deliver
                              </Submit>
                            </ActionForm>
                          )}
                          {canReplace && (
                            <ActionForm action={replaceOrderItem} confirm="Mark the current item as replaced and deliver a new one from stock?">
                              <input type="hidden" name="id" value={o.id} />
                              <Submit variant="ghost" size="sm">
                                <RefreshCw className="size-3.5" /> Replace
                              </Submit>
                            </ActionForm>
                          )}
                          {o.status === "pending" && (
                            <ActionForm action={setOrderStatus}>
                              <input type="hidden" name="id" value={o.id} />
                              <input type="hidden" name="status" value="cancelled" />
                              <Submit variant="ghost" size="sm">Cancel</Submit>
                            </ActionForm>
                          )}
                          {canRefund && o.status !== "pending" && (
                            <ActionForm action={setOrderStatus} confirm="Mark this order as refunded?">
                              <input type="hidden" name="id" value={o.id} />
                              <input type="hidden" name="status" value="refunded" />
                              <Submit variant="danger" size="sm">Refund</Submit>
                            </ActionForm>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty>No orders found.</Empty>
        )}
      </Panel>
    </>
  );
}
