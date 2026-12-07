import { connection } from "next/server";
import { LogOut, UserRound } from "lucide-react";
import { signOut } from "@/app/admin/actions";
import { createSessionClient } from "@/lib/supabase/server";

/** Desktop top bar for the admin area: who is signed in + a clear Log out button. */
export async function AdminTopBar() {
  await connection(); // per-request: reads the session cookie
  const db = await createSessionClient();
  const {
    data: { user },
  } = await db.auth.getUser();

  return <AdminTopBarView email={user?.email ?? ""} />;
}

export function AdminTopBarView({ email }: { email: string }) {
  return (
    <div className="mb-6 hidden h-11 items-center justify-end gap-3 lg:flex">
      {email && (
        <span className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white/60">
          <UserRound className="size-4 text-lime" aria-hidden />
          {email}
        </span>
      )}
      <form action={signOut}>
        <button
          type="submit"
          className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-400/[0.06] px-4 py-2 text-sm font-semibold text-red-300 transition hover:border-red-400/60 hover:bg-red-400/15"
        >
          <LogOut className="size-4" aria-hidden /> Log out
        </button>
      </form>
    </div>
  );
}
