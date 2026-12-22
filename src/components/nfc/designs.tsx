import type { ReactNode } from "react";
import { FakeQr } from "@/components/visuals/primitives";

/* ════════════════════════════════════════════════════════════════════
   Artes das placas, cartões e chaveiros Innovai.
   Medidas em px na escala 1:1 da prancheta (≈ 3 px por mm).
   Regras de layout:
   • Toda peça tem as duas entradas: APROXIME (NFC) e ESCANEIE (QR Code).
   • Rodapé reservado: logo do cliente à esquerda, marca Innovai discreta à direita.
   ════════════════════════════════════════════════════════════════════ */

/* ───────────── Marca Innovai (vetor oficial do símbolo) ───────────── */
export function InnovaiMark({ tone = "light", size = 12, word = true }: { tone?: "light" | "dark"; size?: number; word?: boolean }) {
  const base = tone === "light" ? "#ffffff" : "#0b0b0b";
  return (
    <span className="inline-flex items-center gap-[0.35em] leading-none" style={{ fontSize: size }}>
      <svg viewBox="0 0 64 64" style={{ width: size * 1.25, height: size * 1.25 }} aria-hidden>
        <path d="M9 13h12v38H9z" fill={base} />
        <path d="M9 39l12 12H9z" fill="#A6FF00" />
        <path d="M9 13h12l26 38H35z" fill={base} />
        <path d="M35 26.5l12-7V51H35z" fill={base} />
        <path d="M35 21.5l12-12v8l-12 9z" fill="#A6FF00" />
      </svg>
      {word && (
        <span className="font-semibold tracking-[0.14em]" style={{ color: base }}>
          INNOV<span style={{ color: tone === "light" ? "#A6FF00" : "#0b0b0b", fontWeight: tone === "light" ? undefined : 800 }}>AI</span>
        </span>
      )}
    </span>
  );
}

/* ───────────── Peças comuns ───────────── */
const GOOGLE = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"];
export function GoogleWord({ size = 34 }: { size?: number }) {
  return (
    <span className="font-semibold tracking-[-0.03em]" style={{ fontSize: size, fontFamily: "Montserrat, sans-serif" }} aria-label="Google">
      {"Google".split("").map((c, i) => <span key={i} style={{ color: GOOGLE[i] }}>{c}</span>)}
    </span>
  );
}

const STAR = "M10 1.2l2.7 5.6 6.1.9-4.4 4.3 1 6.1L10 15.2l-5.4 2.9 1-6.1L1.2 7.7l6.1-.9L10 1.2z";
export function GoldStars({ size = 18, color = "#FBBC05", gap = 3 }: { size?: number; color?: string; gap?: number }) {
  return (
    <span className="inline-flex" style={{ gap }} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 20 20" style={{ width: size, height: size }} fill={color}><path d={STAR} /></svg>)}
    </span>
  );
}

/** Ícone de "aproximar o celular": mão segurando o celular + ondas. */
export function TapIcon({ size = 44, color = "#0b0b0b", accent = "#0b0b0b" }: { size?: number; color?: string; accent?: string }) {
  return (
    <svg viewBox="0 0 48 48" style={{ width: size, height: size }} fill="none" aria-hidden>
      <rect x="9" y="8" width="18" height="32" rx="3.5" stroke={color} strokeWidth="2.6" />
      <path d="M15.5 12h5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 17.5a8 8 0 0 1 0 13" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36.5 13.5a14 14 0 0 1 0 21" stroke={accent} strokeWidth="2.6" strokeLinecap="round" opacity=".7" />
      <path d="M41 9.5a20 20 0 0 1 0 29" stroke={accent} strokeWidth="2.6" strokeLinecap="round" opacity=".45" />
    </svg>
  );
}

