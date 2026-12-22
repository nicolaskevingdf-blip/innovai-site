import Image from "next/image";

/** Print real de um app dentro de uma moldura de celular. */
export function PhoneShot({ src, alt, className = "", priority = false, sizes = "(max-width: 640px) 60vw, 260px", w = 780, h = 1688 }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string; w?: number; h?: number }) {
  return (
    <div className={`relative rounded-[2.2rem] border border-white/15 bg-[#050505] p-[7px] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.04)] ${className}`}>
      <div className="relative overflow-hidden rounded-[1.8rem] bg-ink-2" style={{ aspectRatio: `${w}/${h}` }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Print real dentro de uma janela de navegador (telas de computador). */
export function BrowserShot({ src, alt, w, h, className = "", priority = false, sizes = "(max-width: 640px) 90vw, 600px" }: { src: string; alt: string; w: number; h: number; className?: string; priority?: boolean; sizes?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/15 bg-[#050505] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
        <span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" />
      </div>
      <div className="relative" style={{ aspectRatio: `${w}/${h}` }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Print real dentro de uma moldura de tablet. */
export function TabletShot({ src, alt, w, h, className = "", priority = false, sizes = "(max-width: 640px) 80vw, 360px" }: { src: string; alt: string; w: number; h: number; className?: string; priority?: boolean; sizes?: string }) {
  return (
    <div className={`rounded-[1.6rem] border border-white/15 bg-[#050505] p-[9px] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="relative overflow-hidden rounded-[1.1rem] bg-ink-2" style={{ aspectRatio: `${w}/${h}` }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
