import { ImageResponse } from "next/og";
import { BRAND } from "@/config/site";

/**
 * Generated social share card, so links never preview as a blank box.
 * REPLACE LATER: drop a real 1200×630 artwork at /public/images/og-default.jpg
 * and set `image` in pageMetadata(), or delete this file and add
 * app/opengraph-image.jpg instead.
 */
export const alt = `${BRAND.name} — ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #1e1a17 0%, #14110f 46%, #0c0a09 100%)",
          color: "#ede9e0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              width: 140,
              height: 3,
              background: "linear-gradient(90deg, #b08a4a, #d4b075)",
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              color: "#a39b90",
              marginTop: 18,
            }}
          >
            OFFICIAL COMMUNITY
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -2.5,
              lineHeight: 1.02,
              maxWidth: 940,
            }}
          >
            {BRAND.name}
          </div>
          <div style={{ fontSize: 34, color: "#a39b90", maxWidth: 820 }}>
            Fan Card · Membership · Partnership
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 24,
            color: "#8b847a",
            borderTop: "1px solid rgba(237,233,224,0.16)",
            paddingTop: 24,
          }}
        >
          <span>{BRAND.tagline}</span>
          <span style={{ color: "#b08a4a" }}>{BRAND.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
