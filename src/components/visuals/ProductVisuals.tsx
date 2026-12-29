import Image from "next/image";
import { Bell, Camera, Check, Database, FileSpreadsheet, Sparkles, Workflow, Zap } from "lucide-react";
import type { Visual } from "@/config/products";
import { FakeQr, IllustrativeTag, NfcWaves, Phone, Stars } from "./primitives";
import { ScaleBox } from "./ScaleBox";
import { Tilt } from "./Tilt";
import { BrowserShot, PhoneShot } from "./PhoneShot";
import { FitBox } from "@/components/nfc/FitBox";
import { PlacaGoogle } from "@/components/nfc/designs";

/* ─────────────────────────── Placa NFC ─────────────────────────── */

export function NfcPlaque({ className = "" }: { className?: string }) {
  return (
    <div className={`aspect-[324/480] ${className}`}>
      <FitBox className="h-full w-full" pad={1} max={4}><PlacaGoogle /></FitBox>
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
      <div className="mt-4 h-16 rounded-xl border border-white/10 bg-white/[0.03] p-2 text-[0.6rem] leading-relaxed text-white/60">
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

export const FINANCE_SHOTS = {
  inicio: { src: "/prints/finance/inicio.webp", alt: "Innovai Finance: tela inicial com saldo disponível estimado, entradas e saídas do mês", caption: "Saldo disponível estimado, entradas e saídas do mês" },
  nota: { src: "/prints/finance/nota-fiscal.webp", alt: "Innovai Finance: nota fiscal lida pela IA, pronta para revisar e confirmar", caption: "Foto da nota fiscal lida pela IA, você só confere e confirma" },
  empresa: { src: "/prints/finance/empresa.webp", alt: "Innovai Finance: painel da empresa com resultado do mês e contas a pagar", caption: "Ambiente da empresa: resultado do mês, saldo e contas a pagar" },
  assistente: { src: "/prints/finance/assistente.webp", alt: "Innovai Finance: assistente financeiro respondendo quanto ainda dá para gastar no mês", caption: "Pergunte ao assistente: \u201cquanto posso gastar este mês?\u201d" },
};

export function FinanceVisual() {
  return (
    <div className="relative h-[416px] w-[520px]">
      <div className="absolute inset-[14%] rounded-full bg-lime/10 blur-3xl" aria-hidden />
      <div className="absolute right-[10%] top-[6%] w-[36%] rotate-[5deg]"><PhoneShot src={FINANCE_SHOTS.nota.src} alt={FINANCE_SHOTS.nota.alt} sizes="200px" /></div>
      <div className="absolute left-[16%] top-0 z-10 w-[38%] -rotate-[3deg]"><PhoneShot src={FINANCE_SHOTS.inicio.src} alt={FINANCE_SHOTS.inicio.alt} priority sizes="220px" /></div>
      <div className="absolute bottom-[6%] right-[4%] z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-3 py-2 text-[0.65rem] text-white/80 backdrop-blur">
        <Sparkles className="size-3.5 text-lime" /> Nota fiscal lida pela IA
      </div>
    </div>
  );
}

/* ─────────────────────────── Fila Virtual ─────────────────────────── */


export function TvCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-white/12 bg-[#0d0d0d] p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="rounded-lg bg-gradient-to-br from-[#161616] to-black p-4">
        <p className="text-[0.55rem] uppercase tracking-[0.2em] text-white/60">Chamando agora</p>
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
      <div className="absolute inset-[14%] rounded-full bg-lime/10 blur-3xl" aria-hidden />
      <div className="absolute left-0 top-[8%] w-[80%] -rotate-[1.5deg]">
        <BrowserShot src="/prints/fila/fila-ao-vivo.webp" alt="Fila Virtual: painel da recepção com a fila ao vivo, senhas chamadas e aguardando" w={2000} h={1571} priority sizes="420px" />
      </div>
      <div className="absolute bottom-0 right-[2%] z-10 w-[31%] rotate-[3deg]">
        <PhoneShot src="/prints/fila/cliente-aguardando.webp" alt="Fila Virtual no celular do cliente: senha 78, 6º lugar e previsão de espera" w={1159} h={2000} sizes="170px" />
      </div>
    </div>
  );
}

export function AgendaVisual() {
  return (
    <div className="relative h-[416px] w-[520px]">
      <div className="absolute inset-[14%] rounded-full bg-lime/10 blur-3xl" aria-hidden />
      <div className="absolute left-[12%] top-0 w-[38%] -rotate-[3deg]">
        <PhoneShot src="/prints/agenda/painel.webp" alt="Innovai Agenda: agenda do dia do negócio, com horários marcados e livres" w={1170} h={1992} priority sizes="200px" />
      </div>
      <div className="absolute bottom-0 right-[12%] z-10 w-[34%] rotate-[3deg]">
        <PhoneShot src="/prints/agenda/cliente-horario.webp" alt="Innovai Agenda no celular do cliente: escolha do horário" w={1170} h={1992} sizes="180px" />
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
          <span className="ml-3 text-[0.65rem] text-white/60">painel-da-operacao</span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-4">
          {[["Pedidos hoje", "128"], ["Em rota", "34"], ["Concluídos", "91%"]].map(([a, b], i) => (
            <div key={a} className="rounded-xl bg-white/[0.04] p-3">
              <p className="text-[0.55rem] text-white/60">{a}</p>
              <p className={`mt-1 text-lg font-semibold ${i === 2 ? "text-lime" : "text-white"}`}>{b}</p>
            </div>
          ))}
        </div>
        <div className="px-4 pb-5">
          <p className="mb-2.5 text-[0.6rem] uppercase tracking-[0.16em] text-white/60">Fluxo automatizado</p>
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
  const V = { nfc: NfcVisual, finance: FinanceVisual, fila: FilaVisual, agenda: AgendaVisual, projetos: ProjetosVisual }[visual];
  return (
    <figure className="flex w-full flex-col items-center gap-3">
      {visual === "projetos" ? <V /> : <ScaleBox width={520} height={416}><V /></ScaleBox>}
      <figcaption>{visual === "finance" || visual === "fila" || visual === "agenda" ? <RealTag /> : <IllustrativeTag />}</figcaption>
    </figure>
  );
}



/* ─────────────────────────── Hero: o ecossistema ─────────────────────────── */

function HeroChip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`absolute z-30 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-black/85 px-3 py-1.5 text-[0.68rem] font-semibold text-white/85 backdrop-blur ${className}`}>
      <span className="size-1.5 rounded-full bg-lime" aria-hidden />{children}
    </span>
  );
}

