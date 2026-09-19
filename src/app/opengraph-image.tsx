import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

export const alt = `${profile.name} — ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b1016",
          backgroundImage:
            "linear-gradient(135deg, #0b1016 0%, #141d26 50%, #1d1418 100%)",
          padding: "72px 80px",
          color: "#f5f5dc",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundImage: "linear-gradient(135deg, #e8a05a, #b3603f)",
              color: "#0b1016",
              fontSize: 44,
              fontWeight: 700,
            }}
          >
            J
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 600,
              color: "rgba(245,245,220,0.7)",
            }}
          >
            {siteUrl.replace("https://", "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "rgba(245,245,220,0.75)",
              maxWidth: 900,
            }}
          >
            {profile.tagline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 96,
              height: 6,
              borderRadius: 3,
              backgroundImage: "linear-gradient(90deg, #e8a05a, #b3603f)",
            }}
          />
          <div
            style={{ fontSize: 26, color: "rgba(245,245,220,0.55)" }}
          >
            React · Next.js · Node.js · AWS
          </div>
        </div>
      </div>
    ),
    size
  );
}
