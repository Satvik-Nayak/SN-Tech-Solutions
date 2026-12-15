import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "SN Tech Solutions — Your Trusted Partner for Smart Technology Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #05070e 0%, #0a1022 60%, #111936 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #22d3ee, #3b82f6, #a855f7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#05070e",
            }}
          >
            SN
          </div>
          <span style={{ fontSize: "22px", color: "#38bdf8", fontWeight: 600 }}>
            sntechsolutions.in · Est. 2023
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.05 }}>
            SN Tech Solutions
          </div>
          <div style={{ fontSize: "28px", color: "#cbd5e1", fontWeight: 500 }}>
            Your Trusted Partner for Smart Technology Solutions.
          </div>
          <div style={{ fontSize: "21px", color: "#94a3b8" }}>
            Software Development · CCTV &amp; Security · IT Infrastructure · Hardware &amp; AMC
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", color: "#38bdf8" }}>
          <span>Ankola, Uttara Kannada, Karnataka · Serving India</span>
          <span>Founder &amp; CEO: Satvik Nayak</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
