export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid size-9 place-items-center rounded-xl bg-gradient-to-br from-lime via-teal to-sky">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
          <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" stroke="#05080b" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 8v8M8.5 10l3.5-2 3.5 2" stroke="#05080b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-white">
        AI<span className="text-lime">Credit</span>Shop
      </span>
    </span>
  );
}
