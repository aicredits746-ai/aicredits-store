import Link from "next/link";
import { Ban, RotateCcw, Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { addInventory, deleteInventory, setInventoryStatus } from "../../actions";
import { Badge, Empty, PageHeader, Panel, fmtDate, td, th } from "@/components/admin/shared";
import { ActionForm, Field, Secret, Submit, inputCls } from "@/components/admin/ui";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

const STATUSES = ["available", "sold", "replaced", "disabled"] as const;
const LIMIT = 200;

export default async function InventoryPage({ searchParams }: PageProps<"/admin/inventory">) {
  const sp = await searchParams;
  const product = typeof sp.product === "string" ? sp.product : "";
  const status = typeof sp.status === "string" ? sp.status : "available";
  const { db } = await requireAdmin();

  let q = db
    .from("inventory")
    .select("id, secret, status, note, created_at, sold_at, order_id, products(title, credit_label)")
    .order("created_at", { ascending: false })
    .limit(LIMIT);
  if (product) q = q.eq("product_id", product);
  if (status !== "all") q = q.eq("status", status);

  const [items, products, summary] = await Promise.all([
    q,
    db.from("products").select("id, title, credit_label").order("provider_id").order("sort"),
    db.rpc("inventory_summary"),
  ]);
  const prods = products.data ?? [];
  const avail = new Map<string, number>(
    ((summary.data ?? []) as { product_id: string; available: number }[]).map((s) => [s.product_id, Number(s.available)]),
  );

  const href = (patch: Record<string, string>) => {
    const params = new URLSearchParams({ ...(product && { product }), status, ...patch });
    return `/admin/inventory?${params}`;
  };

  return (
    <>
      <PageHeader title="Inventory" sub="Each line is one deliverable item (credit code, login, voucher…). Stored securely, visible to admins only." />

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Panel title="Add stock" className="h-fit">
          <ActionForm action={addInventory} resetOnSuccess className="space-y-4 p-5">
            <Field label="Product">
              <select name="product_id" defaultValue={product} className={inputCls} required>
                <option value="" disabled>
                  Choose a product…
                </option>
                {prods.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.credit_label} {p.title} ({avail.get(p.id) ?? 0} in stock)
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Items — one per line" hint="Duplicates in the paste are removed automatically.">
              <textarea name="items" rows={8} required placeholder={"CODE-AAAA-1111\nCODE-BBBB-2222\nuser@mail.com:password"} className={`${inputCls} font-mono text-xs`} />
            </Field>
            <Field label="Batch note (optional)">
              <input name="note" placeholder="Supplier / batch id" className={inputCls} />
            </Field>
            <Submit className="w-full">Add to stock</Submit>
          </ActionForm>
        </Panel>

        <div className="min-w-0 space-y-4">
          {/* filters */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-1 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02] p-1">
              {[...STATUSES, "all"].map((s) => (
                <Link
                  key={s}
                  href={href({ status: s })}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${status === s ? "bg-lime text-ink" : "text-white/55 hover:text-white"}`}
                >
                  {s}
                </Link>
              ))}
            </div>
            <form className="flex gap-2" action="/admin/inventory">
              <input type="hidden" name="status" value={status} />
              <select name="product" defaultValue={product} className={`${inputCls} !py-2 sm:w-56`}>
                <option value="">All products</option>
                {prods.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.credit_label} {p.title}
                  </option>
                ))}
              </select>
              <button className="rounded-lg border border-white/10 px-3 text-sm text-white/70 hover:bg-white/5">Filter</button>
            </form>
          </div>

          <Panel>
            {items.data?.length ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px]">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className={th}>Item</th>
                      <th className={th}>Product</th>
                      <th className={th}>Status</th>
                      <th className={th}>Added</th>
                      <th className={th} />
                    </tr>
                  </thead>
                  <tbody>
                    {items.data.map((i) => {
                      const p = i.products as unknown as { title: string; credit_label: string } | null;
                      const editable = i.status === "available" || i.status === "disabled";
                      return (
                        <tr key={i.id} className="border-b border-white/[0.04] last:border-0">
                          <td className={`${td} max-w-[240px]`}>
                            <Secret value={i.secret} />
                            {i.note && <div className="mt-0.5 truncate text-[11px] text-white/35">{i.note}</div>}
                          </td>
                          <td className={td}>{p ? `${p.credit_label} ${p.title}` : "—"}</td>
                          <td className={td}>
                            <Badge status={i.status} />
                            {i.order_id && (
                              <Link href={`/admin/orders?q=${i.order_id}`} className="ml-2 text-[11px] text-white/40 hover:text-lime">
                                order
                              </Link>
                            )}
                          </td>
                          <td className={`${td} text-xs text-white/45`}>{fmtDate(i.created_at)}</td>
                          <td className={`${td} text-right`}>
                            {editable && (
                              <div className="flex justify-end gap-1">
                                <ActionForm action={setInventoryStatus}>
                                  <input type="hidden" name="id" value={i.id} />
                                  <input type="hidden" name="status" value={i.status === "available" ? "disabled" : "available"} />
                                  <Submit variant="ghost" size="sm">
                                    {i.status === "available" ? <Ban className="size-3.5" /> : <RotateCcw className="size-3.5" />}
                                    {i.status === "available" ? "Disable" : "Enable"}
                                  </Submit>
                                </ActionForm>
                                <ActionForm action={deleteInventory} confirm="Delete this item permanently?">
                                  <input type="hidden" name="id" value={i.id} />
                                  <Submit variant="danger" size="sm">
                                    <Trash2 className="size-3.5" />
                                  </Submit>
                                </ActionForm>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <Empty>No items match these filters.</Empty>
            )}
          </Panel>
          {items.data?.length === LIMIT && <p className="text-center text-xs text-white/35">Showing the latest {LIMIT} items. Filter by product to narrow down.</p>}
        </div>
      </div>
    </>
  );
}
