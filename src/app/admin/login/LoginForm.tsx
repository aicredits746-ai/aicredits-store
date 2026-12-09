"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as m from "motion/react-m";
import { AlertTriangle, ArrowLeft, CheckCircle2, Loader2, Lock } from "lucide-react";
import { signIn, signOut } from "../actions";
import { Logo } from "@/components/Logo";
import { inputCls } from "@/components/admin/ui";

export function LoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(signIn, null);
  const params = useSearchParams();
  const notAdmin = params.get("error") === "not_admin";
  const loggedOut = params.get("logged_out") === "1";
  const router = useRouter();
  // Next keeps this page alive after leaving it, so the last sign-in result survives a later logout.
  // Remember which result was already welcomed so it plays once per sign-in, not again after logout.
  const [welcomed, setWelcomed] = useState<typeof state>(null);
  const welcome = state?.ok && state !== welcomed ? state.message : null;

  // After a successful sign-in: show the welcome loader briefly, then open the dashboard.
  useEffect(() => {
    if (!welcome) return;
    router.prefetch("/admin");
    // One transition: the flag flips only when the dashboard is shown, so the form never flashes.
    const t = setTimeout(() => {
      startTransition(() => {
        setWelcomed(state);
        router.replace("/admin");
      });
    }, 1400);
    return () => clearTimeout(t);
  }, [welcome, state, router]);

  if (welcome) return <WelcomeBack name={welcome} />;

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="ring-glow glass relative w-full max-w-sm rounded-3xl p-7 sm:p-8"
    >
      <Link href="/" aria-label="AI Credit Shop home" className="inline-block">
        <Logo />
      </Link>
      <h1 className="font-display mt-8 text-2xl font-bold text-white">Admin sign in</h1>
      <p className="mt-1 text-sm text-white/45">Manage products, stock and orders.</p>

      {loggedOut && !notAdmin && (
        <div role="status" className="mt-5 flex items-center gap-2 rounded-xl border border-teal/30 bg-teal/10 p-3 text-sm text-teal">
          <CheckCircle2 className="size-4 shrink-0" />
          You’ve been logged out.
        </div>
      )}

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
            <button className="w-full rounded-xl border border-white/10 py-3 text-sm text-white/80 hover:bg-white/5">Log out</button>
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

      <div className="mt-6 border-t border-white/[0.07] pt-5">
        <Link
          href="/"
          className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-medium text-white/75 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          Back to website
        </Link>
      </div>
    </m.div>
  );
}

/** Short full-screen "Welcome back" loader shown between sign-in and the dashboard. */
function WelcomeBack({ name }: { name: string }) {
  return (
    <div role="status" aria-live="polite" className="fixed inset-0 z-50 grid place-items-center bg-ink">
      <div aria-hidden className="absolute top-1/3 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-lime/10 glow" />
      <m.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center text-center"
      >
        <m.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}>
          <Logo />
        </m.div>
        <p className="mt-8 text-sm tracking-wide text-white/50">Welcome back,</p>
        <m.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="font-display text-gradient mt-1 text-4xl font-bold"
        >
          {name}
        </m.h1>
        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <m.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
            className="h-full rounded-full bg-gradient-to-r from-lime via-teal to-sky"
          />
        </div>
        <p className="mt-3 text-xs text-white/40">Opening your dashboard…</p>
      </m.div>
    </div>
  );
}
