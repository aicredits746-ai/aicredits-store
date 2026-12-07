import Link from "next/link";
import { Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { deleteProduct } from "../../actions";
import { Badge, Empty, PageHeader, Panel, fmtUsd, td, th } from "@/components/admin/shared";
import { ActionForm, Submit } from "@/components/admin/ui";
import { ProductEditor, type ProductRow } from "@/components/admin/ProductEditor";
import { ProviderIcon } from "@/components/ProviderIcon";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

export default async function ProductsPage() {
  const { db } = await requireAdmin();
  const [products, providers, stock] = await Promise.all([
    db.from("products").select("*").order("provider_id").order("sort"),
    db.from("providers").select("id, name, color, sort").order("sort"),
    db.rpc("inventory_summary"),
  ]);

  const counts = new Map<string, { available: number; sold: number }>(
    ((stock.data ?? []) as { product_id: string; available: number; sold: number }[]).map((s) => [
      s.product_id,
      { available: Number(s.available), sold: Number(s.sold) },
    ]),
  );
  const provs = providers.data ?? [];
  const rows = (products.data ?? []) as ProductRow[];

  return (
    <>
      <PageHeader title="Products" sub="Credit packs, prices and visibility. Changes go live on the website instantly." action={<ProductEditor providers={provs} />} />
      <Panel>
        {rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className={th}>Product</th>
                  <th className={th}>Price</th>
                  <th className={th}>In stock</th>
                  <th className={th}>Sold</th>
                  <th className={th}>Status</th>
                  <th className={th} />
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const prov = provs.find((x) => x.id === p.provider_id);
                  const c = counts.get(p.id) ?? { available: 0, sold: 0 };
                  return (
                    <tr key={p.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.015]">
                      <td className={td}>
                        <div className="flex items-center gap-3">
                          <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/5">
                            <ProviderIcon id={p.provider_id} color={prov?.color} className="size-5" />
                          </div>
                          <div>
                            <div className="font-medium text-white">
                              {p.credit_label} {p.title}
                            </div>
                            <div className="text-xs text-white/40">
                              {prov?.name} {p.badge && `· ${p.badge}`} ·{" "}
                              <Link href={`/credits/${p.provider_id}/${p.slug}`} target="_blank" className="hover:text-lime">
                                /{p.slug}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className={td}>
                        {p.coming_soon ? <span className="text-white/35">TBA</span> : fmtUsd(Number(p.price))}
                        {p.compare_at != null && <span className="ml-1.5 text-xs text-white/35 line-through">{fmtUsd(Number(p.compare_at))}</span>}
                      </td>
                      <td className={td}>
                        <Link
                          href={`/admin/inventory?product=${p.id}`}
                          className={`font-semibold hover:underline ${c.available === 0 ? "text-red-300" : c.available < 5 ? "text-amber" : "text-teal"}`}
                        >
                          {c.available}
                        </Link>
                      </td>
                      <td className={td}>{c.sold}</td>
                      <td className={td}>
                        <div className="flex gap-1">
                          <Badge status={p.active ? "active" : "hidden"} />
                          {p.coming_soon && <Badge status="soon" />}
                        </div>
                      </td>
                      <td className={`${td} text-right`}>
                        <div className="flex justify-end gap-1">
                          <ProductEditor product={p} providers={provs} />
                          <ActionForm action={deleteProduct} confirm={`Delete "${p.credit_label} ${p.title}" and all its unsold stock?`}>
                            <input type="hidden" name="id" value={p.id} />
                            <Submit variant="danger" size="sm" className="!border-0 !px-2">
                              <Trash2 className="size-3.5" />
                            </Submit>
                          </ActionForm>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty>No products yet. Create your first one.</Empty>
        )}
      </Panel>
    </>
  );
}
