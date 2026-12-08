"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";

/**
 * Content is ALWAYS visible in the server HTML. Only after the page is running,
 * elements that are still below the screen get hidden and then faded in when they
 * scroll into view. If JS is slow, blocked, or the browser is odd (iOS Safari),
 * the worst case is "no animation" — never "blank section".
 */
// One shared, rAF-throttled scroll check for every pending element. (A plain
// position check is more dependable on iOS Safari than IntersectionObserver.)
const pending = new Set<HTMLElement>();
let ticking = false;

function check() {
  ticking = false;
  const limit = window.innerHeight - 40;
  for (const el of pending) {
    if (el.getBoundingClientRect().top < limit) {
      el.classList.add("reveal-in");
      pending.delete(el);
      // Once played, drop the helper classes so the element is back to normal.
      const ms = parseFloat(el.style.transitionDelay || "0") * 1000 + 900;
      setTimeout(() => {
        el.classList.remove("reveal-pending", "reveal-in", "reveal-up", "reveal-pop", "reveal-pop-sm");
        el.style.transitionDelay = "";
      }, ms);
    }
  }
  if (!pending.size) stop();
}
function schedule() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(check);
  }
}
function start() {
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
}
function stop() {
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", schedule);
}

export type RevealKind = "up" | "pop" | "pop-sm";

export function useReveal<T extends HTMLElement>(ref: RefObject<T | null>, delay = 0, kind: RevealKind = "up") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on (or above) the screen: leave it alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.style.transitionDelay = `${delay}s`;
    el.classList.add("reveal-pending", `reveal-${kind}`);
    if (!pending.size) start();
    pending.add(el);
    return () => {
      pending.delete(el);
      if (!pending.size) stop();
      el.classList.remove("reveal-pending", "reveal-in", `reveal-${kind}`);
    };
  }, [ref, delay, kind]);
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, delay);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <div className="font-mono text-xs tracking-[0.25em] text-lime uppercase">{eyebrow}</div>
      <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-white/55 sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
