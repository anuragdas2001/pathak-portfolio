import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#0b0d12",
          color: "#e2e7f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "20px", color: "#38bdf8" }}>
          <span>00 → 09 // THE JOURNEY</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "72px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Anurag Das
          </div>
          <div style={{ fontSize: "28px", color: "#a1abbe", maxWidth: "900px" }}>
            School · College · Media · Communication · Teaching · MCA &amp; Security · BDM &amp; HR · LLB · Future
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {[
            "#f59e0b",
            "#14b8a6",
            "#fb923c",
            "#a78bfa",
            "#34d399",
            "#00ff9c",
            "#eab308",
            "#fda4af",
            "#38bdf8",
          ].map((color) => (
            <div
              key={color}
              style={{
                width: "48px",
                height: "8px",
                borderRadius: "4px",
                backgroundColor: color,
              }}
            />
          ))}
        </div>
      </div>
    ),
    size
  );
}

