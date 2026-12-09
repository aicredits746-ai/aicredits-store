import { requireAdmin } from "@/lib/auth";
import { setStock } from "../../actions";
import { Empty, PageHeader, Panel, td, th } from "@/components/admin/shared";
import { ActionForm, Submit, inputCls } from "@/components/admin/ui";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

export default async function InventoryPage() {
  const { db } = await requireAdmin();

  const [products, summary] = await Promise.all([
    db.from("products").select("id, title, credit_label, coming_soon, active").order("provider_id").order("sort"),
    db.rpc("inventory_summary"),
  ]);
  const prods = (products.data ?? []).filter((p) => p.active && !p.coming_soon);
  const stats = new Map(
    ((summary.data ?? []) as { product_id: string; available: number; sold: number }[]).map((s) => [
      s.product_id,
      { available: Number(s.available), sold: Number(s.sold) },
    ]),
  );

  return (
    <>
      <PageHeader
        title="Stock"
        sub="Type how many of each pack you have and press Save. Customers never see the number, only Available or Restocking."
      />
      <Panel>
        {prods.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className={th}>Pack</th>
                  <th className={th}>On website</th>
                  <th className={th}>Sold</th>
                  <th className={th}>In stock</th>
                </tr>
              </thead>
              <tbody>
                {prods.map((p) => {
                  const s = stats.get(p.id) ?? { available: 0, sold: 0 };
                  return (
                    <tr key={p.id} className="border-b border-white/[0.04] last:border-0">
                      <td className={`${td} font-medium text-white`}>
                        {p.credit_label} {p.title}
                      </td>
                      <td className={td}>
                        {s.available > 0 ? (
                          <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[11px] font-semibold text-teal">Available</span>
                        ) : (
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/60">Restocking</span>
                        )}
                      </td>
                      <td className={`${td} text-white/50`}>{s.sold}</td>
                      <td className={td}>
                        <ActionForm action={setStock} className="flex items-center gap-2">
                          <input type="hidden" name="product_id" value={p.id} />
                          <input
                            key={s.available}
                            name="count"
                            type="number"
                            inputMode="numeric"
                            min={0}
                            max={999}
                            defaultValue={s.available}
                            aria-label={`Stock for ${p.credit_label} ${p.title}`}
                            className={`${inputCls} !w-24 !py-2 text-center`}
                          />
                          <Submit size="sm">Save</Submit>
                        </ActionForm>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty>No active packs yet. Add products first.</Empty>
        )}
      </Panel>
    </>
  );
}
