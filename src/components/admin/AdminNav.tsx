"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Boxes, Inbox, ClipboardList, Cloud, ExternalLink, LayoutDashboard, LogOut, Mail, Package } from "lucide-react";
import { signOut } from "@/app/admin/actions";
import { Logo } from "../Logo";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/providers", label: "Platforms", icon: Cloud },
  { href: "/admin/waitlist", label: "Waitlist", icon: Mail },
];

export function AdminNav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-white/[0.06] bg-ink-2/60 p-4 lg:flex">
        <Link href="/admin" className="px-2 py-2">
          <Logo />
        </Link>
        <div className="mt-1 px-2 font-mono text-[10px] tracking-[0.25em] text-white/30 uppercase">Admin</div>
        <nav className="mt-6 space-y-1">
          {items.map((it) => {
            const active = isActive(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                  active ? "text-ink" : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                {active && <motion.span layoutId="admin-nav" className="absolute inset-0 rounded-xl bg-lime" transition={{ type: "spring", duration: 0.45 }} />}
                <it.icon className="relative size-4" />
                <span className="relative font-medium">{it.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto space-y-1">
          <Link href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/50 hover:bg-white/5 hover:text-white">
            <ExternalLink className="size-4" /> View site
          </Link>
          <form action={signOut}>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/50 hover:bg-white/5 hover:text-red-300">
              <LogOut className="size-4" /> Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink/90 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/admin">
            <Logo />
          </Link>
          <form action={signOut}>
            <button className="grid size-9 place-items-center rounded-lg border border-white/10 text-white/60" aria-label="Sign out">
              <LogOut className="size-4" />
            </button>
          </form>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3">
          {items.map((it) => {
            const active = isActive(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium ${
                  active ? "bg-lime text-ink" : "bg-white/[0.04] text-white/60"
                }`}
              >
                <it.icon className="size-3.5" />
                {it.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