/** Símbolo NFC compacto (para cartões, adesivos e chaveiros). */
export function NfcSymbol({ size = 22, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" aria-hidden>
      <path d="M9 22a9 9 0 0 0 0-12" opacity=".55" />
      <path d="M14 26a15 15 0 0 0 0-20" opacity=".8" />
      <path d="M19 29a20 20 0 0 0 0-26" />
      <circle cx="5" cy="16" r="2.2" fill={color} stroke="none" />
    </svg>
  );
}

function Qr({ size, pad = 6, radius = 10 }: { size: number; pad?: number; radius?: number }) {
  return (
    <div className="bg-white" style={{ width: size, height: size, padding: pad, borderRadius: radius }}>
      <FakeQr className="h-full w-full" />
    </div>
  );
}

/** Bloco duplo APROXIME | ESCANEIE — o coração de toda placa. */
function TapQr({ tone = "light", accent = "#0b0b0b", qr = 116, label = "o celular" }: { tone?: "light" | "dark"; accent?: string; qr?: number; label?: string }) {
  const light = tone === "light";
  const ink = light ? "#0b0b0b" : "#ffffff";
  const sub = light ? "rgba(11,11,11,.55)" : "rgba(255,255,255,.6)";
  return (
    <div
      className="grid grid-cols-[1fr_auto_1fr] items-center rounded-[18px] px-3 py-3.5"
      style={{ background: light ? "#ffffff" : "rgba(255,255,255,.06)", border: light ? "none" : "1px solid rgba(255,255,255,.14)", boxShadow: light ? "0 10px 24px -14px rgba(0,0,0,.45)" : "none" }}
    >
      <div className="flex flex-col items-center gap-1.5 text-center">
        <TapIcon size={qr * 0.56} color={ink} accent={accent} />
        <p className="text-[12.5px] font-extrabold uppercase leading-none tracking-[0.04em]" style={{ color: ink }}>Aproxime</p>
        <p className="text-[10px] font-medium leading-none" style={{ color: sub }}>{label}</p>
      </div>
      <div className="mx-2 flex h-full flex-col items-center justify-center gap-1.5" aria-hidden>
        <span className="w-px flex-1" style={{ background: light ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.18)" }} />
        <span className="text-[9px] font-bold uppercase" style={{ color: sub }}>ou</span>
        <span className="w-px flex-1" style={{ background: light ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.18)" }} />
      </div>
      <div className="flex flex-col items-center gap-1.5 text-center">
        <Qr size={qr * 0.78} pad={4} radius={8} />
        <p className="text-[12.5px] font-extrabold uppercase leading-none tracking-[0.04em]" style={{ color: ink }}>Escaneie</p>
      </div>
    </div>
  );
}

/** Espaço reservado para o logo do cliente. */
function ClientLogo({ tone = "light", w = 74, h = 28, label = "SUA LOGO" }: { tone?: "light" | "dark"; w?: number; h?: number; label?: string }) {
  const c = tone === "light" ? "rgba(255,255,255,.55)" : "rgba(11,11,11,.5)";
  return (
    <span className="grid place-items-center rounded-[7px] text-[8.5px] font-bold tracking-[0.14em]" style={{ width: w, height: h, border: `1.4px dashed ${c}`, color: c }}>
      {label}
    </span>
  );
}

/** Rodapé padrão: logo do cliente | marca Innovai. */
function Footer({ tone = "light", divider = true }: { tone?: "light" | "dark"; divider?: boolean }) {
  return (
    <div className="mt-auto flex items-center justify-between pt-3" style={{ borderTop: divider ? `1px solid ${tone === "light" ? "rgba(255,255,255,.12)" : "rgba(0,0,0,.1)"}` : "none" }}>
      <ClientLogo tone={tone} />
      <span style={{ opacity: 0.75 }}><InnovaiMark tone={tone} size={8.5} /></span>
    </div>
  );
}

/** Placa de acrílico de balcão (frente + base transparente). */
function Plaque({ children, w = 300, h = 450, bg, border = "rgba(255,255,255,.14)", stand = true }: { children: ReactNode; w?: number; h?: number; bg: string; border?: string; stand?: boolean }) {
  return (
    <div className="relative" style={{ width: w + 24, paddingBottom: stand ? 30 : 0 }}>
      <div
        className="relative mx-auto flex flex-col overflow-hidden"
        style={{
          width: w, height: h, borderRadius: 26, background: bg,
          boxShadow: `0 0 0 1px ${border}, 0 2px 0 0 rgba(255,255,255,.25) inset, 0 50px 70px -30px rgba(0,0,0,.75), 0 18px 30px -18px rgba(0,0,0,.6)`,
        }}
      >
        {children}
        {/* brilho do acrílico */}
        <span className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(125deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 28%, rgba(255,255,255,0) 70%, rgba(255,255,255,.06) 100%)" }} aria-hidden />
      </div>
      {stand && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2" style={{ width: w * 0.86, height: 34 }} aria-hidden>
          <div className="h-full w-full" style={{ clipPath: "polygon(8% 0, 92% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, rgba(255,255,255,.35), rgba(255,255,255,.08))", borderRadius: 4 }} />
        </div>
      )}
    </div>
  );
}

/** Verso das placas de acrílico: liso, com a marca Innovai centralizada. */
export function PlaqueBack({ w = 300, h = 450, bg = "linear-gradient(180deg,#151515 0%,#070707 100%)" }: { w?: number; h?: number; bg?: string }) {
  return (
    <Plaque w={w} h={h} bg={bg}>
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div className="relative flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <InnovaiMark size={16} />
        <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45">NFC integrado</p>
      </div>
      <p className="relative pb-5 text-center text-[8.5px] font-medium text-white/40">Evite apoiar sobre superfície de metal</p>
    </Plaque>
  );
}

/* ════════════════════════════ AS PEÇAS ════════════════════════════ */

/* 01 · Placa de avaliação Google */
export function PlacaGoogle() {
  return (
    <Plaque bg="linear-gradient(180deg,#151515 0%,#070707 100%)">
      <div className="flex h-1.5 w-full" aria-hidden>{["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>
      <div className="flex flex-1 flex-col px-6 pb-5 pt-6 text-center">
        <div className="flex justify-center"><GoogleWord size={38} /></div>
        <div className="mt-2 flex justify-center"><GoldStars size={20} /></div>
        <p className="mt-4 text-[23px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">Gostou?<br />Avalie a gente!</p>
        <p className="mt-2 text-[11.5px] font-medium text-white/60">Leva menos de 30 segundos</p>
        <div className="mt-6"><TapQr accent="#34A853" /></div>
        <Footer />
      </div>
    </Plaque>
  );
}

/* 02 · Placa de Instagram */
export function PlacaInstagram() {
  return (
    <Plaque bg="radial-gradient(120% 90% at 0% 100%, #feda75 0%, #fa7e1e 22%, #d62976 48%, #962fbf 74%, #4f5bd5 100%)" border="rgba(255,255,255,.25)">
      <div className="flex flex-1 flex-col px-6 pb-5 pt-7 text-center">
        <div className="mx-auto grid size-[58px] place-items-center rounded-[18px] border-[3px] border-white">
          <span className="relative block size-[24px] rounded-full border-[3px] border-white"><span className="absolute -right-[11px] -top-[11px] size-[6px] rounded-full bg-white" /></span>
        </div>
        <p className="mt-4 text-[23px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">Siga a gente<br />no Instagram</p>
        <span className="mx-auto mt-3 rounded-full bg-white/20 px-3.5 py-1 text-[13px] font-bold text-white backdrop-blur">@seunegocio</span>
        <div className="mt-6"><TapQr accent="#d62976" /></div>
        <Footer />
      </div>
    </Plaque>
  );
}

/* 03 · Placa de WhatsApp */
export function PlacaWhatsapp() {
  return (
    <Plaque bg="linear-gradient(160deg,#2fe27a 0%,#13a650 55%,#0b7d3b 100%)" border="rgba(255,255,255,.25)">
      <div className="flex flex-1 flex-col px-6 pb-5 pt-7 text-center">
        <svg viewBox="0 0 24 24" className="mx-auto size-[56px]" fill="#fff" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>
        <p className="mt-4 text-[23px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">Fale com a gente<br />no WhatsApp</p>
        <p className="mt-2 text-[11.5px] font-semibold text-white/85">Pedidos, dúvidas e orçamentos</p>
        <div className="mt-6"><TapQr accent="#13a650" /></div>
        <Footer />
      </div>
    </Plaque>
  );
}

/* 04 · Placa híbrida Google + Instagram */
export function PlacaHibrida() {
  return (
    <Plaque w={360} bg="linear-gradient(180deg,#151515 0%,#070707 100%)">
      <div className="flex h-1.5 w-full" aria-hidden>
        <span className="flex-1" style={{ background: "linear-gradient(90deg,#4285F4,#EA4335,#FBBC05,#34A853)" }} />
        <span className="flex-1" style={{ background: "linear-gradient(90deg,#fa7e1e,#d62976,#962fbf)" }} />
      </div>
      <div className="flex flex-1 flex-col px-6 pb-5 pt-6 text-center">
        <p className="text-[22px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">Avalie e siga<br />o nosso trabalho</p>
        <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-white px-3 py-2">
          <TapIcon size={26} accent="#34A853" />
          <p className="text-left text-[11px] font-extrabold uppercase leading-tight text-[#0b0b0b]">Aproxime o celular<br /><span className="font-semibold normal-case text-black/55">abre a avaliação no Google</span></p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[{ t: "Avalie", sub: <GoogleWord size={17} />, }, { t: "Siga", sub: <span className="text-[15px] font-bold text-white">Instagram</span> }].map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-2 rounded-[16px] border border-white/14 bg-white/[0.05] p-3">
              <Qr size={96} pad={5} radius={9} />
              <p className="text-[11px] font-extrabold uppercase tracking-[0.06em] text-white/70">{c.t} no</p>
              {c.sub}
            </div>
          ))}
        </div>
        <Footer />
      </div>
    </Plaque>
  );
}

