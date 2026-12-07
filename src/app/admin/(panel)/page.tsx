import Link from "next/link";
import { AlertTriangle, ArrowRight, Boxes, Clock, DollarSign, Inbox, Mail } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { Badge, Empty, PageHeader, Panel, fmtDate, fmtUsd, td, th } from "@/components/admin/shared";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

export default async function Dashboard() {
  const { db, user } = await requireAdmin();

  const [statsRes, stock, products, recent] = await Promise.all([
    db.rpc("admin_stats").single(),
    db.rpc("inventory_summary"),
    db.from("products").select("id, title, credit_label, provider_id, active"),
    db
      .from("orders")
      .select("id, email, amount_usd, status, created_at, products(title, credit_label)")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const stats = (statsRes.data ?? { revenue: 0, awaiting: 0, waitlist: 0, new_leads: 0 }) as { revenue: number; awaiting: number; waitlist: number; new_leads: number };
  const revenue = Number(stats.revenue);
  const pending = Number(stats.awaiting);
  const stockMap = new Map<string, number>((stock.data ?? []).map((s: { product_id: string; available: number }) => [s.product_id, Number(s.available)]));
  const totalStock = [...stockMap.values()].reduce((a, b) => a + b, 0);
  const low = (products.data ?? []).filter((p) => p.active && (stockMap.get(p.id) ?? 0) < 5);

  const cards = [
    { label: "Revenue", value: fmtUsd(revenue), icon: DollarSign, tint: "text-lime bg-lime/10" },
    { label: "Awaiting delivery", value: pending, icon: Clock, tint: "text-amber bg-amber/10", href: "/admin/orders?status=paid" },
    { label: "Items in stock", value: totalStock, icon: Boxes, tint: "text-teal bg-teal/10", href: "/admin/inventory" },
    { label: "New leads", value: Number(stats.new_leads ?? 0), icon: Inbox, tint: "text-sky bg-sky/10", href: "/admin/leads" },
    { label: "Waitlist", value: Number(stats.waitlist), icon: Mail, tint: "text-[#ff8a5c] bg-[#ff8a5c]/10", href: "/admin/waitlist" },
  ];

  return (
    <>
      <PageHeader title="Dashboard" sub={`Signed in as ${user.email}`} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((c) => {
          const body = (
            <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition hover:border-white/15 sm:p-5">
              <div className={`grid size-9 place-items-center rounded-lg ${c.tint}`}>
                <c.icon className="size-4" />
              </div>
              <div className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">{c.value}</div>
              <div className="mt-1 text-xs text-white/45">{c.label}</div>
            </div>
          );
          return c.href ? (
            <Link key={c.label} href={c.href}>
              {body}
            </Link>
          ) : (
            <div key={c.label}>{body}</div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Panel title="Recent orders">
          {recent.data?.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px]">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className={th}>Customer</th>
                    <th className={th}>Product</th>
                    <th className={th}>Amount</th>
                    <th className={th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.data.map((o) => {
                    const p = o.products as unknown as { title: string; credit_label: string } | null;
                    return (
                      <tr key={o.id} className="border-b border-white/[0.04] last:border-0">
                        <td className={td}>
                          <div className="max-w-[180px] truncate">{o.email}</div>
                          <div className="text-[11px] text-white/35">{fmtDate(o.created_at)}</div>
                        </td>
                        <td className={td}>{p ? `${p.credit_label} ${p.title}` : "—"}</td>
                        <td className={td}>{fmtUsd(Number(o.amount_usd))}</td>
                        <td className={td}>
                          <Badge status={o.status} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>No orders yet.</Empty>
          )}
          <Link href="/admin/orders" className="flex items-center justify-center gap-1.5 border-t border-white/[0.06] py-3 text-sm text-white/50 hover:text-lime">
            All orders <ArrowRight className="size-3.5" />
          </Link>
        </Panel>

        <Panel title="Low stock (under 5)">
          {low.length ? (
            <ul className="divide-y divide-white/[0.05]">
              {low.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm text-white">
                      {p.credit_label} {p.title}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-amber">
                      <AlertTriangle className="size-3" /> {stockMap.get(p.id) ?? 0} left
                    </div>
                  </div>
                  <Link href={`/admin/inventory?product=${p.id}`} className="shrink-0 rounded-lg bg-lime px-3 py-1.5 text-xs font-semibold text-ink">
                    Restock
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Empty>All products are well stocked.</Empty>
          )}
        </Panel>
      </div>
    </>
  );
}
