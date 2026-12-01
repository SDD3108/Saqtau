import { ImageResponse } from "next/og";
export const alt = "SaqtauAI — Closer to yourself. Closer to wellbeing.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#09090f", color: "#f4f2f7", padding: 70 }}>
    <div style={{ fontSize: 32 }}>SaqtauAI</div>
    <div style={{ display: "flex", flexDirection: "column", fontSize: 72, letterSpacing: -3 }}><span>Closer to yourself.</span><span style={{ color: "#c5a3ff" }}>Closer to wellbeing.</span></div>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#ada8ba" }}><span>Your daily wellness check-in.</span><span>saqtauai.com</span></div>
  </div>, size);
}
