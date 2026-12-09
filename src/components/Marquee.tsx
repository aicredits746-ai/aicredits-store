const highlight = new Set(["We buy credits too", "Sell your unused credits"]);

const items = [
  "We buy credits too",
  "Instant delivery",
  "Replacement guarantee",
  "Up to 60% off",
  "$1K to $100K in credits",
  "Verified credits",
  "24/7 Telegram support",
  "DM to buy",
  "Bulk pricing",
  "Sell your unused credits",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-white/[0.06] bg-white/[0.015] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-10">
          {row.map((t, i) => (
            <span key={i} className={`flex items-center gap-10 font-display text-sm whitespace-nowrap sm:text-base ${highlight.has(t) ? "font-semibold text-amber" : "text-white/55"}`}>
              {t}
              <span className="size-1.5 rounded-full bg-lime/70" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
