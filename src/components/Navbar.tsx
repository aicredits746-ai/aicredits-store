"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Loader2, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import Link, { useLinkStatus } from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links: { href: string; label: string; wide?: boolean; accent?: boolean }[] = [
  { href: "/credits/aws", label: "AWS Credits" },
  { href: "/credits/azure", label: "Azure Credits" },
  { href: "/credits/gcp", label: "GCP Credits" },
  { href: "/credits/openai", label: "OpenAI Credits" },
  { href: "/credits/mongodb", label: "MongoDB Credits" },
  { href: "/products", label: "All Packs", wide: true },
  { href: "/sell", label: "Sell Credits", accent: true },
  { href: "/guides", label: "Guides", wide: true },
];

/** Spinner shown inside a menu link while its page is loading (instant tap feedback). */
function Pending() {
  const { pending } = useLinkStatus();
  return pending ? <Loader2 aria-hidden className="size-4 animate-spin text-teal" /> : null;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Close the menu once the new page is actually on screen (not before), so the tap never "does nothing".
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Warm every menu page in the background once the current page is idle. The mobile menu's
  // links don't exist until it opens, so without this the page is only fetched on tap.
  useEffect(() => {
    const warm = () => {
      for (const l of links) router.prefetch(l.href, { kind: "full" });
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(warm, { timeout: 3000 });
    else setTimeout(warm, 1500);
  }, [router]);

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
          scrolled || open ? "border border-white/10 bg-ink-2/95 shadow-[0_10px_40px_-10px_rgba(0,0,0,.6)] lg:bg-ink-2/70 lg:backdrop-blur-md" : "border border-transparent"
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
                className={`rounded-lg px-2.5 py-2 text-sm whitespace-nowrap transition hover:bg-white/5 xl:px-3 ${l.accent ? "text-amber hover:text-amber" : "text-white/60 hover:text-white"}`}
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

      {/* Mobile menu: CSS-only animation so it opens instantly, even before JS animation code loads */}
      {open && (
        <div className="menu-in mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-ink-2 p-3 shadow-[0_20px_60px_-15px_rgba(0,0,0,.8)] lg:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => l.href === pathname && setOpen(false)}
              className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base hover:bg-white/5 active:bg-white/10 ${l.accent ? "text-amber" : "text-white/80"}`}
            >
              {l.label}
              <Pending />
            </Link>
          ))}
          <Link
            href="/products"
            onClick={() => pathname === "/products" && setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-lime px-4 py-3.5 font-semibold text-ink"
          >
            Get credits <ArrowRight className="size-4" />
            <Pending />
          </Link>
        </div>
      )}
    </header>
  );
}
