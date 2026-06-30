import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Zivanta | Tradition in Every Sip";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F9F7F2",
          color: "#2A1F1B",
          position: "relative",
          overflow: "hidden",
          fontFamily: "serif"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(212,175,55,.22), transparent 35%), linear-gradient(315deg, rgba(125,31,45,.12), transparent 42%)"
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            padding: 80,
            textAlign: "center"
          }}
        >
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#7D1F2D" }}>ZIVANTA</div>
          <div style={{ fontSize: 96, lineHeight: 1, maxWidth: 920 }}>Tradition in Every Sip</div>
          <div style={{ fontSize: 30, color: "#6E625B", maxWidth: 780 }}>
            Naturally Fermented. Traditionally Crafted.
          </div>
        </div>
      </div>
    ),
    size
  );
}
