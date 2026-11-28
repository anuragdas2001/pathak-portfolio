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
          backgroundColor: "#0d0e10",
          color: "#e8e6e1",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: "18px", color: "#8b8f98", fontFamily: "monospace" }}>
          00 → 09 · THE JOURNEY
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "76px", fontWeight: 400, letterSpacing: "-0.02em" }}>
            Anurag Das
          </div>
          <div style={{ fontSize: "26px", color: "#8b8f98", maxWidth: "920px", fontFamily: "sans-serif" }}>
            School · College · Media · Communication · Teaching · MCA · BDM &amp; HR · LLB · Future
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          {[
            "#d9b46a",
            "#6fb3c2",
            "#e08a5f",
            "#a79bd6",
            "#8fbf91",
            "#5fd1a5",
            "#7fa4d9",
            "#c27b86",
            "#e6d3a3",
          ].map((color) => (
            <div
              key={color}
              style={{
                width: "44px",
                height: "4px",
                borderRadius: "2px",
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
