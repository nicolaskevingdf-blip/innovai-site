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
function Plaque({ children, w = 300, h = 450, bg, border = "rgba(255,255,255,.14)", stand = true, blank = false }: { children: ReactNode; w?: number; h?: number; bg: string; border?: string; stand?: boolean; blank?: boolean }) {
  return (
    <div className="relative" style={{ width: w + 24, paddingBottom: stand ? 30 : 0 }}>
      <div
        className="relative mx-auto flex flex-col overflow-hidden"
        style={{
          width: w, height: h, borderRadius: 26, background: bg,
          boxShadow: `0 0 0 1px ${border}, 0 2px 0 0 rgba(255,255,255,.25) inset, 0 50px 70px -30px rgba(0,0,0,.75), 0 18px 30px -18px rgba(0,0,0,.6)`,
        }}
      >
        {!blank && children}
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


/** Props comuns das peças: `blank` desenha só o material (verso sem impressão). */
export type FaceProps = { stand?: boolean; blank?: boolean; /** Altura ÷ largura da medida escolhida. */ ratio?: number };

/* ════════════════════════════ AS PEÇAS ════════════════════════════ */

/* Arte das placas que se adapta à medida: mais quadrada no 10 × 10, mais alta no 10 × 15. */
type PlaqueArt = {
  bg: string;
  border?: string;
  ink?: "light" | "dark";
  accent: string;
  stripe?: ReactNode;
  /** Ícone/marca grande (formatos altos). */
  icon: ReactNode;
  /** Ícone/marca pequeno (formato quadrado). */
  iconSmall: ReactNode;
  title: ReactNode;
  /** Título em uma linha para o formato quadrado. */
  titleShort: ReactNode;
  subtitle?: ReactNode;
  footer?: ReactNode;
};

const W = 300;

function StdPlaque({ art, stand = true, blank = false, ratio = 1.5 }: FaceProps & { art: PlaqueArt }) {
  const h = Math.round(W * ratio);
  const sq = ratio < 1.2;
  const mid = !sq && ratio < 1.45;
  const dark = art.ink === "dark";
  const ink = dark ? "text-black" : "text-white";
  const sub = dark ? "text-black/60" : "text-white/65";
  return (
    <Plaque w={W} h={h} stand={stand} blank={blank} bg={art.bg} border={art.border}>
      {art.stripe}
      <div className={`flex flex-1 flex-col text-center ${sq ? "px-5 pb-4 pt-4" : "px-6 pb-5 pt-6"}`}>
        {sq ? (
          <div className="flex items-center justify-center gap-3">
            <span className="shrink-0">{art.iconSmall}</span>
            <p className={`text-left text-[17px] font-extrabold leading-[1.08] tracking-[-0.02em] ${ink}`}>{art.titleShort}</p>
          </div>
        ) : (
          <>
            <div className="flex justify-center">{art.icon}</div>
            <p className={`${mid ? "mt-3 text-[21px]" : "mt-4 text-[23px]"} font-extrabold leading-[1.08] tracking-[-0.02em] ${ink}`}>{art.title}</p>
            {art.subtitle && <div className={`mt-2 text-[11.5px] font-semibold ${sub}`}>{art.subtitle}</div>}
          </>
        )}
        <div className="flex flex-1 items-center py-3">
          <div className="w-full"><TapQr accent={art.accent} qr={sq ? 98 : mid ? 106 : 116} /></div>
        </div>
        {art.footer ?? <Footer tone={dark ? "dark" : "light"} />}
      </div>
    </Plaque>
  );
}

const googleStripe = <div className="flex h-1.5 w-full shrink-0" aria-hidden>{["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>;

const IgGlyph = ({ s = 58 }: { s?: number }) => (
  <span className="grid place-items-center border-white" style={{ width: s, height: s, borderRadius: s * 0.31, borderWidth: s * 0.052 }}>
    <span className="relative block rounded-full border-white" style={{ width: s * 0.41, height: s * 0.41, borderWidth: s * 0.052 }}>
      <span className="absolute rounded-full bg-white" style={{ width: s * 0.1, height: s * 0.1, right: -s * 0.19, top: -s * 0.19 }} />
    </span>
  </span>
);
const WaGlyph = ({ s = 56 }: { s?: number }) => (
  <svg viewBox="0 0 24 24" style={{ width: s, height: s }} fill="#fff" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>
);
const TripDots = ({ s = 18 }: { s?: number }) => <span className="flex justify-center gap-1.5" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="rounded-full bg-black" style={{ width: s, height: s }} />)}</span>;
const Cutlery = ({ s = 26 }: { s?: number }) => (
  <svg viewBox="0 0 24 24" style={{ width: s, height: s }} fill="none" stroke="#f5c26b" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2.5 5-2 8h2v10" /></svg>
);

/* 01 · Placa de avaliação Google */
export function PlacaGoogle(p: FaceProps = {}) {
  return <StdPlaque {...p} art={{
    bg: "linear-gradient(180deg,#151515 0%,#070707 100%)", accent: "#34A853", stripe: googleStripe,
    icon: <div className="flex flex-col items-center gap-2"><GoogleWord size={38} /><GoldStars size={20} /></div>,
    iconSmall: <div className="flex flex-col items-center gap-1"><GoogleWord size={24} /><GoldStars size={11} gap={2} /></div>,
    title: <>Gostou?<br />Avalie a gente!</>, titleShort: <>Gostou?<br />Avalie a gente!</>,
    subtitle: "Leva menos de 30 segundos",
  }} />;
}

/* 02 · Placa de Instagram */
export function PlacaInstagram(p: FaceProps = {}) {
  return <StdPlaque {...p} art={{
    bg: "radial-gradient(120% 90% at 0% 100%, #feda75 0%, #fa7e1e 22%, #d62976 48%, #962fbf 74%, #4f5bd5 100%)", border: "rgba(255,255,255,.25)", accent: "#d62976",
    icon: <IgGlyph />, iconSmall: <IgGlyph s={40} />,
    title: <>Siga a gente<br />no Instagram</>, titleShort: <>Siga a gente<br />no Instagram</>,
    subtitle: <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-[13px] font-bold text-white">@seunegocio</span>,
  }} />;
}

/* 03 · Placa de WhatsApp */
export function PlacaWhatsapp(p: FaceProps = {}) {
  return <StdPlaque {...p} art={{
    bg: "linear-gradient(160deg,#2fe27a 0%,#13a650 55%,#0b7d3b 100%)", border: "rgba(255,255,255,.25)", accent: "#13a650",
    icon: <WaGlyph />, iconSmall: <WaGlyph s={40} />,
    title: <>Fale com a gente<br />no WhatsApp</>, titleShort: <>Fale com a gente<br />no WhatsApp</>,
    subtitle: <span className="text-white/85">Pedidos, dúvidas e orçamentos</span>,
  }} />;
}

/* 05 · Placa Tripadvisor */
export function PlacaTripadvisor(p: FaceProps = {}) {
  return <StdPlaque {...p} art={{
    bg: "linear-gradient(180deg,#34e0a1 0%,#22c587 100%)", border: "rgba(0,0,0,.12)", ink: "dark", accent: "#0b0b0b",
    icon: <div className="flex flex-col items-center gap-3"><p className="text-[13px] font-extrabold uppercase tracking-[0.22em] text-black/70">Tripadvisor</p><TripDots /></div>,
    iconSmall: <div className="flex flex-col items-center gap-1.5"><p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-black/70">Tripadvisor</p><TripDots s={10} /></div>,
    title: <>Como foi<br />sua experiência?</>, titleShort: <>Como foi sua<br />experiência?</>,
    subtitle: "Sua avaliação ajuda outros viajantes",
  }} />;
}

/* 06 · Placa personalizada (exemplo com cores do cliente) */
export function PlacaPersonalizada(p: FaceProps = {}) {
  return <StdPlaque {...p} art={{
    bg: "linear-gradient(170deg,#1b2a4a 0%,#0c1426 100%)", accent: "#f5b942",
    icon: <ClientLogo w={120} h={48} label="LOGO DO CLIENTE" />, iconSmall: <ClientLogo w={74} h={40} label="SUA LOGO" />,
    title: <>Sua mensagem<br />em destaque</>, titleShort: <>Sua mensagem<br />em destaque</>,
    subtitle: <span className="font-medium">Site, cardápio, Pix, Wi-Fi ou promoção</span>,
    footer: (
      <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}>
        <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">Sua identidade</span>
        <span style={{ opacity: 0.75 }}><InnovaiMark size={8.5} /></span>
      </div>
    ),
  }} />;
}

/* 07 · Placa de mesa: cardápio digital */
export function PlacaCardapio(p: FaceProps = {}) {
  const mesa = <span className="inline-block rounded-full border border-[#f5c26b]/60 px-3 py-0.5 text-[11px] font-extrabold tracking-[0.18em] text-[#f5c26b]">MESA 12</span>;
  return <StdPlaque {...p} art={{
    bg: "linear-gradient(180deg,#2b2016 0%,#120d08 100%)", border: "rgba(245,194,107,.3)", accent: "#c8902f",
    icon: <div className="flex items-center gap-2"><span className="h-px w-8 bg-[#f5c26b]/50" /><Cutlery /><span className="h-px w-8 bg-[#f5c26b]/50" /></div>,
    iconSmall: mesa,
    title: <>Cardápio<br /><span className="text-[0.62em] font-medium italic text-[#f5c26b]">digital</span></>,
    titleShort: <>Cardápio<br /><span className="text-[0.75em] font-medium italic text-[#f5c26b]">digital</span></>,
    subtitle: mesa,
  }} />;
}

/* 04 · Placa híbrida Google + Instagram */
export function PlacaHibrida({ stand = true, blank = false, ratio = 1.5 }: FaceProps = {}) {
  const h = Math.round(W * ratio), sq = ratio < 1.2, mid = !sq && ratio < 1.45;
  const qr = sq ? 72 : mid ? 80 : 86;
  return (
    <Plaque w={W} h={h} stand={stand} blank={blank} bg="linear-gradient(180deg,#151515 0%,#070707 100%)">
      <div className="flex h-1.5 w-full shrink-0" aria-hidden>
        <span className="flex-1" style={{ background: "linear-gradient(90deg,#4285F4,#EA4335,#FBBC05,#34A853)" }} />
        <span className="flex-1" style={{ background: "linear-gradient(90deg,#fa7e1e,#d62976,#962fbf)" }} />
      </div>
      <div className={`flex flex-1 flex-col text-center ${sq ? "px-5 pb-4 pt-3" : "px-6 pb-5 pt-6"}`}>
        <p className={`${sq ? "text-[16px]" : mid ? "text-[20px]" : "text-[22px]"} font-extrabold leading-[1.08] tracking-[-0.02em] text-white`}>{sq ? "Avalie e siga o nosso trabalho" : <>Avalie e siga<br />o nosso trabalho</>}</p>
        <div className={`${sq ? "mt-2 py-1.5" : "mt-4 py-2"} flex items-center justify-center gap-2 rounded-full bg-white px-3`}>
          <TapIcon size={sq ? 20 : 26} accent="#34A853" />
          <p className="text-left text-[11px] font-extrabold uppercase leading-tight text-[#0b0b0b]">Aproxime o celular<br /><span className="font-semibold normal-case text-black/55">abre a avaliação no Google</span></p>
        </div>
        <div className="flex flex-1 items-center py-2.5">
          <div className="grid w-full grid-cols-2 gap-2.5">
            {[{ t: "Avalie no", sub: <GoogleWord size={15} /> }, { t: "Siga no", sub: <span className="text-[13px] font-bold text-white">Instagram</span> }].map((c, i) => (
              <div key={i} className={`flex flex-col items-center gap-1 rounded-[16px] border border-white/14 bg-white/[0.05] ${sq ? "p-2" : "p-3"}`}>
                <Qr size={qr} pad={5} radius={9} />
                <p className="text-[9.5px] font-extrabold uppercase tracking-[0.06em] text-white/70">{c.t}</p>
                {c.sub}
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </Plaque>
  );
}

/* Cartão: frente e verso lado a lado (85 × 54 mm) */
function CardFace({ children, bg, border = "rgba(255,255,255,.14)", blank = false }: { children: ReactNode; bg: string; border?: string; blank?: boolean }) {
  return (
    <div className="relative overflow-hidden" style={{ width: 300, height: 190, borderRadius: 16, background: bg, boxShadow: `0 0 0 1px ${border}, 0 30px 50px -25px rgba(0,0,0,.8)` }}>
      {!blank && children}
      <span className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(120deg, rgba(255,255,255,.16), transparent 35%)" }} aria-hidden />
    </div>
  );
}
export function FaceLabel({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">{children}</p>;
}

/* 08 · Cartão de visita digital NFC */
export function CartaoVisitaFrente({ blank = false }: FaceProps = {}) {
  return (
    <CardFace blank={blank} bg="linear-gradient(135deg,#1c1c1c 0%,#050505 100%)">
      <div className="flex h-full gap-4 p-5">
        <div className="flex flex-1 flex-col justify-between">
          <ClientLogo w={84} h={30} />
          <div>
            <p className="text-[19px] font-extrabold leading-tight tracking-[-0.01em] text-white">Seu Nome</p>
            <p className="text-[11px] font-medium text-white/60">Cargo · Empresa</p>
          </div>
          <span style={{ opacity: 0.75 }}><InnovaiMark size={7} /></span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2">
          <Qr size={92} pad={5} radius={9} />
          <span className="flex items-center gap-1"><NfcSymbol size={14} color="#A6FF00" /><span className="text-[8.5px] font-extrabold uppercase leading-tight text-white">Aproxime<br />ou escaneie</span></span>
        </div>
      </div>
    </CardFace>
  );
}

/* 09 · Cartão de avaliação Google (para a equipe entregar ao cliente) */
export function CartaoGoogleFrente({ blank = false }: FaceProps = {}) {
  return (
    <CardFace blank={blank} bg="linear-gradient(135deg,#ffffff 0%,#eef0f3 100%)" border="rgba(0,0,0,.08)">
      <div className="flex h-1.5 w-full" aria-hidden>{["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>
      <div className="flex h-[calc(100%-6px)] gap-4 p-5 pt-4">
        <div className="flex flex-1 flex-col justify-between">
          <div><GoogleWord size={24} /><div className="mt-0.5"><GoldStars size={13} /></div></div>
          <p className="text-[15px] font-extrabold leading-[1.1] tracking-[-0.01em] text-black">Avalie nosso<br />atendimento</p>
          <div className="flex items-center gap-2"><ClientLogo tone="dark" w={64} h={24} /><span style={{ opacity: 0.75 }}><InnovaiMark tone="dark" size={6.5} /></span></div>
        </div>
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="rounded-[10px] bg-[#0b0b0b] p-1"><Qr size={86} pad={4} radius={7} /></div>
          <span className="flex items-center gap-1"><TapIcon size={16} accent="#34A853" /><span className="text-[8.5px] font-extrabold uppercase leading-tight text-black">Aproxime<br />ou escaneie</span></span>
        </div>
      </div>
    </CardFace>
  );
}

/* 10 · Adesivo NFC de avaliação Google (Ø 70 mm) */
export function AdesivoGoogle(_: FaceProps = {}) {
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
  return <div className="rounded-full" style={{ width: 300, height: 300, background: "radial-gradient(circle at 35% 30%, #f4f4f4, #d6d6d6)", boxShadow: "0 30px 50px -25px rgba(0,0,0,.8)" }} />;
}

/* 12 · Bolinha NFC de mesa: cardápio digital (Ø 5 cm) — colada na mesa, só tem frente */
export function BolinhaMesa(_: FaceProps = {}) {
  return (
    <div className="relative grid place-items-center rounded-full" style={{ width: 240, height: 240, background: "radial-gradient(circle at 35% 28%, #262626, #050505 75%)", boxShadow: "0 0 0 5px #A6FF00, 0 0 0 6px rgba(0,0,0,.4), 0 30px 50px -25px rgba(0,0,0,.85)" }}>
      <span className="pointer-events-none absolute inset-0 rounded-full" style={{ background: "linear-gradient(130deg, rgba(255,255,255,.18), transparent 40%)" }} aria-hidden />
      <div className="flex flex-col items-center text-center">
        <p className="-mt-3 text-[10px] font-bold uppercase tracking-[0.26em] text-white/55">Mesa <span className="text-[15px] font-extrabold tracking-normal text-white">12</span></p>
        <span className="mt-2"><ClientLogo w={80} h={28} /></span>
        <span className="mt-2"><TapIcon size={34} color="#ffffff" accent="#A6FF00" /></span>
        <p className="text-[14px] font-extrabold uppercase leading-none tracking-[0.04em] text-white">Aproxime</p>
        <p className="mt-1 text-[10.5px] font-semibold text-[#A6FF00]">Cardápio digital</p>
      </div>
      <span className="absolute bottom-[16px] left-1/2 -translate-x-1/2" style={{ opacity: 0.75 }}><InnovaiMark size={8.5} /></span>
    </div>
  );
}
/** Parte de baixo (adesiva): lisa, sem arte. */
export function BolinhaMesaVerso() {
  return <div className="rounded-full" style={{ width: 240, height: 240, background: "radial-gradient(circle at 35% 30%, #efefef, #cfcfcf)", boxShadow: "0 0 0 5px #A6FF00" }} />;
}

/* 11 · Chaveiro NFC (frente e verso, com argola) */
function KeyTag({ children, bg, blank = false }: { children: ReactNode; bg: string; blank?: boolean }) {
  return (
    <div className="relative flex flex-col items-center" style={{ width: 150 }}>
      {/* argola */}
      <svg viewBox="0 0 60 60" className="relative z-10 -mb-[22px] size-[58px]" aria-hidden>
        <circle cx="30" cy="30" r="22" fill="none" stroke="url(#ring)" strokeWidth="5" />
        <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f2f2" /><stop offset=".5" stopColor="#8d8d8d" /><stop offset="1" stopColor="#e6e6e6" /></linearGradient></defs>
      </svg>
      <div className="relative overflow-hidden" style={{ width: 150, height: 220, borderRadius: "75px 75px 28px 28px", background: bg, boxShadow: "0 0 0 1px rgba(255,255,255,.14), 0 30px 50px -25px rgba(0,0,0,.8)" }}>
        <span className="absolute left-1/2 top-[14px] size-[18px] -translate-x-1/2 rounded-full bg-[#0b0b0b] shadow-[inset_0_2px_3px_rgba(0,0,0,.8),0_0_0_2px_rgba(255,255,255,.18)]" aria-hidden />
        {!blank && children}
        <span className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(120deg, rgba(255,255,255,.18), transparent 40%)" }} aria-hidden />
      </div>
    </div>
  );
}
export function ChaveiroFrente({ blank = false }: FaceProps = {}) {
  return (
    <KeyTag blank={blank} bg="linear-gradient(180deg,#1a1a1a 0%,#050505 100%)">
      <div className="flex h-full flex-col items-center px-4 pb-3.5 pt-11 text-center">
        <NfcSymbol size={32} color="#A6FF00" />
        <p className="mt-2.5 text-[15px] font-extrabold leading-tight text-white">Aproxime<br />o celular</p>
        <p className="mt-1 text-[9px] font-medium leading-snug text-white/55">Contatos e redes<br />em 1 toque</p>
        <div className="mt-auto"><ClientLogo w={80} h={24} /></div>
        <span className="mt-2" style={{ opacity: 0.75 }}><InnovaiMark size={6.5} /></span>
      </div>
    </KeyTag>
  );
}

export type Design = {
  id: string;
  name: string;
  /** Medidas que o cliente pode escolher (a primeira é a padrão). Uma só = medida fixa. */
  sizes: string[];
  Front: (p?: FaceProps) => ReactNode;
  /** Verso: só o material, sem impressão (a produção é só frente). */
  Back: (p?: FaceProps) => ReactNode;
};


/** Medidas de referência — confirmar com o fornecedor. Só a de pé tem base e verso; as outras são coladas. */
export const DE_PE = "10 × 15 cm · de pé, com base";
const PLACA = [DE_PE, "10 × 10 cm · para colar", "15 × 20 cm · para colar"];
export const isStanding = (size: string) => size === DE_PE;

export const designs: Design[] = [
  { id: "01-placa-avaliacao-google", name: "Placa de avaliação Google", sizes: PLACA, Front: PlacaGoogle, Back: (p) => <PlacaGoogle {...p} blank /> },
  { id: "02-placa-instagram", name: "Placa de Instagram", sizes: PLACA, Front: PlacaInstagram, Back: (p) => <PlacaInstagram {...p} blank /> },
  { id: "03-placa-whatsapp", name: "Placa de WhatsApp", sizes: PLACA, Front: PlacaWhatsapp, Back: (p) => <PlacaWhatsapp {...p} blank /> },
  { id: "04-placa-hibrida-google-instagram", name: "Placa híbrida Google + Instagram", sizes: PLACA, Front: PlacaHibrida, Back: (p) => <PlacaHibrida {...p} blank /> },
  { id: "05-placa-tripadvisor", name: "Placa Tripadvisor", sizes: PLACA, Front: PlacaTripadvisor, Back: (p) => <PlacaTripadvisor {...p} blank /> },
  { id: "06-placa-personalizada", name: "Placa personalizada", sizes: [...PLACA, "Outra medida · sob consulta"], Front: PlacaPersonalizada, Back: (p) => <PlacaPersonalizada {...p} blank /> },
  { id: "07-placa-cardapio-mesa", name: "Placa de mesa: cardápio digital", sizes: ["10 × 10 cm · para colar", DE_PE], Front: PlacaCardapio, Back: (p) => <PlacaCardapio {...p} blank /> },
  { id: "08-cartao-visita-nfc", name: "Cartão de visita digital NFC", sizes: ["8,5 × 5,4 cm · padrão cartão de crédito"], Front: CartaoVisitaFrente, Back: () => <CartaoVisitaFrente blank /> },
  { id: "09-cartao-avaliacao-google", name: "Cartão de avaliação Google", sizes: ["8,5 × 5,4 cm · padrão cartão de crédito"], Front: CartaoGoogleFrente, Back: () => <CartaoGoogleFrente blank /> },
  { id: "10-adesivo-nfc-google", name: "Adesivo NFC de avaliação Google", sizes: ["Ø 7 cm · redondo"], Front: AdesivoGoogle, Back: AdesivoVerso },
  { id: "11-chaveiro-nfc", name: "Chaveiro NFC", sizes: ["3,5 × 5 cm"], Front: ChaveiroFrente, Back: () => <ChaveiroFrente blank /> },
  { id: "12-bolinha-mesa-cardapio", name: "Bolinha NFC de mesa: cardápio digital", sizes: ["Ø 5 cm · redonda, para colar"], Front: BolinhaMesa, Back: BolinhaMesaVerso },
];

