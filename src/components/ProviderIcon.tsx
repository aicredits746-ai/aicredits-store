// Simple abstract marks (not official logos). Swap for licensed brand assets later if needed.
export function ProviderIcon({ id, className = "size-5", color }: { id: string; className?: string; color?: string }) {
  switch (id) {
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M4 15c4.5 3 11.5 3 16 0" stroke="#ffb547" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M17 13.5l3 1.5-1 3" stroke="#ffb547" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 11l2.5-6 2.5 6M7 9h3M13 5l1.5 6 1.5-4 1.5 4L19 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "gcp":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M7 17a4 4 0 0 1-.6-7.96A6 6 0 0 1 17.7 9.3 4 4 0 0 1 17 17H7z" stroke="url(#gcp-grad)" strokeWidth="2.2" strokeLinejoin="round" />
          <defs>
            <linearGradient id="gcp-grad" x1="3" y1="6" x2="21" y2="18">
              <stop stopColor="#ff5f57" />
              <stop offset=".35" stopColor="#ffc531" />
              <stop offset=".65" stopColor="#2ee67a" />
              <stop offset="1" stopColor="#3ec5ff" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "azure":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M10 4h4L8 20H3l7-16z" fill="#4d8bff" />
          <path d="M14.5 8l6.5 12h-11l5-3.5-3-5L14.5 8z" fill="#7fb2ff" />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          {[0, 60, 120].map((r) => (
            <ellipse key={r} cx="12" cy="12" rx="8.5" ry="3.6" stroke="#2ee6b8" strokeWidth="1.7" transform={`rotate(${r} 12 12)`} />
          ))}
          <circle cx="12" cy="12" r="1.8" fill="#fff" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 2.5c3.6 3.7 5.4 7.2 5.2 10.4-.2 3.4-2.3 5.6-5.2 6.8-2.9-1.2-5-3.4-5.2-6.8C6.6 9.7 8.4 6.2 12 2.5z" fill="#00ed64" fillOpacity=".18" stroke="#00ed64" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 6v15.5" stroke="#00ed64" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          {[0, 45, 90, 135].map((r) => (
            <path key={r} d="M12 3.5v17" stroke="#ff8a5c" strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${r} 12 12)`} />
          ))}
        </svg>
      );
    default:
      // Providers added later from the admin panel get a monogram.
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect x="2" y="2" width="20" height="20" rx="6" fill={color ?? "#c8ff4d"} opacity=".2" />
          <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="700" fill={color ?? "#c8ff4d"}>
            {id.slice(0, 1).toUpperCase()}
          </text>
        </svg>
      );
  }
}
