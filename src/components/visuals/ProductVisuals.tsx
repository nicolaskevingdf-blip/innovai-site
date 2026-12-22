import Image from "next/image";
import { Bell, Camera, Check, Database, FileSpreadsheet, Sparkles, Workflow, Zap } from "lucide-react";
import type { Visual } from "@/config/products";
import { FakeQr, IllustrativeTag, NfcWaves, Phone, Stars } from "./primitives";
import { ScaleBox } from "./ScaleBox";
import { Tilt } from "./Tilt";

/* ─────────────────────────── Placa NFC ─────────────────────────── */

export function NfcPlaque({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex flex-col items-center rounded-[1.4rem] border border-white/15 bg-gradient-to-b from-[#1b1b1b] to-[#0a0a0a] px-6 pb-6 pt-7 text-center shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.08)] ${className}`}
    >
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-lime/60 to-transparent" aria-hidden />
      <div className="relative text-lime">
        <span className="ping-soft absolute inset-0 rounded-full border border-lime/50" aria-hidden />
        <NfcWaves className="size-10" />
      </div>
      <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/60">Seu estabelecimento</p>
      <p className="mt-1.5 text-lg font-semibold leading-tight text-white">Gostou? Avalie-nos<br />no Google</p>
      <div className="mt-2"><Stars /></div>
      <div className="mt-4 w-24 rounded-lg bg-white p-1.5"><FakeQr className="w-full" /></div>
      <p className="mt-3 text-[0.6rem] text-white/45">Aproxime o celular ou escaneie</p>
    </div>
  );
}

function ReviewScreen() {
  return (
    <div className="flex h-full flex-col px-4 pb-4">
      <div className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[0.6rem] text-white/50">
        <span className="size-1.5 rounded-full bg-lime" /> g.page/seu-negocio/review
      </div>
      <p className="mt-5 text-[0.7rem] text-white/50">Avaliar</p>
      <p className="text-sm font-semibold text-white">Seu estabelecimento</p>
      <div className="mt-4 flex justify-center"><Stars className="size-6" /></div>
      <div className="mt-4 h-16 rounded-xl border border-white/10 bg-white/[0.03] p-2 text-[0.6rem] leading-relaxed text-white/40">
        Atendimento excelente, voltarei com certeza!
      </div>
      <div className="mt-auto rounded-full bg-lime py-2 text-center text-[0.7rem] font-semibold text-black">Publicar</div>
    </div>
  );
}

export function NfcVisual() {
  return (
    <div className="relative h-[416px] w-[520px]">
      <Tilt className="absolute left-[4%] top-[8%] w-[48%] -rotate-3 [&_.tilt-inner]:rounded-[1.4rem]" max={14}><NfcPlaque /></Tilt>
      <div className="absolute right-[4%] top-[4%] w-[40%] rotate-[6deg] animate-float">
        <Phone className="aspect-[9/18.5]"><ReviewScreen /></Phone>
      </div>
    </div>
  );
}

/* ─────────────────────────── Finance ─────────────────────────── */

function FinanceScreen() {
  const bars = [38, 52, 44, 70, 58, 82, 64];
  return (
    <div className="flex h-full flex-col gap-3 px-4 pb-4 text-white">
      <div className="flex items-center justify-between">
        <span className="text-[0.65rem] text-white/50">Ambiente pessoal</span>
        <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[0.55rem] font-semibold text-lime">Este mês</span>
      </div>
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-3">
        <p className="text-[0.6rem] text-white/50">Saldo disponível estimado</p>
        <p className="mt-0.5 text-xl font-semibold tracking-tight">R$ 4.820,50</p>
        <div className="mt-3 flex h-12 items-end gap-1.5">
          {bars.map((h, i) => (
            <span key={i} className={`flex-1 rounded-sm ${i === 5 ? "bg-lime" : "bg-white/15"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[0.6rem]">
        <div className="rounded-xl bg-white/[0.04] p-2"><p className="text-white/45">Receitas</p><p className="mt-0.5 text-[0.75rem] font-semibold text-lime">R$ 7.300</p></div>
        <div className="rounded-xl bg-white/[0.04] p-2"><p className="text-white/45">Despesas</p><p className="mt-0.5 text-[0.75rem] font-semibold">R$ 2.479</p></div>
      </div>
      <ul className="space-y-1.5 text-[0.62rem]">
        {[["Mercado", "– R$ 182,40"], ["Combustível", "– R$ 85,00"], ["Fatura do cartão", "– R$ 640,12"]].map(([a, b]) => (
          <li key={a} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2.5 py-2">
            <span className="text-white/75">{a}</span><span className="text-white/55">{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NoteReadCard({ className = "" }: { className?: string }) {
  return (
    <div className={`w-56 rounded-2xl border border-lime/30 bg-[#0f0f0f]/95 p-3.5 shadow-glow backdrop-blur ${className}`}>
      <div className="flex items-center gap-2 text-[0.65rem] font-semibold text-lime"><Camera className="size-3.5" /> Nota fiscal lida</div>
      <p className="mt-2 text-sm font-semibold text-white">Supermercado</p>
      <p className="text-[0.65rem] text-white/50">Alimentação · Hoje</p>
      <div className="mt-2.5 flex items-center justify-between">
        <span className="text-base font-semibold text-white">R$ 182,40</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[0.6rem] font-bold text-black"><Check className="size-3" /> Confirmar</span>
      </div>
    </div>
  );
}

export function FinanceVisual() {
  return (
    <div className="relative h-[416px] w-[520px]">
      <div className="absolute left-[12%] top-[2%] w-[44%] -rotate-2">
        <Phone className="aspect-[9/18.5]"><FinanceScreen /></Phone>
      </div>
      <NoteReadCard className="absolute right-[2%] top-[38%] rotate-2 animate-float" />
      <div className="absolute right-[10%] top-[12%] flex items-center gap-2 rounded-full border border-white/10 bg-black/70 px-3 py-2 text-[0.65rem] text-white/80 backdrop-blur">
        <Sparkles className="size-3.5 text-lime" /> “gastei 85 de gasolina”
      </div>
    </div>
  );
}

/* ─────────────────────────── Fila Virtual ─────────────────────────── */

function QueueScreen() {
  return (
    <div className="flex h-full flex-col px-4 pb-4 text-white">
      <p className="text-center text-[0.62rem] text-white/50">Seu estabelecimento</p>
      <div className="mt-3 rounded-2xl border border-lime/30 bg-lime/[0.06] p-4 text-center">
        <p className="text-[0.6rem] uppercase tracking-[0.2em] text-white/50">Sua senha</p>
        <p className="mt-1 text-3xl font-bold tracking-tight text-lime">A-027</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl bg-white/[0.04] p-2"><p className="text-[0.55rem] text-white/45">Posição</p><p className="text-lg font-semibold">3º</p></div>
        <div className="rounded-xl bg-white/[0.04] p-2"><p className="text-[0.55rem] text-white/45">Previsão</p><p className="text-sm font-semibold leading-7">~12 min</p></div>
      </div>
      <div className="mt-3">
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[72%] rounded-full bg-lime" /></div>
        <p className="mt-1.5 text-center text-[0.55rem] text-white/45">Atualizado agora</p>
      </div>
      <div className="mt-auto flex items-center justify-center gap-1.5 rounded-full border border-white/10 py-2 text-[0.58rem] text-white/70">
        <Bell className="size-3 shrink-0 text-lime" /> Aviso no celular ativo
      </div>
    </div>
  );
}

export function TvCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-white/12 bg-[#0d0d0d] p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="rounded-lg bg-gradient-to-br from-[#161616] to-black p-4">
        <p className="text-[0.55rem] uppercase tracking-[0.2em] text-white/45">Chamando agora</p>
        <p className="text-3xl font-bold text-lime">A-024</p>
        <div className="mt-3 flex gap-2 text-[0.6rem] text-white/50">
          <span className="rounded bg-white/[0.06] px-2 py-1">A-023</span>
          <span className="rounded bg-white/[0.06] px-2 py-1">A-022</span>
          <span className="rounded bg-white/[0.06] px-2 py-1">A-021</span>
        </div>
      </div>
    </div>
  );
}

export function FilaVisual() {
  return (
    <div className="relative h-[416px] w-[520px]">
      <TvCard className="absolute left-[2%] top-[14%] w-[52%] -rotate-2" />
      <div className="absolute right-[8%] top-[2%] w-[40%] rotate-[4deg] animate-float">
        <Phone className="aspect-[9/18.5]"><QueueScreen /></Phone>
      </div>
      <div className="absolute bottom-[14%] left-[8%] flex items-center gap-3 rounded-2xl border border-white/10 bg-black/80 p-3 backdrop-blur">
        <div className="w-12 rounded-md bg-white p-1"><FakeQr className="w-full" /></div>
        <div className="text-[0.65rem] leading-snug text-white/75"><span className="font-semibold text-white">Entre na fila</span><br />pelo QR Code</div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Projetos ─────────────────────────── */

export function ProjetosVisual() {
  const nodes = [
    { icon: FileSpreadsheet, label: "Planilhas e pedidos" },
    { icon: Workflow, label: "Automação" },
    { icon: Database, label: "Sistema / API" },
    { icon: Zap, label: "Alertas e relatórios" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="rounded-2xl border border-white/12 bg-[#0d0d0d] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="flex items-center gap-1.5 border-b border-white/8 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" /><span className="size-2.5 rounded-full bg-white/15" /><span className="size-2.5 rounded-full bg-lime/70" />
          <span className="ml-3 text-[0.65rem] text-white/40">painel-da-operacao</span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-4">
          {[["Pedidos hoje", "128"], ["Em rota", "34"], ["Concluídos", "91%"]].map(([a, b], i) => (
            <div key={a} className="rounded-xl bg-white/[0.04] p-3">
              <p className="text-[0.55rem] text-white/45">{a}</p>
              <p className={`mt-1 text-lg font-semibold ${i === 2 ? "text-lime" : "text-white"}`}>{b}</p>
            </div>
          ))}
        </div>
        <div className="px-4 pb-5">
          <p className="mb-2.5 text-[0.6rem] uppercase tracking-[0.16em] text-white/40">Fluxo automatizado</p>
          <ol className="grid grid-cols-2 gap-2">
            {nodes.map((n, i) => (
              <li key={n.label} className={`flex items-center gap-2.5 rounded-xl border p-3 text-[0.7rem] ${i === 1 ? "border-lime/40 bg-lime/[0.07] text-white" : "border-white/10 bg-white/[0.03] text-white/75"}`}>
                <span className="text-[0.6rem] font-semibold text-lime">{i + 1}</span>
                <n.icon className={`size-4 shrink-0 ${i === 1 ? "text-lime" : "text-white/50"}`} />
                <span className="leading-tight">{n.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function ProductVisual({ visual, image, alt }: { visual: Visual; image?: string; alt?: string }) {
  if (image) {
    return <Image src={image} alt={alt ?? ""} width={1040} height={832} className="mx-auto h-auto w-full max-w-[520px] rounded-2xl" />;
  }
  const V = { nfc: NfcVisual, finance: FinanceVisual, fila: FilaVisual, projetos: ProjetosVisual }[visual];
  return (
    <figure className="flex w-full flex-col items-center gap-3">
      {visual === "projetos" ? <V /> : <ScaleBox width={520} height={416}><V /></ScaleBox>}
      <figcaption><IllustrativeTag /></figcaption>
    </figure>
  );
}



/* ─────────────────────────── Hero: o ecossistema ─────────────────────────── */

export function HeroVisual() {
  return (
    <figure className="flex w-full flex-col items-center gap-4">
      <ScaleBox width={560} height={470}>
      <div className="relative h-[470px] w-[560px]">
        <div className="absolute inset-[12%] rounded-full bg-lime/10 blur-3xl" aria-hidden />
        {/* Finance no centro */}
        <div className="absolute left-1/2 top-0 z-20 w-[40%] -translate-x-1/2">
          <Phone className="aspect-[9/18.5]"><FinanceScreen /></Phone>
        </div>
        {/* Placa NFC à esquerda */}
        <NfcPlaque className="absolute -left-[1%] top-[10%] z-10 w-[31%] -rotate-6 px-3 pb-4 pt-5 [&_p]:text-[0.5rem] [&_p:nth-of-type(2)]:text-[0.72rem]" />
        {/* Fila / TV à direita */}
        <TvCard className="absolute -right-[1%] top-[8%] z-10 w-[31%] rotate-3 [&_p:nth-of-type(2)]:text-2xl" />
        <NoteReadCard className="absolute bottom-[4%] right-0 z-30 w-[44%] min-w-[168px]" />
        <div className="absolute bottom-[10%] left-0 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-black/85 px-3 py-2 text-[0.62rem] text-white/80 backdrop-blur">
          <span className="relative flex size-2"><span className="ping-soft absolute inset-0 rounded-full bg-lime" /><span className="relative size-2 rounded-full bg-lime" /></span>
          Senha A-027 · 3º na fila
        </div>
      </div>
      </ScaleBox>
      <figcaption><IllustrativeTag /></figcaption>
    </figure>
  );
}
