import { ImageResponse } from "next/og";
import { getToolBySlug } from "@/lib/tools/registry";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ToolOG({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const title = tool?.name ?? siteConfig.name;
  const tagline = tool?.tagline ?? siteConfig.description;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 80,
          background:
            "linear-gradient(135deg,#0b1220 0%, #1e3a8a 65%, #2563eb 100%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.65)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 24 }}>✨</span> {siteConfig.name}
        </div>
        <div
          style={{
            marginTop: 60,
            fontSize: 80,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 1.05,
            maxWidth: 980,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            color: "rgba(255,255,255,0.78)",
            maxWidth: 980,
            lineHeight: 1.3,
          }}
        >
          {tagline}
        </div>
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            gap: 12,
            fontSize: 22,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          <span>· Free</span>
          <span>· Browser-based</span>
          <span>· No signup</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
