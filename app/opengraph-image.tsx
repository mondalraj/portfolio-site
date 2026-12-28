import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: I decide what to build, then help build it.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#c5dcea",
          color: "#0f2c59",
        }}
      >
        <div style={{ fontSize: 40 }}>{site.name}</div>
        <div style={{ fontSize: 88, lineHeight: 1.05, maxWidth: 900 }}>
          I decide what to build, then help build it.
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {Array.from({ length: 8 }, (_, seat) => (
            <div
              key={seat}
              style={{
                width: 72,
                height: 72,
                borderRadius: 18,
                background: seat === 0 ? "#b0125b" : "#0f2c59",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
