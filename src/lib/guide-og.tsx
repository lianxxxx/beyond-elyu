import { ImageResponse } from "next/og";
import { getGuide } from "@/lib/guides";

// Share card for one guide, so a pasted guide link shows that guide's own
// title instead of the home card. Same look as src/app/opengraph-image.tsx:
// sea ground, terracotta dot, Geist (next/og's built-in face). Each guide
// folder has a two-line opengraph-image.tsx that calls this.

export const ogSize = { width: 1200, height: 630 };

const SEA = "#1F4A43";
const SEA_DEEP = "#16332e";
const TERRACOTTA = "#C0623D";
const SAND = "#F5F0E6";

export function guideOgAlt(href: string) {
  const guide = getGuide(href);
  return `${guide.label}: ${guide.summary} A guide from beyond elyu.`;
}

export function guideOgImage(href: string) {
  const guide = getGuide(href);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          backgroundColor: SEA,
          backgroundImage: `radial-gradient(circle at 82% 12%, ${SEA} 0%, ${SEA_DEEP} 72%)`,
          color: SAND,
          fontFamily: "Geist, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              backgroundColor: TERRACOTTA,
              display: "flex",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 28,
              letterSpacing: 9,
              color: SAND,
              opacity: 0.82,
            }}
          >
            BEYOND ELYU · GUIDE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {/* "Urbiztondo Beach, San Juan" breaks at the comma, not mid-name. */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: guide.label.length > 22 ? 84 : 104,
              lineHeight: 1.04,
              fontWeight: 600,
              maxWidth: 1030,
            }}
          >
            {guide.label.split(/(?<=,) /).map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              width: 120,
              height: 10,
              borderRadius: 999,
              backgroundColor: TERRACOTTA,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 34,
            lineHeight: 1.35,
            color: SAND,
            opacity: 0.85,
            maxWidth: 960,
          }}
        >
          {guide.summary}
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
