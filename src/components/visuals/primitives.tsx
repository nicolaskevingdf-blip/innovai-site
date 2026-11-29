import type { ReactNode } from "react";

/** Moldura de smartphone em CSS (sem imagens externas). */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[2.2rem] border border-white/15 bg-[#050505] p-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.04)] ${className}`}
    >
      <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-ink-2">
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-black" aria-hidden />
        <div className="h-full pt-8">{children}</div>
      </div>
    </div>
  );
}

/** QR Code meramente decorativo (padrão determinístico, não aponta para lugar nenhum). */
export function FakeQr({ className = "" }: { className?: string }) {
  const n = 21;
  const cells: ReactNode[] = [];
  const finder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (finder(x, y)) continue;
      const v = (x * 31 + y * 17 + ((x * y) % 7)) % 5;
      if (v < 2) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }
  }
  const Finder = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x} y={y} width="7" height="7" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className={className} aria-hidden shapeRendering="crispEdges">
      <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" rx="1" />
      <g fill="#0b0b0b">
        {cells}
        <Finder x={0} y={0} />
        <Finder x={n - 7} y={0} />
        <Finder x={0} y={n - 7} />
      </g>
    </svg>
  );
}

export function Stars({ className = "size-3.5" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-lime" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} fill="currentColor">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function NfcWaves({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <path d="M8 22a9 9 0 0 0 0-12" opacity=".55" />
      <path d="M13 26a15 15 0 0 0 0-20" opacity=".8" />
      <path d="M18 29a20 20 0 0 0 0-26" />
      <circle cx="4.5" cy="16" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IllustrativeTag({ className = "" }: { className?: string }) {
  return (
    <span className={`pointer-events-none select-none rounded-full border border-white/10 bg-black/60 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-white/50 backdrop-blur ${className}`}>
      Imagem ilustrativa
    </span>
  );
}
