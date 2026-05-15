import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Adoption Roadmap — Adoption doesn't come with a map. We made one.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // Try to load the logo icon
  let logoData: string | null = null;
  try {
    const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adoptionroadmap.com";
    const logoRes = await fetch(`${SITE_URL}/logo-icon.png`);
    if (logoRes.ok) {
      const buf = await logoRes.arrayBuffer();
      const b64 = Buffer.from(buf).toString("base64");
      logoData = `data:image/png;base64,${b64}`;
    }
  } catch {
    // Fall back to no logo
  }

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#faf7f2",
        position: "relative",
        overflow: "hidden",
        fontFamily: "serif",
      }}
    >
      {/* Left terracotta accent bar */}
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
        {/* Logo + brand name */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
          {logoData && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoData} alt="" width={60} height={72} style={{ objectFit: "contain" }} />
          )}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 20, color: "#8b847a", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "sans-serif" }}>
              Adoption Roadmap
            </span>
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: "#1f1b17",
            lineHeight: 1.05,
            marginBottom: 24,
            maxWidth: 860,
          }}
        >
          Adoption doesn&apos;t come with a map.
        </div>

        <div
          style={{
            fontSize: 36,
            color: "#4f4a42",
            lineHeight: 1.3,
            marginBottom: 40,
            fontFamily: "sans-serif",
            fontWeight: 400,
          }}
        >
          We made one.
        </div>

        {/* Feature chips */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["Every path explained", "Real costs", "14 guides", "Free tools"].map((label) => (
            <div
              key={label}
              style={{
                backgroundColor: "#e8dfd0",
                color: "#4f4a42",
                borderRadius: 999,
                padding: "8px 20px",
                fontSize: 18,
                fontFamily: "sans-serif",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* URL bottom right */}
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
