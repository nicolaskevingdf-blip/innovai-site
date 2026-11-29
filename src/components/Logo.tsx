import Image from "next/image";
import Link from "next/link";

/**
 * Símbolo oficial da Innovai (arquivo original, apenas com fundo removido)
 * acompanhado do nome em texto. Quando houver a versão horizontal oficial da
 * logo em PNG/SVG transparente, substitua este bloco por ela.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Innovai Soluções — página inicial">
      <Image src="/brand/innovai-simbolo-transparente.png" alt="" width={34} height={32} priority className="h-8 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-[0.14em] text-white">INNOVAI</span>
        <span className="mt-1 text-[0.58rem] font-medium tracking-[0.3em] text-mute">SOLUÇÕES</span>
      </span>
    </Link>
  );
}