/* 05 · Placa Tripadvisor */
export function PlacaTripadvisor() {
  return (
    <Plaque bg="linear-gradient(180deg,#34e0a1 0%,#22c587 100%)" border="rgba(0,0,0,.12)">
      <div className="flex flex-1 flex-col px-6 pb-5 pt-7 text-center">
        <p className="text-[13px] font-extrabold uppercase tracking-[0.22em] text-black/70">Tripadvisor</p>
        <div className="mt-3 flex justify-center gap-1.5" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="size-[18px] rounded-full border-[3px] border-black bg-black" />)}</div>
        <p className="mt-4 text-[23px] font-extrabold leading-[1.08] tracking-[-0.02em] text-black">Como foi<br />sua experiência?</p>
        <p className="mt-2 text-[11.5px] font-semibold text-black/60">Sua avaliação ajuda outros viajantes</p>
        <div className="mt-6"><TapQr accent="#0b0b0b" /></div>
        <Footer tone="dark" />
      </div>
    </Plaque>
  );
}

/* 06 · Placa personalizada (exemplo com cores do cliente) */
export function PlacaPersonalizada() {
  return (
    <Plaque bg="linear-gradient(170deg,#1b2a4a 0%,#0c1426 100%)">
      <div className="flex flex-1 flex-col px-6 pb-5 pt-7 text-center">
        <div className="mx-auto"><ClientLogo w={120} h={48} label="LOGO DO CLIENTE" /></div>
        <p className="mt-5 text-[23px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">Sua mensagem<br />em destaque</p>
        <p className="mt-2 text-[11.5px] font-medium text-white/60">Site, cardápio, Pix, Wi-Fi ou promoção</p>
        <div className="mt-6"><TapQr accent="#f5b942" /></div>
        <div className="mt-auto flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}>
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">Sua identidade</span>
          <span style={{ opacity: 0.75 }}><InnovaiMark size={8.5} /></span>
        </div>
      </div>
    </Plaque>
  );
}

