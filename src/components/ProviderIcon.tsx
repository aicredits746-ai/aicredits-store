import { useId } from "react";

// Simple abstract marks (not official logos). Swap for licensed brand assets later if needed.
export function ProviderIcon({ id, className = "size-5", color }: { id: string; className?: string; color?: string }) {
  // Unique gradient id per icon: a shared id breaks in Safari when the first copy on the page is hidden.
  const grad = `gcp-grad-${useId().replace(/:/g, "")}`;
  switch (id) {
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          {/* a */}
          <path d="M2.2 6.6c.5-.4 1.2-.6 1.9-.6 1.3 0 2 .7 2 1.9V12" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.1 9.2c-.6-.3-1.3-.4-2-.3-1.1.1-1.8.7-1.8 1.6 0 .9.7 1.5 1.6 1.5 1 0 1.8-.6 2.2-1.4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* w */}
          <path d="M7.9 6.2l1.4 5.7 1.6-4.6 1.6 4.6 1.4-5.7" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* s */}
          <path d="M19.4 6.8c-.4-.5-1.1-.8-1.9-.8-1 0-1.8.5-1.8 1.4 0 1.9 4 1 4 3.1 0 .9-.9 1.5-2 1.5-.9 0-1.7-.3-2.2-.9" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* smile + arrow */}
          <path d="M3 15.6c5 3.4 12.6 3.4 17.4.2" stroke="#ffb547" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M18.2 14.6l2.6.9-.7 2.6" stroke="#ffb547" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "gcp":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M7 17a4 4 0 0 1-.6-7.96A6 6 0 0 1 17.7 9.3 4 4 0 0 1 17 17H7z" stroke={`url(#${grad})`} strokeWidth="2.2" strokeLinejoin="round" />
          <defs>
            <linearGradient id={grad} x1="3" y1="6" x2="21" y2="18" gradientUnits="userSpaceOnUse">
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
