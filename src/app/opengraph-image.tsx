import { ImageResponse } from "next/og";

export const alt =
  "Abhishek Gautam — Agentic AI Developer, Full-Stack Engineer & Tech Educator";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const DOMAINS = [
  { label: "AI & Agents", color: "#22d3ee" },
  { label: "Web3 & Solana", color: "#10b981" },
  { label: "Education", color: "#f59e0b" },
  { label: "Full Stack", color: "#818cf8" },
];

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
          backgroundColor: "#05070d",
          backgroundImage:
            "radial-gradient(circle at 82% 38%, rgba(34, 211, 238, 0.28), transparent 40%), radial-gradient(circle at 68% 72%, rgba(99, 102, 241, 0.22), transparent 42%)",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle decorative orbital rings evoking the 3D AI Core */}
        <div
          style={{
            position: "absolute",
            right: "84px",
            top: "125px",
            width: "360px",
            height: "360px",
            borderRadius: "9999px",
            border: "1.5px solid rgba(34, 211, 238, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "260px",
              height: "260px",
              borderRadius: "9999px",
              border: "1.5px solid rgba(129, 140, 248, 0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "152px",
                height: "152px",
                borderRadius: "9999px",
                backgroundImage:
                  "radial-gradient(circle at 35% 35%, rgba(34, 211, 238, 0.65), rgba(15, 23, 42, 0.92) 70%)",
                border: "2px solid rgba(34, 211, 238, 0.7)",
                display: "flex",
              }}
            />
          </div>
        </div>

        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                border: "1.5px solid rgba(34, 211, 238, 0.5)",
                background: "rgba(15, 23, 42, 0.85)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
                color: "#f8fafc",
              }}
            >
              AG
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#94a3b8",
                display: "flex",
              }}
            >
              @abhishekgautam95
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(15, 23, 42, 0.65)",
              fontSize: "15px",
              color: "#cbd5e1",
            }}
          >
            Bengaluru, India
          </div>
        </div>

        {/* Main Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "680px",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.06,
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Abhishek Gautam</span>
            <span style={{ color: "#94a3b8", fontSize: "40px", marginTop: "8px" }}>
              Agentic AI Developer &amp; Tech Educator
            </span>
          </div>

          <div
            style={{
              fontSize: "22px",
              lineHeight: 1.4,
              color: "#94a3b8",
              display: "flex",
            }}
          >
            Autonomous LLM systems, Solana protocols &amp; developer education tools.
          </div>
        </div>

        {/* Bottom Domain Pills */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {DOMAINS.map((domain) => (
            <div
              key={domain.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 18px",
                borderRadius: "9999px",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                background: "rgba(7, 10, 18, 0.85)",
                fontSize: "16px",
                color: "#e2e8f0",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  backgroundColor: domain.color,
                  display: "flex",
                }}
              />
              {domain.label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
