"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { AlertTriangle, Loader2, Lock } from "lucide-react";
import { signIn, signOut } from "../actions";
import { Logo } from "@/components/Logo";
import { inputCls } from "@/components/admin/ui";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(signIn, null);
  const notAdmin = useSearchParams().get("error") === "not_admin";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="ring-glow glass relative w-full max-w-sm rounded-3xl p-7 sm:p-8"
    >
      <Logo />
      <h1 className="font-display mt-8 text-2xl font-bold text-white">Admin sign in</h1>
      <p className="mt-1 text-sm text-white/45">Manage products, stock and orders.</p>

      {!configured && (
        <div className="mt-5 flex gap-2 rounded-xl border border-amber/30 bg-amber/10 p-3 text-xs text-amber">
          <AlertTriangle className="size-4 shrink-0" />
          Supabase isn’t configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local and restart.
        </div>
      )}

      {notAdmin ? (
        <div className="mt-6 space-y-4">
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            This account isn’t an admin. Ask the owner to add you to the <code>admins</code> table.
          </p>
          <form action={signOut}>
            <button className="w-full rounded-xl border border-white/10 py-3 text-sm text-white/80 hover:bg-white/5">Sign out</button>
          </form>
        </div>
      ) : (
        <form action={action} className="mt-6 space-y-3">
          <input name="email" type="email" required placeholder="Email" autoComplete="email" className={inputCls} />
          <input name="password" type="password" required placeholder="Password" autoComplete="current-password" className={inputCls} />
          {state && !state.ok && <p className="text-sm text-red-400">{state.message}</p>}
          <button
            disabled={pending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime py-3 font-semibold text-ink transition hover:shadow-[0_0_40px_-8px_var(--lime)] disabled:opacity-60"
          >
            {pending ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />}
            Sign in
          </button>
        </form>
      )}
    </motion.div>
  );
}
