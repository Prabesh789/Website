import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#090d12",
          color: "#f8fafc",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(45, 212, 191, 0.22), transparent 45%)",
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
              fontSize: 28,
              fontWeight: 700,
              color: "#2dd4bf",
              letterSpacing: "-0.02em",
            }}
          >
            {profile.brandMark}
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#94a3b8",
              border: "1px solid #1f2d3d",
              borderRadius: 999,
              padding: "8px 20px",
            }}
          >
            Ottawa, ON · Canada
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              fontWeight: 600,
              color: "#2dd4bf",
            }}
          >
            {`${profile.role} · ${profile.secondaryRole}`}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#cbd5e1",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            Power BI · Tableau · SQL · Python · AWS Cloud Practitioner · Flutter &amp; Modern Web
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>3.62 GPA · Dean’s List</span>
          <span>•</span>
          <span>Lambton College</span>
          <span>•</span>
          <span>University of Bedfordshire</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
