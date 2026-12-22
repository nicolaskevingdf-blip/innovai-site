"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Hand, RotateCcw, X } from "lucide-react";
import { parseSize } from "./size";

type Props = {
  /** O que aparece no site (miniatura). Clicar abre o visualizador. */
  children: ReactNode;
  front: ReactNode;
  back: ReactNode;
  /** Arte de frente/verso para cada medida (a peça muda de formato conforme o tamanho). */
  faces?: Record<string, { front: ReactNode; back: ReactNode }>;
  /** Tamanho que fica de pé, com base. */
  standSize?: string;
  title: string;
  /** Medidas disponíveis; com mais de uma, o cliente escolhe. */
  sizes?: string[];
  className?: string;
};

/**
 * Visualizador 3D em tela cheia: arraste com o mouse ou o dedo para girar 360°.
 * Solte com força e a peça continua girando (inércia). Duplo clique volta à frente.
 */
export function Viewer3D({ children, front, back, faces, standSize, title, sizes = [], className = "" }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`group/v relative block w-full cursor-zoom-in ${className}`} aria-label={`Ver ${title} em 3D`}>
        {children}
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[0.65rem] font-semibold text-white/80 backdrop-blur transition-colors group-hover/v:border-lime/50 group-hover/v:text-lime">
          <Hand className="size-3" aria-hidden /> Girar em 3D
        </span>
      </button>
      {open && <Stage front={front} back={back} faces={faces} standSize={standSize} title={title} sizes={sizes} onClose={() => setOpen(false)} />}
    </>
  );
}


/** Desenho em escala: a peça escolhida ao lado de um celular (7 × 15 cm). */
export function SizeCompare({ size }: { size: string }) {
  const d = parseSize(size);
  if (!d) return null;
  const [w, h] = d, k = 4, round = /Ø/.test(size);
  const H = Math.max(15, h) * k + 4;
  return (
    <svg viewBox={`0 0 ${(7 + w) * k + 18} ${H}`} className="h-11 sm:h-16" aria-label={`Comparação: ${size} ao lado de um celular`}>
      <rect x="1" y={H - 15 * k - 1} width={7 * k} height={15 * k} rx="5" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x={3.5 * k + 1} y={H - 7.5 * k} textAnchor="middle" fontSize="6" fill="rgba(255,255,255,.4)">celular</text>
      {round
        ? <circle cx={7 * k + 12 + (w * k) / 2} cy={H - (h * k) / 2 - 1} r={(w * k) / 2} fill="rgba(166,255,0,.15)" stroke="#A6FF00" strokeWidth="1.4" />
        : <rect x={7 * k + 12} y={H - h * k - 1} width={w * k} height={h * k} rx="3" fill="rgba(166,255,0,.15)" stroke="#A6FF00" strokeWidth="1.4" />}
    </svg>
  );
}

