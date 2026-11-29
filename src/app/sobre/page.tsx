import type { Metadata } from "next";
import Image from "next/image";
import { getPublishedProducts, productPath } from "@/config/products";
import { CtaBand } from "@/components/CtaBand";
import { PageHero, SectionHeader } from "@/components/ui";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre a Innovai | Soluções digitais e automação",
  description: "A Innovai desenvolve e oferece soluções tecnológicas para simplificar processos, melhorar experiências e ajudar pessoas e empresas.",
  alternates: { canonical: "/sobre" },
};

export default function Page() {
  const products = getPublishedProducts();
  return (
    <>
      <PageHero
        eyebrow="Sobre a Innovai"
        title={<>Inovar é <span className="text-lime">facilitar.</span></>}
        text="A Innovai é uma marca focada em desenvolver e oferecer soluções tecnológicas para simplificar processos, melhorar experiências e ajudar pessoas e empresas."
      />

      <section className="container-x grid grid-cols-1 items-center gap-14 py-20 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeader eyebrow="Nossa visão" title="Acreditamos que a tecnologia precisa ser útil, simples e acessível." />
          <div className="mt-6 space-y-5 text-pretty leading-relaxed text-mute sm:text-lg">
            <p>Por isso, desenvolvemos soluções que transformam problemas do dia a dia em experiências mais inteligentes.</p>
            <p>
              Em vez de produtos isolados, a Innovai está construindo um <strong className="font-semibold text-white">ecossistema de ferramentas</strong>:
              produtos físicos que conectam o mundo real ao digital, aplicativos para organizar finanças e atendimento, e projetos sob medida
              para quem precisa de algo específico.
            </p>
            <p>Cada solução começa pelo problema. Mostramos o que o produto faz hoje — e evoluímos a partir do uso real.</p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-6 rounded-full bg-lime/15 blur-3xl" aria-hidden />
          <Image src="/brand/innovai-logo-circular.webp" alt="Logo oficial da Innovai — Soluções digitais e automação" width={640} height={640} className="relative h-auto w-full" />
        </div>
      </section>

      <section className="border-y border-line bg-ink-2" aria-labelledby="ecossistema">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader id="ecossistema" eyebrow="O ecossistema hoje" title="Um ecossistema. Várias soluções. Uma única marca." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p, i) => (
              <li key={p.slug}>
                <Link href={productPath(p)} className="block h-full rounded-2xl border border-line bg-ink p-6 transition-colors hover:border-lime/40">
                  <span className="text-sm font-semibold text-lime">0{i + 1}</span>
                  <p className="mt-3 font-semibold text-white">{p.name}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute">{p.tagline}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-20 sm:py-24" aria-labelledby="valores">
        <SectionHeader id="valores" eyebrow="O que guia a Innovai" title="Compromissos" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ["Honestidade", "Sem números inflados, depoimentos inventados ou promessas que o produto não cumpre."],
            ["Simplicidade", "A melhor tecnologia é a que a pessoa usa sem precisar de manual."],
            ["Proximidade", "Atendimento direto, entendendo o contexto de cada negócio."],
          ].map(([t, d]) => (
            <li key={t} className="card p-6">
              <p className="text-lg font-semibold text-white">{t}</p>
              <p className="mt-2 text-sm leading-relaxed text-mute">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand origin="sobre" />
    </>
  );
}
