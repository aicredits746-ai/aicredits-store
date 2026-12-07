"use client";

import { useActionState, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell, Check, Loader2 } from "lucide-react";
import { joinWaitlist } from "@/app/actions";

/** "Notify me" button that expands into an email field and joins the waitlist. */
export function WaitlistForm({ provider, product, color = "#c8ff4d", label = "Notify me at launch" }: { provider: string; product?: string; color?: string; label?: string }) {
  const [state, action, pending] = useActionState(joinWaitlist, null);
  const [open, setOpen] = useState(false);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state?.ok ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 rounded-xl border border-teal/30 bg-teal/10 py-3 text-sm font-medium text-teal"
        >
          <Check className="size-4" /> {state.message}
        </motion.div>
      ) : open ? (
        <motion.form key="form" action={action} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
          <input type="hidden" name="provider" value={provider} />
          {product && <input type="hidden" name="product" value={product} />}
          <div className="flex gap-2">
            <label className="sr-only" htmlFor={`wl-${provider}-${product ?? "all"}`}>
              Email address
            </label>
            <input
              id={`wl-${provider}-${product ?? "all"}`}
              name="email"
              type="email"
              required
              autoFocus
              placeholder="you@company.com"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-ink px-3.5 py-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-white/30"
            />
            <button disabled={pending} className="grid shrink-0 place-items-center rounded-xl px-4 text-sm font-semibold text-ink disabled:opacity-60" style={{ background: color }}>
              {pending ? <Loader2 className="size-4 animate-spin" /> : "Join"}
            </button>
          </div>
          {state && !state.ok && <p className="text-xs text-red-400">{state.message}</p>}
        </motion.form>
      ) : (
        <motion.button
          key="btn"
          type="button"
          onClick={() => setOpen(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 py-3 text-sm font-medium text-white/85 transition hover:bg-white/5"
        >
          <Bell className="size-4" /> {label}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
