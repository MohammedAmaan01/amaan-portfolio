import { ImageResponse } from "next/og";

export const alt =
  "Mohammed Amaan — engineer, builder and content creator from Hyderabad";
export const size = { width: 1200, height: 630 };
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
          padding: "64px 72px",
          background:
            "radial-gradient(ellipse at 78% 22%, rgba(71,123,255,0.34), transparent 55%), radial-gradient(ellipse at 88% 82%, rgba(150,92,255,0.28), transparent 52%), #08090D",
          color: "#F5F5F7",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "76px 76px",
            maskImage:
              "radial-gradient(ellipse at 65% 40%, black, transparent 75%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 26,
              letterSpacing: "0.22em",
              fontWeight: 700,
            }}
          >
            AMAAN<span style={{ color: "#477BFF" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 16,
              letterSpacing: "0.2em",
              color: "#A0A4B2",
              textTransform: "uppercase",
            }}
          >
            Portfolio 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: "0.18em",
              color: "#A0A4B2",
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            Techie · Founder · Content Creator
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              fontWeight: 600,
              maxWidth: 940,
            }}
          >
            <span>I Build Things,</span>
            <span>
              Explore{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(100deg, #B7C5FF, #477BFF, #965CFF)",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                ideas
              </span>{" "}
              &amp; Share
            </span>
            <span>What I Learn.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
            position: "relative",
            fontSize: 18,
            color: "#A0A4B2",
          }}
        >
          <span>Mohammed Amaan</span>
          <span>Hyderabad, India</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
