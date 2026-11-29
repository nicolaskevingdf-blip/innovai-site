import Link from "next/link";
import { getPublishedProducts, productPath } from "@/config/products";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="container-x relative flex min-h-[70vh] flex-col items-start justify-center py-20">
        <p className="eyebrow">Erro 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">Esta página não existe.</h1>
        <p className="mt-4 max-w-lg text-mute">O link pode ter mudado. Que tal começar por uma das soluções da Innovai?</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Voltar ao início</Button>
          <Button href="/solucoes" variant="secondary">Ver soluções</Button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {getPublishedProducts().map((p) => <li key={p.slug}><Link href={productPath(p)} className="text-mute hover:text-lime">{p.name}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
