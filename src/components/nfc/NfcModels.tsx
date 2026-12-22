import { Contact, Sparkles, UtensilsCrossed } from "lucide-react";
import type { NfcModel, NfcModelVariant } from "@/config/products";
import { ContactButton } from "@/components/ContactButton";
import { Instagram } from "@/components/BrandIcons";
import { FakeQr, NfcWaves, Stars } from "@/components/visuals/primitives";
import { Tilt } from "@/components/visuals/Tilt";

/* Desenhos das placas em CSS: leves, nítidos em qualquer tela e fáceis de ajustar. */

const plaque = "relative flex w-[150px] flex-col items-center rounded-[1.1rem] px-4 pb-4 pt-5 text-center shadow-[0_30px_60px_-25px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.15)]";

function Qr({ size = "w-16" }: { size?: string }) {
  return <div className={`${size} rounded-md bg-white p-1`}><FakeQr className="w-full" /></div>;
}

function GoogleDots() {
  return (
    <span className="flex gap-1" aria-hidden>
      {["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c) => <span key={c} className="size-1.5 rounded-full" style={{ background: c }} />)}
    </span>
  );
}

function Art({ variant }: { variant: NfcModelVariant }) {
  switch (variant) {
    case "google":
      return (
        <div className={`${plaque} border border-white/15 bg-gradient-to-b from-[#1d1d1d] to-[#0a0a0a]`}>
          <span className="text-lime"><NfcWaves className="size-7" /></span>
          <GoogleDots />
          <p className="mt-2 text-[0.8rem] font-semibold leading-tight text-white">Avalie-nos<br />no Google</p>
          <div className="mt-1.5"><Stars className="size-3" /></div>
          <div className="mt-3"><Qr /></div>
        </div>
      );
    case "instagram":
      return (
        <div className={`${plaque} bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#515bd4]`}>
          <Instagram className="size-7 text-white" />
          <p className="mt-2 text-[0.8rem] font-semibold leading-tight text-white">Siga a gente<br />no Instagram</p>
          <p className="mt-1 text-[0.6rem] text-white/80">@seunegocio</p>
          <div className="mt-3"><Qr /></div>
        </div>
      );
    case "whatsapp":
      return (
        <div className={`${plaque} bg-gradient-to-b from-[#2be070] to-[#128c4a]`}>
          <svg viewBox="0 0 24 24" className="size-7 text-white" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>
          <p className="mt-2 text-[0.8rem] font-semibold leading-tight text-white">Fale com a gente<br />no WhatsApp</p>
          <div className="mt-3"><Qr /></div>
        </div>
      );
    case "hibrida":
      return (
        <div className={`${plaque} w-[176px] border border-white/15 bg-gradient-to-b from-[#1d1d1d] to-[#0a0a0a]`}>
          <span className="text-lime"><NfcWaves className="size-6" /></span>
          <p className="mt-1.5 text-[0.75rem] font-semibold leading-tight text-white">Avalie e siga<br />o seu negócio</p>
          <div className="mt-3 flex gap-2.5">
            <div className="flex flex-col items-center gap-1"><Qr size="w-[60px]" /><span className="flex items-center gap-1 text-[0.55rem] text-white/70"><GoogleDots /></span><span className="text-[0.55rem] text-white/70">Google</span></div>
            <div className="flex flex-col items-center gap-1"><Qr size="w-[60px]" /><Instagram className="size-2.5 text-[#e1306c]" /><span className="text-[0.55rem] text-white/70">Instagram</span></div>
          </div>
        </div>
      );
    case "tripadvisor":
      return (
        <div className={`${plaque} bg-gradient-to-b from-[#34e0a1] to-[#1aa874]`}>
          <span className="flex gap-1.5" aria-hidden><span className="size-5 rounded-full border-[3px] border-black" /><span className="size-5 rounded-full border-[3px] border-black" /></span>
          <p className="mt-2 text-[0.8rem] font-semibold leading-tight text-black">Avalie-nos no<br />TripAdvisor</p>
          <span className="mt-1.5 flex gap-0.5" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="size-2.5 rounded-full bg-black" />)}</span>
          <div className="mt-3"><Qr /></div>
        </div>
      );
    case "personalizada":
      return (
        <div className={`${plaque} bg-lime`}>
          <span className="grid size-9 place-items-center rounded-full border-2 border-dashed border-black/50 text-[0.5rem] font-bold uppercase text-black/70">logo</span>
          <p className="mt-2 text-[0.8rem] font-bold leading-tight text-black">Sua marca,<br />suas cores</p>
          <p className="mt-1 text-[0.6rem] text-black/65">Seu link, sua mensagem</p>
          <div className="mt-3"><Qr /></div>
        </div>
      );
    case "cardapio":
      return (
        <div className={`${plaque} border border-white/15 bg-gradient-to-b from-[#2a2118] to-[#0f0c09]`}>
          <UtensilsCrossed className="size-6 text-[#f5c26b]" aria-hidden />
          <p className="mt-2 text-[0.8rem] font-semibold leading-tight text-white">Cardápio<br />digital</p>
          <p className="mt-1 rounded-full border border-[#f5c26b]/50 px-2 text-[0.55rem] font-semibold text-[#f5c26b]">MESA 12</p>
          <div className="mt-3"><Qr /></div>
        </div>
      );
    case "cartao":
      return (
        <div className="relative flex h-[118px] w-[188px] flex-col justify-between rounded-xl border border-white/15 bg-gradient-to-br from-[#202020] to-[#050505] p-4 text-left shadow-[0_30px_60px_-25px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.12)]">
          <div className="flex items-start justify-between">
            <Contact className="size-5 text-lime" aria-hidden />
            <span className="text-lime"><NfcWaves className="size-6" /></span>
          </div>
          <div>
            <p className="text-[0.8rem] font-semibold text-white">Seu nome</p>
            <p className="text-[0.55rem] text-white/55">Cargo · Empresa</p>
          </div>
        </div>
      );
    case "adesivo":
      return (
        <div className="relative grid size-[138px] place-items-center rounded-full border-[6px] border-white bg-gradient-to-b from-[#1d1d1d] to-[#0a0a0a] text-center shadow-[0_30px_60px_-25px_rgb(0_0_0/0.9)]">
          <div className="flex flex-col items-center">
            <span className="text-lime"><NfcWaves className="size-6" /></span>
            <p className="mt-1 text-[0.6rem] font-semibold leading-tight text-white">Avalie no<br />Google</p>
            <div className="mt-1"><Stars className="size-2" /></div>
            <p className="mt-1 text-[0.45rem] uppercase tracking-widest text-white/50">aproxime</p>
          </div>
        </div>
      );
  }
}

