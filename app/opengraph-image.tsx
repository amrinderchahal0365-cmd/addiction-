import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Addiction Fitness Factory — Premium Gym in Sangrur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background:
            "radial-gradient(60% 60% at 50% 30%, rgba(212,175,55,0.35) 0%, rgba(255,107,0,0.15) 35%, rgba(5,5,5,0) 70%), #050505",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 18,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#A1A1AA",
          }}
        >
          Premium Gym · Sangrur, Punjab
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ fontSize: 110, fontWeight: 900, lineHeight: 1, letterSpacing: -3 }}>
            Transform your body.
          </div>
          <div
            style={{
              fontSize: 110,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -3,
              backgroundImage: "linear-gradient(90deg,#D4AF37,#FFB347,#FF6B00)",
              backgroundClip: "text",
              color: "transparent",
              fontStyle: "italic",
            }}
          >
            Build your legacy.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#A1A1AA",
          }}
        >
          <span>Addiction Fitness Factory</span>
          <span style={{ color: "#D4AF37" }}>addictionfitnessfactory.in</span>
        </div>
      </div>
    ),
    size,
  );
}
