import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} · ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share image in brand colours (maroon-deep, ivory, gold). */
const fontFile = (weight: number) =>
  readFile(join(process.cwd(), "node_modules/@fontsource/poppins/files", `poppins-latin-${weight}-normal.woff`));

export default async function OpengraphImage() {
  const [semibold, medium] = await Promise.all([fontFile(600), fontFile(500)]);
  const scallops = Array.from({ length: 50 });
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        background: "#4E1427",
        color: "#FBF7F0",
        fontFamily: "Poppins",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex" }}>
        {scallops.map((_, i) => (
          <div
            key={i}
            style={{ width: 24, height: 12, borderRadius: "0 0 12px 12px", background: "#7A1F3D", flexShrink: 0 }}
          />
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <svg width="112" height="112" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="14" fill="#7A1F3D" />
          <path d="M12 28 L32 13 L52 28 Z" fill="#FBF7F0" />
          <path
            d="M12 28 H52 V30 A4 4 0 0 1 44 30 A4 4 0 0 1 36 30 A4 4 0 0 1 28 30 A4 4 0 0 1 20 30 A4 4 0 0 1 12 30 Z"
            fill="#FBF7F0"
          />
          <path d="M15 35 H28 Q23.5 43 22 51 H15 Z" fill="#FBF7F0" />
          <path d="M49 35 H36 Q40.5 43 42 51 H49 Z" fill="#FBF7F0" />
          <path d="M51 6 Q51.7 11.3 57 12 Q51.7 12.7 51 18 Q50.3 12.7 45 12 Q50.3 11.3 51 6 Z" fill="#C9A227" />
        </svg>
        <div style={{ display: "flex", fontSize: 112, fontWeight: 600, letterSpacing: "-0.01em" }}>
          <span>Festra</span>
          <span style={{ color: "#C9A227" }}>x</span>
        </div>
      </div>

      <div style={{ display: "flex", marginTop: 36, fontSize: 52, fontWeight: 600, lineHeight: 1.2 }}>
        Every event, perfectly managed.
      </div>
      <div style={{ display: "flex", marginTop: 20, fontSize: 32, fontWeight: 500, color: "rgba(251,247,240,0.8)" }}>
        Bookings · Payments · Catering · Staff · Records
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 44,
          alignSelf: "flex-start",
          padding: "12px 28px",
          borderRadius: 999,
          background: "#C9A227",
          color: "#2A1620",
          fontSize: 28,
          fontWeight: 600,
        }}
      >
        Marquee &amp; wedding hall management
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Poppins", data: semibold, weight: 600, style: "normal" },
        { name: "Poppins", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
