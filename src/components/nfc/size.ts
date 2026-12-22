/** Lê "10 × 15 cm" / "Ø 5 cm" → [largura, altura] em cm. Retorna null se não houver medida. */
export function parseSize(s: string): [number, number] | null {
  const n = (x: string) => parseFloat(x.replace(",", "."));
  const r = s.match(/Ø\s*([\d,]+)/);
  if (r) return [n(r[1]), n(r[1])];
  const m = s.match(/([\d,]+)\s*×\s*([\d,]+)/);
  return m ? [n(m[1]), n(m[2])] : null;
}

/** Proporção altura/largura da medida (padrão 1,5 = 10 × 15). */
export function ratioOf(size?: string): number {
  const d = size ? parseSize(size) : null;
  return d ? d[1] / d[0] : 1.5;
}
