import { ImageResponse } from "next/og"

import { ogImage } from "@/lib/og"
import { site } from "@/lib/site"

export const dynamic = "force-static"

const gradient = "linear-gradient(135deg, #34d3a6 0%, #5b9dff 60%, #9b7bff 100%)"

/**
 * Social preview card shown when the site link is shared (LinkedIn, Slack, X…).
 * Served as a static /og.png route rather than the opengraph-image convention so the
 * exported file keeps a .png extension (static hosts derive the content type from it).
 */
export function GET() {
  const { hero } = site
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
          background: "#07090f",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(91,157,255,0.28), transparent 55%), radial-gradient(circle at 0% 100%, rgba(52,211,166,0.18), transparent 50%)",
          color: "#f4f6fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 700,
              color: "#04120d",
            }}
          >
            {site.initial}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>{site.name}</span>
            <span style={{ fontSize: 22, color: "#9aa3b5" }}>
              {site.role} · {site.location}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
          {hero.titleLines.map((line, i) => (
            <span
              key={line}
              style={
                i === hero.highlightLine
                  ? { backgroundImage: gradient, backgroundClip: "text", color: "transparent" }
                  : undefined
              }
            >
              {line}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {hero.codeStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.16)",
                background: "rgba(255,255,255,0.05)",
                fontSize: 22,
                color: "#c9d0dd",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    ),
    { width: ogImage.width, height: ogImage.height },
  )
}
