import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Cached so the file is read once and the image stays statically prerendered.
async function readLogoBase64(src: string) {
  "use cache";
  return readFile(join(process.cwd(), "public", src.replace(/^\//, "")), "base64");
}

// Generated social card: the official logo (larger black file, shown at its
// native 364×192 so it stays sharp) on a white panel over the brand gradient.
export default async function OpenGraphImage() {
  const { black } = siteConfig.logo;
  const logoData = await readLogoBase64(black.src);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: 96,
        color: "white",
        background: "linear-gradient(135deg, #0b7285 0%, #0a5565 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          padding: "28px 40px",
          borderRadius: 32,
          background: "white",
        }}
      >
        <img
          src={`data:image/png;base64,${logoData}`}
          alt={black.alt}
          width={black.width}
          height={black.height}
        />
      </div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: -1,
          marginTop: 48,
        }}
      >
        {siteConfig.tagline}
      </div>
      <div style={{ fontSize: 30, marginTop: 24, opacity: 0.85 }}>
        {siteConfig.socialServicesLine}
      </div>
    </div>,
    size,
  );
}
