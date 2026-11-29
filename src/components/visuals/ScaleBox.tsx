"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Desenha a demonstração numa "prancheta" de tamanho fixo e reduz tudo
 * proporcionalmente no celular — textos e proporções nunca se deformam.
 * Antes da hidratação, a escala aproximada vem do CSS (classe .scalebox).
 */
export function ScaleBox({ width, height, children, className = "" }: { width: number; height: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={ref}
      className={`scalebox relative mx-auto w-full ${className}`}
      style={{ maxWidth: width, height: scale === null ? undefined : height * scale, aspectRatio: scale === null ? `${width} / ${height}` : undefined }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width, height, transform: scale === null ? "scale(var(--s, 1))" : `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
