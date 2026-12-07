"use client";

import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { CheckCircle2, Copy, Eye, EyeOff, Loader2, XCircle } from "lucide-react";
import type { ActionState } from "@/app/admin/actions";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

const TOAST_EVENT = "admin:toast";

/** Form bound to a server action; shows a toast with the result. */
export function ActionForm({
  action,
  children,
  className,
  confirm,
  resetOnSuccess,
  onSuccess,
}: {
  action: Action;
  children: ReactNode;
  className?: string;
  confirm?: string;
  resetOnSuccess?: boolean;
  onSuccess?: () => void;
}) {
  const [state, formAction] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state) return;
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: state }));
    if (state.ok) {
      if (resetOnSuccess) ref.current?.reset();
      onSuccess?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form
      ref={ref}
      action={formAction}
      className={className}
      onSubmit={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      {children}
    </form>
  );
}

export function Toaster() {
  const [toast, setToast] = useState<{ ok: boolean; message: string; key: number } | null>(null);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ ok: boolean; message: string }>).detail;
      setToast({ ...d, key: Date.now() });
      clearTimeout(t);
      t = setTimeout(() => setToast(null), 3500);
    };
    window.addEventListener(TOAST_EVENT, on);
    return () => window.removeEventListener(TOAST_EVENT, on);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.key}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-2xl backdrop-blur ${
              toast.ok ? "border-teal/30 bg-[#06201a]/95 text-teal" : "border-red-500/30 bg-[#2a0a0a]/95 text-red-300"
            }`}
          >
            {toast.ok ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
            {toast.message}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Submit({
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "ghost" | "danger";
  size?: "sm" | "md";
  className?: string;
}) {
  const { pending } = useFormStatus();
  const styles = {
    primary: "bg-lime text-ink hover:brightness-110",
    ghost: "border border-white/10 text-white/80 hover:bg-white/5 hover:text-white",
    danger: "border border-red-500/25 text-red-300 hover:bg-red-500/10",
  }[variant];
  const sz = size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-4 py-2.5 text-sm";
  return (
    <button
      disabled={pending}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold whitespace-nowrap transition disabled:opacity-50 ${styles} ${sz} ${className}`}
    >
      {pending && <Loader2 className="size-3.5 animate-spin" />}
      {children}
    </button>
  );
}

export const inputCls =
  "w-full rounded-lg border border-white/10 bg-ink px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-lime/60";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-white/55">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-white/35">{hint}</span>}
    </label>
  );
}

export function Toggle({ name, defaultChecked, label }: { name: string; defaultChecked?: boolean; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-white/75 select-none">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="relative h-5 w-9 rounded-full bg-white/10 transition peer-checked:bg-lime after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-4" />
      {label}
    </label>
  );
}

export function Secret({ value }: { value: string }) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <span className="inline-flex max-w-full items-center gap-1.5">
      <code className="truncate rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-white/75">
        {show ? value : "•".repeat(Math.min(18, Math.max(8, value.length)))}
      </code>
      <button type="button" onClick={() => setShow((s) => !s)} className="text-white/40 hover:text-white" aria-label="Toggle reveal">
        {show ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
      </button>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        }}
        className={copied ? "text-teal" : "text-white/40 hover:text-white"}
        aria-label="Copy"
      >
        {copied ? <CheckCircle2 className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
    </span>
  );
}
