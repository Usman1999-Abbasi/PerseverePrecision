import { ImageResponse } from "next/og";
export const alt =
  "Persevere Precision — Precision software. For the work that matters.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 78px",
        background: "#fafaf7",
        fontFamily: "sans-serif",
        color: "#202724",
      }}
    >
      <div
        style={{ fontSize: 24, display: "flex", gap: 16, alignItems: "center" }}
      >
        <span
          style={{
            width: 40,
            height: 46,
            background: "#2458e8",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            fontSize: 32,
          }}
        >
          p
        </span>
        persevere precision
      </div>
      <div
        style={{
          fontSize: 76,
          lineHeight: 1.12,
          letterSpacing: -4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span>Precision software.</span>
        <span>
          For the work <span style={{ color: "#2458e8" }}>that matters.</span>
        </span>
      </div>
      <div
        style={{
          fontSize: 17,
          color: "#626963",
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #dce2d4",
          paddingTop: 24,
        }}
      >
        <span>Workforce. Practice operations. AI automation.</span>
        <span>persevereprecision.com</span>
      </div>
    </div>,
    size,
  );
}
