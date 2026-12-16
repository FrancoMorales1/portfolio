import { ImageResponse } from "next/og";

import { cv, isLang, LANGS } from "@/data/cv";

// Vista previa al compartir el link (LinkedIn, WhatsApp, X). Una por idioma, generada en build.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Franco Morales — CV";

// Colores del tema claro (globals.css: --background, --foreground, --primary) en hex: Satori no lee oklch.
const BACKGROUND = "#fbfcfe";
const FOREGROUND = "#151c2b";
const PRIMARY = "#0b4fb7";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const data = cv[isLang(lang) ? lang : "es"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: BACKGROUND,
          color: FOREGROUND,
          borderTop: `16px solid ${PRIMARY}`,
        }}
      >
        <div style={{ fontSize: 76, letterSpacing: -2 }}>{data.name}</div>
        <div style={{ fontSize: 38, color: PRIMARY, marginTop: 20, lineHeight: 1.3 }}>{data.headline}</div>
        <div style={{ fontSize: 28, marginTop: 48, opacity: 0.7 }}>{`francomorales.me/${lang}`}</div>
      </div>
    ),
    size,
  );
}
