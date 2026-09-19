import { ImageResponse } from "next/og";
import { posts, profile } from "@/lib/data";

export const alt = `Blog post by ${profile.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const title = post?.title ?? `Blog — ${profile.name}`;
  const meta = post ? `${post.date} · ${post.readingTime}` : "jayvaidya.site";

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
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "rgba(245,245,220,0.55)",
          }}
        >
          Blog
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
            maxWidth: 1000,
          }}
        >
          {title}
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
            style={{
              display: "flex",
              fontSize: 26,
              color: "rgba(245,245,220,0.65)",
            }}
          >
            {profile.name} · {meta}
          </div>
        </div>
      </div>
    ),
    size
  );
}
