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
            "radial-gradient(circle at 82% 18%, rgba(99, 102, 241, 0.25), transparent 44%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.14), transparent 38%)",
          padding: "42px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          gap: "20px",
        }}
      >
        {/* Main Bento Row */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "20px",
            flex: 1,
            width: "100%",
          }}
        >
          {/* Left Hero Bento Card */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1.35,
              padding: "40px",
              borderRadius: "28px",
              border: "1px solid rgba(63, 63, 70, 0.85)",
              backgroundColor: "rgba(24, 24, 27, 0.78)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(52, 211, 153, 0.35)",
                  backgroundColor: "rgba(16, 185, 129, 0.1)",
                  color: "#6ee7b7",
                  fontSize: "17px",
                  fontWeight: 600,
                }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "9999px",
                    backgroundColor: "#34d399",
                  }}
                />
                <span>Open for Internships</span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  border: "1px solid rgba(129, 140, 248, 0.45)",
                  backgroundColor: "rgba(79, 70, 229, 0.2)",
                  color: "#c7d2fe",
                  fontSize: "21px",
                  fontWeight: 700,
                }}
              >
                MS
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div
                style={{
                  fontSize: "64px",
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
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#a5b4fc",
                }}
              >
                Full-Stack & AI Developer
              </div>
              <div
                style={{
                  fontSize: "21px",
                  color: "#a1a1aa",
                  lineHeight: 1.4,
                }}
              >
                Building AI-powered Next.js web apps and reliable C11 systems.
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <div
                style={{
                  padding: "7px 15px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(39, 39, 42, 0.9)",
                  border: "1px solid rgba(82, 82, 91, 0.7)",
                  color: "#e4e4e7",
                  fontSize: "17px",
                }}
              >
                Next.js 16
              </div>
              <div
                style={{
                  padding: "7px 15px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(39, 39, 42, 0.9)",
                  border: "1px solid rgba(82, 82, 91, 0.7)",
                  color: "#e4e4e7",
                  fontSize: "17px",
                }}
              >
                TypeScript
              </div>
              <div
                style={{
                  padding: "7px 15px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(39, 39, 42, 0.9)",
                  border: "1px solid rgba(82, 82, 91, 0.7)",
                  color: "#e4e4e7",
                  fontSize: "17px",
                }}
              >
                ISO C11
              </div>
            </div>
          </div>

          {/* Right Stacked Bento Column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              flex: 0.95,
            }}
          >
            {/* Top Right: Gemini AI Card */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flex: 1.15,
                padding: "30px",
                borderRadius: "28px",
                border: "1px solid rgba(99, 102, 241, 0.45)",
                backgroundColor: "rgba(49, 46, 129, 0.25)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#c7d2fe",
                  }}
                >
                  Gemini AI Built-In
                </div>
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "9999px",
                    backgroundColor: "#818cf8",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    fontSize: "29px",
                    fontWeight: 700,
                    color: "#ffffff",
                    lineHeight: 1.2,
                  }}
                >
                  Ask My Live AI Assistant
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    color: "#a5b4fc",
                  }}
                >
                  Recruiter, Tech Deep-Dive & Free Chat
                </div>
              </div>
            </div>

            {/* Bottom Right Split Cards */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "20px",
                flex: 0.85,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  flex: 1,
                  padding: "24px",
                  borderRadius: "24px",
                  border: "1px solid rgba(63, 63, 70, 0.85)",
                  backgroundColor: "rgba(24, 24, 27, 0.82)",
                }}
              >
                <div style={{ fontSize: "16px", color: "#fbbf24", fontWeight: 600 }}>
                  Live GitHub
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div style={{ fontSize: "23px", fontWeight: 700, color: "#ffffff" }}>
                    Starred Work
                  </div>
                  <div style={{ fontSize: "15px", color: "#a1a1aa" }}>
                    Auto-synced repos
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  flex: 1,
                  padding: "24px",
                  borderRadius: "24px",
                  border: "1px solid rgba(63, 63, 70, 0.85)",
                  backgroundColor: "rgba(24, 24, 27, 0.82)",
                }}
              >
                <div style={{ fontSize: "16px", color: "#34d399", fontWeight: 600 }}>
                  Live Sheet
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div style={{ fontSize: "23px", fontWeight: 700, color: "#ffffff" }}>
                    Credentials
                  </div>
                  <div style={{ fontSize: "15px", color: "#a1a1aa" }}>
                    Internships & certs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom URL Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 8px",
            fontSize: "18px",
            color: "#71717a",
          }}
        >
          <span>shakeeb-portfolio-azure.vercel.app</span>
          <span>github.com/mskb2005</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}