import { ImageResponse } from "next/og";

export const alt = "Vervana — Farm gate to your dock. Right time, right place.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default 1200×630 Open Graph image. TODO: swap for og-home.jpg with a client photo if wanted. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FBF7EF",
          padding: 80,
          borderBottom: "24px solid #14532D",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#14532D", letterSpacing: -1 }}>Vervana</div>
          <div style={{ fontSize: 18, color: "#5C6B62", letterSpacing: 6, marginTop: 4 }}>SERVICES</div>
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: "#14201A", lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>
          Farm gate to your dock. Right time, right place.
        </div>
        <div style={{ fontSize: 26, color: "#2F7D4F" }}>Fresh produce supply · Delhi NCR · Varanasi · Lucknow</div>
      </div>
    ),
    size,
  );
}
