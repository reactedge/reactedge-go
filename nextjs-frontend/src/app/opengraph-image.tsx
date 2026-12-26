import { ImageResponse } from "next/og";

export const alt = "ReactEdge Go — Next.js starter with reusable widgets and AI coding agent skills";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialPreview() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: 88, color: "white",
      background: "linear-gradient(110deg, #122e45, #164b71)",
    }}>
      <div style={{ width: 110, height: 10, background: "#f16632", marginBottom: 38 }} />
      <div style={{ display: "flex", fontSize: 128, fontWeight: 700, letterSpacing: -6 }}>
        ReactEdge<span style={{ color: "#ff8452", marginLeft: 26 }}>Go</span>
      </div>
      <div style={{ fontSize: 48, marginTop: 28 }}>A Next.js starter with reusable widgets</div>
      <div style={{ fontSize: 48 }}>and skills for AI coding agents</div>
    </div>,
    size,
  );
}
