import { ImageResponse } from "next/og";
import { BRAND } from "@/config/site";

/**
 * Generated favicon — the monogram from src/config/site.ts on the ink stock.
 * REPLACE LATER: delete this file and drop a real `icon.png` (or `icon.svg`)
 * into src/app/ to use brand artwork instead.
 */
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14110f",
          color: "#d4b075",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: -0.5,
          borderBottom: "2px solid #b08a4a",
        }}
      >
        {BRAND.monogram}
      </div>
    ),
    size,
  );
}
