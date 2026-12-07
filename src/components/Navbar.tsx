"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import Link from "next/link";

const links: { href: string; label: string; wide?: boolean }[] = [
  { href: "/credits/aws", label: "AWS Credits" },
  { href: "/credits/azure", label: "Azure Credits" },
  { href: "/credits/gcp", label: "GCP Credits" },
  { href: "/credits/openai", label: "OpenAI Credits" },
  { href: "/credits/mongodb", label: "MongoDB Credits" },
  { href: "/products", label: "All Packs" },
  { href: "/guides", label: "Guides", wide: true },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-5 ${
          scrolled ? "glass shadow-[0_10px_40px_-10px_rgba(0,0,0,.6)]" : "border border-transparent"
        }`}
      >
        <Link href="/">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <li key={l.href} className={l.wide ? "hidden xl:block" : undefined}>
              <Link
                href={l.href}
                className="rounded-lg px-2.5 py-2 text-sm whitespace-nowrap text-white/60 transition hover:bg-white/5 hover:text-white xl:px-3"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/products"
            className="group hidden shrink-0 items-center gap-1.5 rounded-xl bg-lime px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-ink transition hover:shadow-[0_0_30px_-4px_var(--lime)] sm:flex"
          >
            Get credits
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-xl border border-white/10 text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
          >
            {links.map((l, i) => (
              <m.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3.5 text-base text-white/80 hover:bg-white/5">
                  {l.label}
                </Link>
              </m.div>
            ))}
            <Link
              href="/products"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-lime px-4 py-3.5 font-semibold text-ink"
            >
              Get credits <ArrowRight className="size-4" />
            </Link>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
