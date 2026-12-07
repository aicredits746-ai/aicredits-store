import { requireAdmin } from "@/lib/auth";
import { Badge, Empty, PageHeader } from "@/components/admin/shared";
import { ProviderEditor, type ProviderRow } from "@/components/admin/ProviderEditor";
import { ProviderIcon } from "@/components/ProviderIcon";

// Private, per-request admin page: blocking until the session check finishes is intended.
export const instant = false;

export default async function ProvidersPage() {
  const { db } = await requireAdmin();
  const { data } = await db.from("providers").select("*").order("sort");
  const rows = (data ?? []) as ProviderRow[];

  return (
    <>
      <PageHeader title="Platforms" sub="Platform cards on the website. Turn off “Coming soon” to launch Claude." action={<ProviderEditor />} />
      {rows.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((p) => (
            <div key={p.id} className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-start justify-between">
                <div className="grid size-12 place-items-center rounded-xl border" style={{ background: `${p.color}14`, borderColor: `${p.color}33` }}>
                  <ProviderIcon id={p.id} color={p.color} className="size-6" />
                </div>
                <div className="flex gap-1.5">
                  {p.coming_soon && <Badge status="soon" />}
                  <Badge status={p.active ? "active" : "hidden"} />
                </div>
              </div>
              <h3 className="font-display mt-4 text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1 line-clamp-2 flex-1 text-sm text-white/45">{p.description || p.tagline}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-xs text-white/30">
                  {p.id} · #{p.sort}
                </span>
                <ProviderEditor provider={p} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Empty>No platforms yet.</Empty>
      )}
    </>
  );
}
