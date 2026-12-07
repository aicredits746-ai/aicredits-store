// Tiny GA4 helper. No-ops when NEXT_PUBLIC_GA_ID isn't set.
type Gtag = (cmd: "event", name: string, params?: Record<string, unknown>) => void;

export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  (window as unknown as { gtag?: Gtag }).gtag?.("event", event, params);
}
