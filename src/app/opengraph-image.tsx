import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

export const alt = `${profile.name} — ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // ponytail: satori can't render webp, so a PNG copy of the profile photo lives in public/
  const avatar = await readFile(join(process.cwd(), "public", "og-avatar.png"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          backgroundColor: "#ffffff",
          color: "#0a0a0a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${avatar.toString("base64")}`}
          alt={profile.name}
          width={260}
          height={260}
          style={{ borderRadius: 130, objectFit: "cover" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 34, color: "#525252", marginTop: 20, maxWidth: 640 }}>
            {profile.tagline}
          </div>
          <div style={{ fontSize: 26, color: "#a3a3a3", marginTop: 36 }}>
            {siteUrl.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    size
  );
}
