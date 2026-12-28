import { ImageResponse } from "next/og";

export const alt = "Muhammad Shakeeb | Full-Stack & AI Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.28), transparent 45%), radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.14), transparent 40%)",
          padding: "64px 72px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Badge + Monogram */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(52, 211, 153, 0.35)",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              color: "#6ee7b7",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#34d399",
              }}
            />
            <span>Live AI, GitHub & Sheet Sync</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "58px",
              height: "58px",
              borderRadius: "16px",
              border: "1px solid rgba(129, 140, 248, 0.45)",
              backgroundColor: "rgba(79, 70, 229, 0.18)",
              color: "#c7d2fe",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            MS
          </div>
        </div>

        {/* Center Title Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Muhammad Shakeeb
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 500,
              color: "#a5b4fc",
            }}
          >
            Full-Stack & AI Developer
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#a1a1aa",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Building AI-powered Next.js web apps and reliable C11 systems. Interactive portfolio powered by Gemini AI.
          </div>
        </div>

        {/* Bottom Row: Pills + Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(63, 63, 70, 0.8)",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(39, 39, 42, 0.85)",
                border: "1px solid rgba(82, 82, 91, 0.7)",
                color: "#e4e4e7",
                fontSize: "20px",
              }}
            >
              Next.js 16
            </div>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(39, 39, 42, 0.85)",
                border: "1px solid rgba(82, 82, 91, 0.7)",
                color: "#e4e4e7",
                fontSize: "20px",
              }}
            >
              Gemini AI
            </div>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(39, 39, 42, 0.85)",
                border: "1px solid rgba(82, 82, 91, 0.7)",
                color: "#e4e4e7",
                fontSize: "20px",
              }}
            >
              ISO C11
            </div>
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#71717a",
            }}
          >
            shakeeb-portfolio-azure.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}