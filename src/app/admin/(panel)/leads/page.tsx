import Link from "next/link";
import { Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { deleteLead, setLeadStatus } from "../../actions";
import { Badge, Empty, PageHeader, Panel, fmtDate, td, th } from "@/components/admin/shared";
import { ActionForm, Submit } from "@/components/admin/ui";
import { CopyEmails } from "@/components/admin/CopyEmails";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

const TABS = ["new", "contacted", "won", "lost", "all"] as const;
const KINDS = ["all", "quote", "sell", "alerts"] as const;

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const sp = await searchParams;
  const status = typeof sp.status === "string" ? sp.status : "new";
  const kind = typeof sp.kind === "string" ? sp.kind : "all";
  const { db } = await requireAdmin();

  let q = db.from("leads").select("*").order("created_at", { ascending: false }).limit(500);
  if (status !== "all") q = q.eq("status", status);
  if (kind !== "all") q = q.eq("kind", kind);
  const { data } = await q;
  const rows = data ?? [];
  const href = (patch: Record<string, string>) => `/admin/leads?${new URLSearchParams({ status, kind, ...patch })}`;

  return (
    <>
      <PageHeader
        title="Leads"
        sub="Quote requests, sell-your-credits offers and restock-alert sign-ups from the website."
        action={rows.length ? <CopyEmails emails={rows.map((r) => r.email)} /> : null}
      />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02] p-1">
          {TABS.map((s) => (
            <Link key={s} href={href({ status: s })} className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${status === s ? "bg-lime text-ink" : "text-white/55 hover:text-white"}`}>
              {s}
            </Link>
          ))}
        </div>
        <div className="flex gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1">
          {KINDS.map((k) => (
            <Link key={k} href={href({ kind: k })} className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${kind === k ? "bg-white text-ink" : "text-white/55 hover:text-white"}`}>
              {k === "alerts" ? "Restock alerts" : k === "sell" ? "Selling to us" : k}
            </Link>
          ))}
        </div>
      </div>
      <Panel>
        {rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className={th}>Contact</th>
                  <th className={th}>Request</th>
                  <th className={th}>Source</th>
                  <th className={th}>Status</th>
                  <th className={th} />
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => (
                  <tr key={l.id} className="border-b border-white/[0.04] align-top last:border-0">
                    <td className={td}>
                      <div className="font-medium text-white">{l.name || l.email}</div>
                      {l.name && <div className="text-xs text-white/50">{l.email}</div>}
                      {l.telegram && (
                        <a href={`https://t.me/${l.telegram}`} target="_blank" rel="noreferrer" className="text-xs text-teal hover:underline">
                          @{l.telegram}
                        </a>
                      )}
                      <div className="text-[11px] text-white/35">{fmtDate(l.created_at)}</div>
                    </td>
                    <td className={`${td} max-w-[320px]`}>
                      <Badge status={l.kind === "sell" || l.message?.startsWith("[SELL]") ? "sell" : l.kind === "quote" ? "quote" : "alerts"} />
                      {(l.platform || l.amount) && (
                        <div className="mt-1 text-white">
                          {[l.platform, l.amount].filter(Boolean).join(" · ")}
                        </div>
                      )}
                      {l.message && <p className="mt-1 text-xs whitespace-pre-line text-white/55">{l.message}</p>}
                    </td>
                    <td className={`${td} font-mono text-xs text-white/45`}>{l.source ?? "—"}</td>
                    <td className={td}>
                      <Badge status={l.status} />
                    </td>
                    <td className={`${td} text-right`}>
                      <div className="flex flex-wrap justify-end gap-1">
                        {(["contacted", "won", "lost"] as const)
                          .filter((s) => s !== l.status)
                          .map((s) => (
                            <ActionForm key={s} action={setLeadStatus}>
                              <input type="hidden" name="id" value={l.id} />
                              <input type="hidden" name="status" value={s} />
                              <Submit variant="ghost" size="sm" className="capitalize">{s}</Submit>
                            </ActionForm>
                          ))}
                        <ActionForm action={deleteLead} confirm="Delete this lead?">
                          <input type="hidden" name="id" value={l.id} />
                          <Submit variant="danger" size="sm"><Trash2 className="size-3.5" /></Submit>
                        </ActionForm>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty>No leads here yet.</Empty>
        )}
      </Panel>
    </>
  );
}
