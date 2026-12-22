import type { Metadata } from "next";
import { DE_PE, designs } from "@/components/nfc/designs";
import { Viewer3D } from "@/components/nfc/Viewer3D";
import { ratioOf } from "@/components/nfc/size";

export const metadata: Metadata = { title: "Prévia das placas", robots: { index: false, follow: false } };

/** Página interna de aprovação das artes (não aparece no menu nem no sitemap). */
export default function Page() {
  return (
    <main className="container-x py-16">
      <h1 className="text-2xl font-semibold text-white">Prévia das artes</h1>
      <p className="mt-2 text-sm text-mute">Clique em qualquer peça para abrir em tela cheia, escolher o tamanho e girar em 360°. A impressão é só na frente; o verso fica da cor do material.</p>
      <div className="mt-10 grid gap-10">
        {designs.map(({ id, name, sizes, Front, Back }) => {
          const standing = sizes.includes(DE_PE);
          return (
            <section key={id} data-design={id} className="flex flex-col items-center gap-5 overflow-hidden rounded-3xl px-2 py-8 sm:p-14" style={{ background: "radial-gradient(80% 70% at 50% 35%, #26301a 0%, #0d0d0d 70%)" }}>
              <Viewer3D
                front={<Front stand={sizes[0] === DE_PE} ratio={ratioOf(sizes[0])} />}
                back={<Back stand={sizes[0] === DE_PE} ratio={ratioOf(sizes[0])} />}
                faces={standing ? Object.fromEntries(sizes.map((sz) => [sz, {
                  front: <Front stand={sz === DE_PE} ratio={ratioOf(sz)} />,
                  back: <Back stand={sz === DE_PE} ratio={ratioOf(sz)} />,
                }])) : undefined}
                standSize={standing ? DE_PE : undefined}
                title={name}
                sizes={sizes}
                className="flex justify-center max-sm:[zoom:0.72]"
              >
                <div className="pb-8"><Front stand={sizes[0] === DE_PE} ratio={ratioOf(sizes[0])} /></div>
              </Viewer3D>
              <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">{name}</p>
                <p className="mt-1 text-xs font-semibold text-lime">{sizes.length > 1 ? `Tamanhos: ${sizes.map((x) => x.split(" ·")[0]).join(" · ")}` : sizes[0]}</p>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
