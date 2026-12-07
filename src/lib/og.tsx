import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared 1200×630 social card renderer. */
export function renderOg({ eyebrow, title, sub, accent = "#c8ff4d" }: { eyebrow: string; title: string; sub: string; accent?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#05080b",
          backgroundImage: `radial-gradient(circle at 85% 10%, ${accent}55, transparent 45%), radial-gradient(circle at 0% 100%, #2ee6b833, transparent 50%)`,
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "linear-gradient(135deg, #c8ff4d, #2ee6b8, #3ec5ff)",
              display: "flex",
            }}
          />
          <div style={{ fontSize: 34, fontWeight: 700, display: "flex" }}>
            AI<span style={{ color: "#c8ff4d" }}>Credit</span>Shop
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: accent }}>{eyebrow}</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 1000 }}>{title}</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.65)", maxWidth: 950 }}>{sub}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "rgba(255,255,255,0.8)" }}>
          {["$1K – $100K credits", "Pay with crypto", "Instant delivery", "Replacement guarantee"].map((t) => (
            <div key={t} style={{ display: "flex", padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.15)" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
