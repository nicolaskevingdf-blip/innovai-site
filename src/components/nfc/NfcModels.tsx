"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { NfcModel } from "@/config/products";
import { ContactButton } from "@/components/ContactButton";
import { Tilt } from "@/components/visuals/Tilt";
import { DE_PE, designs, type Design } from "./designs";
import { FitBox } from "./FitBox";
import { ratioOf } from "./size";
import { Viewer3D } from "./Viewer3D";

const short = (size: string) => size.split(" ·")[0];

function faceFor(d: Design, size: string) {
  const props = { stand: size === DE_PE, ratio: d.sizes.length > 1 ? ratioOf(size) : undefined };
  return { front: <d.Front {...props} />, back: <d.Back {...props} /> };
}

export function NfcModelCard({ m, origin }: { m: NfcModel; origin: string }) {
  const d = designs.find((x) => x.id === m.design);
  const [size, setSize] = useState(d?.sizes[0] ?? "");
  if (!d) return null;
  const faces = Object.fromEntries(d.sizes.map((sz) => [sz, faceFor(d, sz)]));
  const cur = faces[size] ?? faces[d.sizes[0]];
  const multi = d.sizes.length > 1;

  return (
    <li className="group flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-white/[0.02] transition-colors hover:border-lime/40">
      <Viewer3D
        front={cur.front}
        back={cur.back}
        faces={faces}
        standSize={d.sizes.includes(DE_PE) ? DE_PE : undefined}
        title={m.name}
        sizes={d.sizes}
        size={size}
        onSizeChange={setSize}
      >
        <Tilt className="relative bg-[radial-gradient(circle_at_50%_40%,rgb(166_255_0/0.10),transparent_65%)]" max={12}>
          <FitBox className="h-[270px] w-full" pad={0.84}>{cur.front}</FitBox>
        </Tilt>
      </Viewer3D>
      <div className="flex flex-1 flex-col gap-3 border-t border-line p-5">
        <div className="flex flex-wrap items-center gap-2">
          {m.tech && <span className="rounded-full border border-lime/30 bg-lime/[0.07] px-2.5 py-0.5 text-[0.65rem] font-semibold text-lime">{m.tech}</span>}
          {m.custom && <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 text-[0.65rem] font-semibold text-white/70"><Sparkles className="size-3" aria-hidden /> Com a sua logo</span>}
        </div>
        <h3 className="text-base font-semibold text-white">{m.name}</h3>
        <p className="text-sm leading-relaxed text-mute">{m.text}</p>
        <div className="mt-auto">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-white/45">{multi ? "Escolha o tamanho" : "Tamanho"}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {d.sizes.map((sz) => (
              <button key={sz} type="button" onClick={() => setSize(sz)} disabled={!multi} aria-pressed={sz === size}
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${sz === size ? "border-lime bg-lime/15 text-lime" : "border-white/15 text-white/70 hover:border-white/40"} disabled:cursor-default`}>
                {multi ? short(sz) : sz}
              </button>
            ))}
          </div>
          {multi && <p className="mt-1.5 text-xs text-mute">{size === DE_PE ? "De pé, com base de acrílico." : size.includes("consulta") ? "Medida sob consulta." : "Para colar."}</p>}
        </div>
        <ContactButton
          label="Quero este modelo"
          message={`Olá, Innovai! Vim pelo site e quero a ${m.name}, tamanho ${short(size)}.`}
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