function Stage({ front, back, faces, standSize, title, sizes, onClose }: { front: ReactNode; back: ReactNode; faces?: Record<string, { front: ReactNode; back: ReactNode }>; standSize?: string; title: string; sizes: string[]; onClose: () => void }) {
  const [size, setSize] = useState(sizes[0] ?? "");
  const face = faces?.[size] ?? { front, back };
  const glued = !!standSize && size !== standSize;
  const inner = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rot = useRef({ x: -8, y: -24 });
  const vel = useRef({ x: 0, y: 0 });
  const drag = useRef<{ px: number; py: number; t: number } | null>(null);
  const touched = useRef(false);
  const raf = useRef(0);
  const [scale, setScale] = useState(1);
  const [hint, setHint] = useState(true);

  const apply = () => {
    if (inner.current) inner.current.style.transform = `rotateX(${rot.current.x}deg) rotateY(${rot.current.y}deg)`;
  };

  // Ajusta o tamanho da peça à tela.
  useEffect(() => {
    const fit = () => {
      const el = frontRef.current, st = stageRef.current;
      if (!el || !st) return;
      const w = el.offsetWidth, h = el.offsetHeight;
      const dims = sizes.map(parseSize).filter((d): d is [number, number] => !!d);
      const cur = parseSize(size);
      if (cur && dims.length > 1) {
        // px por cm comum a todas as medidas → cada tamanho aparece na proporção real.
        const k = Math.min(...dims.map(([dw, dh]) => Math.min((st.clientWidth * 0.84) / dw, (st.clientHeight * 0.72) / dh)));
        setScale(Math.min((k * cur[0]) / (w - 24), (st.clientWidth * 0.84) / w, (st.clientHeight * 0.85) / h));
      } else {
        setScale(Math.min((st.clientWidth * 0.84) / w, (st.clientHeight * 0.8) / h, 2.4));
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [size, sizes]);

  // Rotação automática lenta até a pessoa tocar + inércia depois de soltar.
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      if (!drag.current) {
        if (!touched.current) {
          if (!reduce) rot.current.y += 0.35;
        } else {
          rot.current.y += vel.current.y;
          rot.current.x = Math.max(-75, Math.min(75, rot.current.x + vel.current.x));
          vel.current.x *= 0.94;
          vel.current.y *= 0.95;
        }
        apply();
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  // Esc fecha; trava a rolagem da página.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") { touched.current = true; vel.current.y = -4; }
      if (e.key === "ArrowRight") { touched.current = true; vel.current.y = 4; }
    };
    addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [onClose]);

  const goTo = useCallback((y: number) => {
    touched.current = true;
    vel.current = { x: 0, y: 0 };
    const target = Math.round((rot.current.y - y) / 360) * 360 + y;
    const from = { ...rot.current };
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - k, 3);
      rot.current.y = from.y + (target - from.y) * e;
      rot.current.x = from.x + (0 - from.x) * e;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  const down = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    touched.current = true;
    setHint(false);
    vel.current = { x: 0, y: 0 };
    drag.current = { px: e.clientX, py: e.clientY, t: performance.now() };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.px, dy = e.clientY - d.py;
    const dt = Math.max(1, performance.now() - d.t);
    rot.current.y += dx * 0.55;
    rot.current.x = Math.max(-75, Math.min(75, rot.current.x - dy * 0.4));
    vel.current = { x: (-dy * 0.4 * 16) / dt, y: (dx * 0.55 * 16) / dt };
    drag.current = { px: e.clientX, py: e.clientY, t: performance.now() };
    apply();
  };
  const up = () => { drag.current = null; };

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${title} em 3D`} className="fixed inset-0 z-[100] flex flex-col bg-[radial-gradient(70%_60%_at_50%_45%,#26301a_0%,#070707_70%)]">
      <div className="flex items-start justify-between gap-4 p-4 sm:p-6">
        <div>
          <p className="text-base font-semibold text-white sm:text-lg">{title}</p>
          {sizes.length > 1 && <p className="mt-2 text-xs font-medium text-white/55">Escolha o tamanho:</p>}
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {sizes.map((s) => (
              <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={s === size} disabled={sizes.length === 1}
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${s === size ? "border-lime bg-lime/15 text-lime" : "border-white/15 text-white/70 hover:border-white/40"}`}>
                {s}
              </button>
            ))}
          </div>
          {size && <div className="mt-2 flex items-end gap-3"><SizeCompare size={size} />{glued && <span className="pb-1 text-[0.7rem] font-medium text-white/55">Vai colada: sem base</span>}</div>}
        </div>
        <button type="button" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-white hover:border-lime/50 hover:text-lime" aria-label="Fechar">
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div
        ref={stageRef}
        className="relative flex min-h-0 flex-1 cursor-grab overflow-hidden touch-none select-none items-center justify-center active:cursor-grabbing"
        style={{ perspective: 1400 }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onDoubleClick={() => goTo(0)}
      >
        <div style={{ transform: `scale(${scale})` }}>
          <div ref={inner} className="relative" style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
            <div ref={frontRef} style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>{face.front}</div>
            <div className="absolute inset-0 flex items-start justify-center" style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>{face.back}</div>
          </div>
        </div>
        {hint && (
          <p className="pointer-events-none absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-black/60 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur">
            <Hand className="size-4 text-lime" aria-hidden /> Arraste para girar em 360°
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 p-4 pb-6">
        <button type="button" onClick={() => goTo(0)} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:border-lime/50 hover:text-lime">Frente</button>
        <button type="button" onClick={() => goTo(180)} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:border-lime/50 hover:text-lime">Verso</button>
        <button type="button" onClick={() => { touched.current = false; }} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:border-lime/50 hover:text-lime"><RotateCcw className="size-4" aria-hidden /> Girar sozinho</button>
      </div>
    </div>,
    document.body,
  );
}
