import { Check } from "lucide-react";
import { NfcPlaque } from "@/components/visuals/ProductVisuals";
import { NfcWaves, Phone } from "@/components/visuals/primitives";
import { ScaleBox } from "@/components/visuals/ScaleBox";

const STAR = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5z";

/**
 * Animação em loop: o celular se aproxima da placa, a tela de avaliação abre
 * e o cliente dá as estrelas. Feita só com CSS (leve, sem vídeo para baixar).
 */
export function TapDemo() {
  return (
    <figure className="flex w-full flex-col items-center gap-5" aria-label="Animação: o cliente aproxima o celular da placa e a tela de avaliação no Google abre na hora">
      <ScaleBox width={560} height={430} className="scalebox-wide">
        <div className="relative h-[430px] w-[560px]" aria-hidden>
          <div className="absolute left-[60px] top-[60px] size-[300px] rounded-full bg-lime/10 blur-3xl" />

          {/* Placa */}
          <div className="absolute left-[40px] top-[40px] w-[230px]">
            <NfcPlaque />
            <span className="tap-burst absolute left-[30%] top-[60%] size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-lime" />
          </div>

          {/* Celular */}
          <div className="tap-phone absolute right-[36px] top-[16px] w-[176px]">
            <Phone className="aspect-[9/18.5]">
              <div className="relative h-full">
                {/* Tela inicial */}
                <div className="tap-screen-home absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center">
                  <span className="text-[1.6rem] font-semibold tracking-tight text-white">12:30</span>
                  <span className="text-lime"><NfcWaves className="size-9" /></span>
                  <span className="text-[0.62rem] leading-snug text-white/55">Aproxime o celular<br />da placa</span>
                </div>

                {/* Tela de avaliação */}
                <div className="tap-screen-review absolute inset-0 flex flex-col px-3.5 pb-4">
                  <div className="flex items-center gap-1.5 rounded-full bg-white/[0.07] px-2.5 py-1.5 text-[0.55rem] text-white/50">
                    <span className="size-1.5 rounded-full bg-lime" /> g.page/seu-negocio/review
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="grid size-7 place-items-center rounded-full bg-lime/15 text-[0.6rem] font-bold text-lime">SE</span>
                    <div>
                      <p className="text-[0.7rem] font-semibold leading-tight text-white">Seu estabelecimento</p>
                      <p className="text-[0.52rem] text-white/45">Postando publicamente</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[0.72rem] font-semibold text-white">Como foi sua experiência?</p>
                  <div className="mt-2.5 flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <svg key={i} viewBox="0 0 20 20" className="tap-star size-6" fill="currentColor" style={{ animationDelay: `${i * 0.22}s` }}>
                        <path d={STAR} />
                      </svg>
                    ))}
                  </div>
                  <div className="mt-3 h-14 rounded-lg border border-white/10 bg-white/[0.03] p-2 text-[0.55rem] leading-relaxed text-white/60">
                    <span className="tap-text">Atendimento excelente, recomendo!</span>
                  </div>
                  <div className="tap-post mt-auto rounded-full bg-lime py-2 text-center text-[0.68rem] font-semibold text-black">Postar</div>
                </div>
              </div>
            </Phone>
          </div>

          {/* Aviso de sucesso */}
          <div className="tap-toast absolute bottom-[14px] left-[40px] flex items-center gap-2 rounded-2xl border border-lime/30 bg-[#0f0f0f]/95 px-4 py-3 shadow-glow">
            <span className="grid size-6 place-items-center rounded-full bg-lime text-black"><Check className="size-3.5" /></span>
            <span className="text-sm font-semibold text-white">Avaliação publicada</span>
          </div>
        </div>
      </ScaleBox>

      <ol className="grid w-full max-w-[560px] grid-cols-3 gap-2 text-center text-[0.7rem] font-medium text-white sm:text-xs">
        <li className="tap-cap-1 rounded-full border border-lime/40 bg-lime/[0.08] px-2 py-2">1. Aproxima o celular</li>
        <li className="tap-cap-2 rounded-full border border-lime/40 bg-lime/[0.08] px-2 py-2">2. A avaliação abre</li>
        <li className="tap-cap-3 rounded-full border border-lime/40 bg-lime/[0.08] px-2 py-2">3. Avalia e publica</li>
      </ol>
      <figcaption className="text-xs text-dim">Animação ilustrativa. Sem NFC? O QR Code da placa abre a mesma tela.</figcaption>
    </figure>
  );
}