export function HeroVisual() {
  return (
    <figure className="flex w-full flex-col items-center gap-4">
      <ScaleBox width={560} height={470}>
      <div className="relative h-[470px] w-[560px]">
        <div className="absolute inset-[14%] rounded-full bg-lime/10 blur-3xl" aria-hidden />
        {/* Placa NFC (arte aprovada) à esquerda */}
        <div className="absolute left-[1.5%] top-[17%] z-10 h-[252px] w-[154px] -rotate-[7deg]">
          <div className="absolute left-0 top-0 origin-top-left scale-[0.5] drop-shadow-[0_24px_40px_rgb(0_0_0/0.7)]"><PlacaGoogle /></div>
        </div>
        <HeroChip className="left-[3%] top-[73%]">Placa NFC</HeroChip>
        {/* Finance no centro */}
        <div className="absolute left-[31.5%] top-0 z-20 w-[37%]">
          <PhoneShot src={FINANCE_SHOTS.inicio.src} alt={FINANCE_SHOTS.inicio.alt} priority sizes="210px" />
        </div>
        <HeroChip className="bottom-[1%] left-1/2 -translate-x-1/2">Innovai Finance</HeroChip>
        {/* Fila Virtual à direita */}
        <div className="absolute right-[0.5%] top-[14%] z-10 w-[30%] rotate-[6deg]">
          <PhoneShot src="/prints/fila/cliente-chamado.webp" alt="Fila Virtual no celular do cliente: é a sua vez, vá até a recepção" w={1179} h={1878} sizes="170px" />
        </div>
        <HeroChip className="right-[4%] top-[78%]">Fila Virtual</HeroChip>
      </div>
      </ScaleBox>
      <figcaption><span className="pointer-events-none select-none rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-white/50">Telas reais dos apps · dados de demonstração</span></figcaption>
    </figure>
  );
}

/** Etiqueta para telas reais com dados de demonstração. */
export function RealTag() {
  return (
    <span className="pointer-events-none select-none rounded-full border border-lime/25 bg-lime/[0.06] px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-lime/80">
      Telas reais do app · dados de demonstração
    </span>
  );
}
