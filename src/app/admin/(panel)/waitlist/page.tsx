import { Trash2 } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { deleteWaitlist } from "../../actions";
import { Empty, PageHeader, Panel, fmtDate, td, th } from "@/components/admin/shared";
import { ActionForm, Submit } from "@/components/admin/ui";
import { CopyEmails } from "@/components/admin/CopyEmails";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

export default async function WaitlistPage() {
  const { db } = await requireAdmin();
  const { data } = await db.from("waitlist").select("*, providers(short), products(credit_label)").order("created_at", { ascending: false }).limit(1000);
  const rows = data ?? [];

  return (
    <>
      <PageHeader
        title="Waitlist"
        sub={`${rows.length} sign-ups for coming-soon platforms and credit packs.`}
        action={rows.length ? <CopyEmails emails={rows.map((r) => r.email)} /> : null}
      />
      <Panel>
        {rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className={th}>Email</th>
                  <th className={th}>Interested in</th>
                  <th className={th}>Joined</th>
                  <th className={th} />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-white/[0.04] last:border-0">
                    <td className={td}>{r.email}</td>
                    <td className={td}>
                      {(r.providers as { short: string } | null)?.short ?? r.provider_id}
                      {(r.products as { credit_label: string } | null)?.credit_label && (
                        <span className="ml-1.5 text-white/45">· {(r.products as { credit_label: string }).credit_label}</span>
                      )}
                    </td>
                    <td className={`${td} text-xs text-white/45`}>{fmtDate(r.created_at)}</td>
                    <td className={`${td} text-right`}>
                      <ActionForm action={deleteWaitlist} confirm="Remove this email?">
                        <input type="hidden" name="id" value={r.id} />
                        <Submit variant="danger" size="sm">
                          <Trash2 className="size-3.5" />
                        </Submit>
                      </ActionForm>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <Empty>Nobody on the waitlist yet.</Empty>
        )}
      </Panel>
    </>
  );
}
