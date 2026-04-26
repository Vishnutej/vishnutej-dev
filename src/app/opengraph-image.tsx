import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/config";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "64px",
          background: "linear-gradient(135deg, #F9F9F7 0%, #EFF6FF 50%, #F9F9F7 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Accent bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: "#2563EB" }} />

        {/* Site badge */}
        <div style={{ position: "absolute", top: "48px", right: "64px", fontSize: "14px", color: "#6B7280", fontFamily: "monospace" }}>
          {siteConfig.siteUrl.replace("https://", "")}
        </div>

        {/* Name */}
        <div style={{ fontSize: "72px", fontWeight: 800, color: "#1A1A1A", lineHeight: 1.05, marginBottom: "16px" }}>
          {siteConfig.name}
        </div>

        {/* Title + separator */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
          <div style={{ width: "32px", height: "2px", background: "#2563EB", borderRadius: "9999px" }} />
          <div style={{ fontSize: "24px", color: "#6B7280", fontWeight: 500 }}>
            {siteConfig.title}
          </div>
        </div>

        {/* Tagline */}
        <div style={{ fontSize: "18px", color: "#9CA3AF", maxWidth: "640px", lineHeight: 1.5 }}>
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
