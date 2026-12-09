// Server-safe presentational helpers for the admin panel.
import type { ReactNode } from "react";

export function PageHeader({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-white/45">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Panel({ children, className = "", title }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <section className={`rounded-2xl border border-white/[0.08] bg-white/[0.02] ${className}`}>
      {title && <h2 className="border-b border-white/[0.06] px-5 py-4 text-sm font-semibold text-white">{title}</h2>}
      {children}
    </section>
  );
}

const statusColors: Record<string, string> = {
  available: "bg-teal/15 text-teal",
  delivered: "bg-teal/15 text-teal",
  paid: "bg-sky/15 text-sky",
  pending: "bg-amber/15 text-amber",
  reserved: "bg-amber/15 text-amber",
  sold: "bg-white/10 text-white/60",
  replaced: "bg-white/10 text-white/50",
  disabled: "bg-red-500/15 text-red-300",
  refunded: "bg-red-500/15 text-red-300",
  cancelled: "bg-red-500/15 text-red-300",
  active: "bg-teal/15 text-teal",
  hidden: "bg-white/10 text-white/50",
  soon: "bg-[#ff8a5c]/15 text-[#ff8a5c]",
  new: "bg-lime/15 text-lime",
  sell: "bg-amber/15 text-amber",
  contacted: "bg-sky/15 text-sky",
  won: "bg-teal/15 text-teal",
  lost: "bg-white/10 text-white/50",
  quote: "bg-lime/15 text-lime",
  alerts: "bg-white/10 text-white/60",
};

export function Badge({ status }: { status: string }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize ${statusColors[status] ?? "bg-white/10 text-white/60"}`}>
      {status}
    </span>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="px-5 py-12 text-center text-sm text-white/40">{children}</div>;
}

export const th = "px-4 py-3 text-left text-[11px] font-semibold tracking-wider text-white/40 uppercase";
export const td = "px-4 py-3 text-sm text-white/80 align-middle";

export const fmtUsd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
export const fmtDate = (s: string) =>
  new Date(s).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