/* 07 · Placa quadrada de mesa: cardápio digital (10 × 10 cm) */
export function PlacaCardapio() {
  return (
    <Plaque w={300} h={300} bg="linear-gradient(180deg,#2b2016 0%,#120d08 100%)" border="rgba(245,194,107,.3)">
      <div className="flex flex-1 flex-col px-5 pb-4 pt-5 text-center">
        <div className="flex items-center justify-between">
          <div className="text-left">
            <p className="text-[22px] font-extrabold leading-none tracking-[-0.02em] text-white">Cardápio</p>
            <p className="text-[13px] font-medium italic leading-tight text-[#f5c26b]">digital</p>
          </div>
          <span className="rounded-full border border-[#f5c26b]/60 px-3 py-1 text-[11px] font-extrabold tracking-[0.18em] text-[#f5c26b]">MESA 12</span>
        </div>
        <div className="mt-3"><TapQr accent="#c8902f" qr={98} /></div>
        <Footer />
      </div>
    </Plaque>
  );
}

/* Cartão: frente e verso lado a lado (85 × 54 mm) */
function CardFace({ children, bg, border = "rgba(255,255,255,.14)" }: { children: ReactNode; bg: string; border?: string }) {
  return (
    <div className="relative overflow-hidden" style={{ width: 300, height: 190, borderRadius: 16, background: bg, boxShadow: `0 0 0 1px ${border}, 0 30px 50px -25px rgba(0,0,0,.8)` }}>
      {children}
      <span className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(120deg, rgba(255,255,255,.16), transparent 35%)" }} aria-hidden />
    </div>
  );
}
export function FaceLabel({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">{children}</p>;
}

/* 08 · Cartão de visita digital NFC */
export function CartaoVisitaFrente() {
  return (
        <CardFace bg="linear-gradient(135deg,#1c1c1c 0%,#050505 100%)">
          <div className="flex h-full flex-col justify-between p-5">
            <div className="flex items-start justify-between">
              <ClientLogo w={84} h={30} />
              <NfcSymbol size={26} color="#A6FF00" />
            </div>
            <div>
              <p className="text-[20px] font-extrabold leading-tight tracking-[-0.01em] text-white">Seu Nome</p>
              <p className="text-[11px] font-medium text-white/60">Cargo · Empresa</p>
            </div>
          </div>
        </CardFace>
  );
}
export function CartaoVisitaVerso() {
  return (
        <CardFace bg="linear-gradient(135deg,#A6FF00 0%,#86d600 100%)" border="rgba(0,0,0,.1)">
          <div className="flex h-full items-center gap-4 p-5">
            <Qr size={110} pad={6} radius={10} />
            <div className="flex flex-1 flex-col gap-2 text-black">
              <div className="flex items-center gap-1.5"><TapIcon size={24} /><p className="text-[11px] font-extrabold uppercase leading-tight">Aproxime<br />ou escaneie</p></div>
              <p className="text-[10px] font-semibold leading-snug text-black/65">Salve meu contato, WhatsApp e redes em um toque.</p>
              <span className="mt-1"><InnovaiMark tone="dark" size={7.5} /></span>
            </div>
          </div>
        </CardFace>
  );
}

/* 09 · Cartão de avaliação Google (para a equipe entregar ao cliente) */
export function CartaoGoogleFrente() {
  return (
        <CardFace bg="linear-gradient(135deg,#ffffff 0%,#eef0f3 100%)" border="rgba(0,0,0,.08)">
          <div className="flex h-1.5 w-full" aria-hidden>{["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>
          <div className="flex h-[calc(100%-6px)] flex-col justify-between p-5">
            <div className="flex items-start justify-between">
              <div><GoogleWord size={26} /><div className="mt-1"><GoldStars size={14} /></div></div>
              <NfcSymbol size={26} color="#0b0b0b" />
            </div>
            <div className="flex items-end justify-between">
              <p className="text-[17px] font-extrabold leading-[1.1] tracking-[-0.01em] text-black">Avalie nosso<br />atendimento</p>
              <ClientLogo tone="dark" w={70} h={26} />
            </div>
          </div>
        </CardFace>
  );
}
export function CartaoGoogleVerso() {
  return (
        <CardFace bg="linear-gradient(135deg,#161616 0%,#050505 100%)">
          <div className="flex h-full items-center gap-4 p-5">
            <Qr size={110} pad={6} radius={10} />
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-center gap-1.5"><TapIcon size={24} color="#fff" accent="#34A853" /><p className="text-[11px] font-extrabold uppercase leading-tight text-white">Aproxime<br />ou escaneie</p></div>
              <p className="text-[10px] font-medium leading-snug text-white/60">A tela de avaliação abre direto no celular.</p>
              <span className="mt-1" style={{ opacity: 0.75 }}><InnovaiMark size={7.5} /></span>
            </div>
          </div>
        </CardFace>
  );
}

/* 10 · Adesivo NFC de avaliação Google (Ø 70 mm) */
export function AdesivoGoogle() {
  return (
    <div className="relative" style={{ width: 300, height: 300 }}>
      <svg viewBox="0 0 300 300" className="absolute inset-0" aria-hidden>
        <defs>
          <path id="arcTop" d="M 40 150 A 110 110 0 0 1 260 150" />
          <path id="arcBot" d="M 52 150 A 98 98 0 0 0 248 150" />
          <radialGradient id="stk" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#1e1e1e" /><stop offset="1" stopColor="#050505" /></radialGradient>
        </defs>
        <circle cx="150" cy="150" r="146" fill="#ffffff" />
        <circle cx="150" cy="150" r="134" fill="url(#stk)" />
        <circle cx="150" cy="150" r="134" fill="none" stroke="url(#g)" strokeWidth="0" />
        <text fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="15" letterSpacing="4" fill="#ffffff"><textPath href="#arcTop" startOffset="50%" textAnchor="middle">APROXIME O CELULAR</textPath></text>
        <text fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="12" letterSpacing="3" fill="#A6FF00"><textPath href="#arcBot" startOffset="50%" textAnchor="middle">OU ESCANEIE O QR CODE</textPath></text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pb-2">
        <GoogleWord size={22} />
        <Qr size={84} pad={5} radius={10} />
        <GoldStars size={12} />
      </div>
      <span className="absolute bottom-[30px] left-1/2 -translate-x-1/2" style={{ opacity: 0.7 }}><InnovaiMark size={6.5} /></span>
      <span className="absolute left-[34px] top-1/2 -translate-y-1/2"><NfcSymbol size={20} color="#A6FF00" /></span>
      <span className="absolute right-[34px] top-1/2 -translate-y-1/2 scale-x-[-1]"><NfcSymbol size={20} color="#A6FF00" /></span>
    </div>
  );
}

export function AdesivoVerso() {
  return (
    <div className="relative grid place-items-center rounded-full" style={{ width: 300, height: 300, background: "radial-gradient(circle at 35% 30%, #f4f4f4, #d9d9d9)", boxShadow: "0 30px 50px -25px rgba(0,0,0,.8)" }}>
      <div className="flex flex-col items-center gap-2 text-center">
        <InnovaiMark tone="dark" size={13} />
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/45">Destaque e cole</p>
        <p className="max-w-[170px] text-[9px] leading-snug text-black/45">Superfície limpa e seca. Evite colar direto sobre metal.</p>
      </div>
    </div>
  );
}

/* 12 · Bolinha NFC de mesa: cardápio digital (Ø 5 cm) — colada na mesa, só tem frente */
export function BolinhaMesa() {
  return (
    <div className="relative grid place-items-center rounded-full" style={{ width: 240, height: 240, background: "radial-gradient(circle at 35% 28%, #262626, #050505 75%)", boxShadow: "0 0 0 5px #A6FF00, 0 0 0 6px rgba(0,0,0,.4), 0 30px 50px -25px rgba(0,0,0,.85)" }}>
      <span className="pointer-events-none absolute inset-0 rounded-full" style={{ background: "linear-gradient(130deg, rgba(255,255,255,.18), transparent 40%)" }} aria-hidden />
      <div className="flex flex-col items-center text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-white/55">Mesa <span className="text-[15px] font-extrabold tracking-normal text-white">12</span></p>
        <span className="mt-2"><ClientLogo w={80} h={28} /></span>
        <span className="mt-2"><TapIcon size={34} color="#ffffff" accent="#A6FF00" /></span>
        <p className="text-[14px] font-extrabold uppercase leading-none tracking-[0.04em] text-white">Aproxime</p>
        <p className="mt-1 text-[10.5px] font-semibold text-[#A6FF00]">Cardápio digital</p>
      </div>
      <span className="absolute bottom-[14px] left-1/2 -translate-x-1/2" style={{ opacity: 0.55 }}><InnovaiMark size={5.5} /></span>
    </div>
  );
}
/** Parte de baixo (adesiva): lisa, sem arte. */
export function BolinhaMesaVerso() {
  return <div className="rounded-full" style={{ width: 240, height: 240, background: "radial-gradient(circle at 35% 30%, #efefef, #cfcfcf)", boxShadow: "0 0 0 5px #A6FF00" }} />;
}

/* 11 · Chaveiro NFC (frente e verso, com argola) */
function KeyTag({ children, bg }: { children: ReactNode; bg: string }) {
  return (
    <div className="relative flex flex-col items-center" style={{ width: 150 }}>
      {/* argola */}
      <svg viewBox="0 0 60 60" className="relative z-10 -mb-[22px] size-[58px]" aria-hidden>
        <circle cx="30" cy="30" r="22" fill="none" stroke="url(#ring)" strokeWidth="5" />
        <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f2f2" /><stop offset=".5" stopColor="#8d8d8d" /><stop offset="1" stopColor="#e6e6e6" /></linearGradient></defs>
      </svg>
      <div className="relative overflow-hidden" style={{ width: 150, height: 220, borderRadius: "75px 75px 28px 28px", background: bg, boxShadow: "0 0 0 1px rgba(255,255,255,.14), 0 30px 50px -25px rgba(0,0,0,.8)" }}>
        <span className="absolute left-1/2 top-[14px] size-[18px] -translate-x-1/2 rounded-full bg-[#0b0b0b] shadow-[inset_0_2px_3px_rgba(0,0,0,.8),0_0_0_2px_rgba(255,255,255,.18)]" aria-hidden />
        {children}
        <span className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(120deg, rgba(255,255,255,.18), transparent 40%)" }} aria-hidden />
      </div>
    </div>
  );
}
export function ChaveiroFrente() {
  return (
        <KeyTag bg="linear-gradient(180deg,#1a1a1a 0%,#050505 100%)">
          <div className="flex h-full flex-col items-center px-4 pb-4 pt-12 text-center">
            <NfcSymbol size={34} color="#A6FF00" />
            <p className="mt-3 text-[15px] font-extrabold leading-tight text-white">Aproxime<br />o celular</p>
            <p className="mt-1.5 text-[9.5px] font-medium leading-snug text-white/55">Meus contatos, redes<br />e avaliação em 1 toque</p>
            <div className="mt-auto"><ClientLogo w={84} h={26} /></div>
          </div>
        </KeyTag>
  );
}
export function ChaveiroVerso() {
  return (
        <KeyTag bg="linear-gradient(180deg,#A6FF00 0%,#86d600 100%)">
          <div className="flex h-full flex-col items-center px-4 pb-4 pt-12 text-center">
            <Qr size={96} pad={5} radius={10} />
            <p className="mt-2.5 text-[12px] font-extrabold uppercase leading-tight text-black">Ou escaneie</p>
            <span className="mt-auto"><InnovaiMark tone="dark" size={7.5} /></span>
          </div>
        </KeyTag>
  );
}

export type Design = {
  id: string;
  name: string;
  /** Medidas que o cliente pode escolher (a primeira é a padrão). Uma só = medida fixa. */
  sizes: string[];
  Front: () => ReactNode;
  Back: () => ReactNode;
  /** Peça colada: só a frente tem arte. */
  frontOnly?: boolean;
};

const Back10x15 = () => <PlaqueBack />;

/** Medidas de referência — confirmar com o fornecedor antes de vender. */
const PLACA = ["10 × 15 cm · de pé", "10 × 10 cm · quadrada", "15 × 20 cm · de pé"];

export const designs: Design[] = [
  { id: "01-placa-avaliacao-google", name: "Placa de avaliação Google", sizes: PLACA, Front: PlacaGoogle, Back: Back10x15 },
  { id: "02-placa-instagram", name: "Placa de Instagram", sizes: PLACA, Front: PlacaInstagram, Back: Back10x15 },
  { id: "03-placa-whatsapp", name: "Placa de WhatsApp", sizes: PLACA, Front: PlacaWhatsapp, Back: Back10x15 },
  { id: "04-placa-hibrida-google-instagram", name: "Placa híbrida Google + Instagram", sizes: ["12 × 15 cm · de pé", "15 × 15 cm · quadrada", "15 × 20 cm · de pé"], Front: PlacaHibrida, Back: () => <PlaqueBack w={360} /> },
  { id: "05-placa-tripadvisor", name: "Placa Tripadvisor", sizes: PLACA, Front: PlacaTripadvisor, Back: Back10x15 },
  { id: "06-placa-personalizada", name: "Placa personalizada", sizes: [...PLACA, "Outra medida · sob consulta"], Front: PlacaPersonalizada, Back: Back10x15 },
  { id: "07-placa-cardapio-mesa", name: "Placa de mesa: cardápio digital", sizes: ["10 × 10 cm · quadrada", "10 × 15 cm · de pé"], Front: PlacaCardapio, Back: () => <PlaqueBack h={300} /> },
  { id: "08-cartao-visita-nfc", name: "Cartão de visita digital NFC", sizes: ["8,5 × 5,4 cm · padrão cartão de crédito"], Front: CartaoVisitaFrente, Back: CartaoVisitaVerso },
  { id: "09-cartao-avaliacao-google", name: "Cartão de avaliação Google", sizes: ["8,5 × 5,4 cm · padrão cartão de crédito"], Front: CartaoGoogleFrente, Back: CartaoGoogleVerso },
  { id: "10-adesivo-nfc-google", name: "Adesivo NFC de avaliação Google", sizes: ["Ø 7 cm · redondo"], Front: AdesivoGoogle, Back: AdesivoVerso },
  { id: "11-chaveiro-nfc", name: "Chaveiro NFC", sizes: ["3,5 × 5 cm"], Front: ChaveiroFrente, Back: ChaveiroVerso },
  { id: "12-bolinha-mesa-cardapio", name: "Bolinha NFC de mesa: cardápio digital", sizes: ["Ø 5 cm · redonda"], Front: BolinhaMesa, Back: BolinhaMesaVerso, frontOnly: true },
];