export function NfcModelCard({ m, origin }: { m: NfcModel; origin: string }) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white/[0.02] transition-colors hover:border-lime/40">
      <Tilt className="relative grid h-[230px] place-items-center bg-[radial-gradient(circle_at_50%_40%,rgb(166_255_0/0.10),transparent_65%)]" max={14}>
        <Art variant={m.variant} />
      </Tilt>
      <div className="flex flex-1 flex-col gap-3 border-t border-line p-5">
        <div className="flex flex-wrap items-center gap-2">
          {m.tech && <span className="rounded-full border border-lime/30 bg-lime/[0.07] px-2.5 py-0.5 text-[0.65rem] font-semibold text-lime">{m.tech}</span>}
          {m.custom && <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-[0.65rem] font-semibold text-white/70"><Sparkles className="size-3" aria-hidden /> Com a sua marca</span>}
        </div>
        <h3 className="text-base font-semibold text-white">{m.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-mute">{m.text}</p>
        <ContactButton
          label="Quero este modelo"
          message={`Olá, Innovai! Vim pelo site e quero a ${m.name}.`}
          origin={`${origin}_modelo_${m.id}`}
          assunto="Placa NFC"
          className="mt-1 w-full"
        />
      </div>
    </li>
  );
}

export function NfcModels({ models, origin }: { models: NfcModel[]; origin: string }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {models.map((m) => <NfcModelCard key={m.id} m={m} origin={origin} />)}
    </ul>
  );
}
