import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createSessionClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/env";

/** Returns a session-bound Supabase client for a verified admin, or redirects. */
export async function requireAdmin() {
  await connection(); // always per-request, never prerendered
  if (!isSupabaseConfigured) redirect("/admin/login");
  const db = await createSessionClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: isAdmin } = await db.rpc("is_admin");
  if (!isAdmin) redirect("/admin/login?error=not_admin");

  return { db, user };
}
