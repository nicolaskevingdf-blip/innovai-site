import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Innovai Soluções — Inteligência e tecnologia para simplificar o seu dia a dia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = await readFile(join(process.cwd(), "public/brand/innovai-logo-circular.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#0b0b0b", padding: 72, position: "relative" }}>
        <div style={{ position: "absolute", right: -200, top: -120, width: 900, height: 360, background: "linear-gradient(115deg, transparent 40%, rgba(166,255,0,0.35) 50%, transparent 60%)", transform: "rotate(0deg)" }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div style={{ color: "#a6ff00", fontSize: 24, letterSpacing: 6, fontWeight: 600 }}>INNOVAI SOLUÇÕES</div>
          <div style={{ color: "#fff", fontSize: 60, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>Inteligência e tecnologia para simplificar o seu dia a dia.</div>
          <div style={{ color: "#a3a3a3", fontSize: 26, marginTop: 28 }}>Placas NFC · Innovai Finance · Fila Virtual · Projetos</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={380} height={380} alt="" />
      </div>
    ),
    size,
  );
}
