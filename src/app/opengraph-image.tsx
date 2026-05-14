import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Adoption Roadmap — Adoption doesn't come with a map. We made one.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#faf7f2",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left accent */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 12, height: "100%", backgroundColor: "#b96448", display: "flex" }} />

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 80,
          paddingRight: 80,
          width: "100%",
        }}
      >
        {/* Road + heart icon — inline SVG */}
        <div style={{ display: "flex", marginBottom: 24 }}>
          <svg width="72" height="88" viewBox="0 0 100 120" fill="#b96448">
            <path d="M50 0 C40 0 32 8 32 18 C32 28 50 0 50 0 Z" />
            <path d="M50 0 C60 0 68 8 68 18 C68 28 50 0 50 0 Z" />
            <ellipse cx="50" cy="20" rx="20" ry="18" />
            <path d="M50 36 C48 40 40 55 38 70 C36 80 40 95 42 110 L58 110 C60 95 64 80 62 70 C60 55 52 40 50 36Z" />
            <rect x="45" y="60" width="10" height="4" rx="2" fill="white" opacity="0.6" />
            <rect x="45" y="72" width="10" height="4" rx="2" fill="white" opacity="0.6" />
            <rect x="45" y="84" width="10" height="4" rx="2" fill="white" opacity="0.6" />
          </svg>
        </div>

        {/* Site name */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#1f1b17",
            fontFamily: "serif",
            lineHeight: 1.1,
            marginBottom: 20,
          }}
        >
          Adoption Roadmap
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: "#4f4a42",
            fontFamily: "sans-serif",
            lineHeight: 1.4,
            maxWidth: 700,
            marginBottom: 40,
          }}
        >
          Adoption doesn&apos;t come with a map. We made one.
        </div>

        {/* Bottom descriptor */}
        <div
          style={{
            display: "flex",
            gap: 32,
            fontSize: 18,
            color: "#8b847a",
            fontFamily: "sans-serif",
          }}
        >
          <span>Every path explained</span>
          <span>·</span>
          <span>Real costs</span>
          <span>·</span>
          <span>Grants &amp; timelines</span>
          <span>·</span>
          <span>Tools that help</span>
        </div>
      </div>

      {/* URL badge bottom right */}
      <div
        style={{
          position: "absolute",
          bottom: 36,
          right: 60,
          fontSize: 18,
          color: "#8b847a",
          fontFamily: "sans-serif",
        }}
      >
        adoptionroadmap.com
      </div>
    </div>,
    size
  );
}
