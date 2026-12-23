"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Encaixa o conteúdo (tamanho fixo) dentro da caixa, reduzindo proporcionalmente. */
export function FitBox({ children, className = "", pad = 0.88, max = 1 }: { children: ReactNode; className?: string; pad?: number; max?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.5);
  useEffect(() => {
    const fit = () => {
      const b = box.current, i = inner.current;
      if (!b || !i || !i.offsetWidth) return;
      setS(Math.min((b.clientWidth * pad) / i.offsetWidth, (b.clientHeight * pad) / i.offsetHeight, max));
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, [pad, max]);
  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      {/* Centraliza por posição absoluta: o Safari não centraliza filho maior que a grade. */}
      <div ref={inner} className="absolute left-1/2 top-1/2 w-max" style={{ transform: `translate(-50%, -50%) scale(${s})` }}>{children}</div>
    </div>
  );
}
