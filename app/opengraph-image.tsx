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
          background: "#0B0B0B",
          color: "#F7F4EC",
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
              "linear-gradient(135deg, rgba(200,135,43,.28), transparent 35%), linear-gradient(315deg, rgba(89,107,45,.22), transparent 42%)"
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
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#D4AF37" }}>ZIVANTA</div>
          <div style={{ fontSize: 96, lineHeight: 1, maxWidth: 920 }}>Tradition in Every Sip</div>
          <div style={{ fontSize: 30, color: "#C5C5C5", maxWidth: 780 }}>
            Naturally Fermented. Traditionally Crafted.
          </div>
        </div>
      </div>
    ),
    size
  );
}
