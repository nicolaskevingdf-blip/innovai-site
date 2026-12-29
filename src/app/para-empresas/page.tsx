import type { Metadata } from "next";
import Link from "next/link";
import { Coffee, HeartPulse, Hotel, PartyPopper, Scissors, ShoppingBag, Truck, UtensilsCrossed } from "lucide-react";
import { getPublishedProducts, productPath } from "@/config/products";
import { CtaBand } from "@/components/CtaBand";
import { PageHero, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Para empresas | Soluções de tecnologia por segmento | Innovai",
  description: "Veja quais soluções da Innovai fazem sentido para restaurantes, barbearias, clínicas, lojas, hotéis, eventos e operações: NFC, fila virtual, gestão financeira e automação.",
  alternates: { canonical: "/para-empresas" },
};

/** Innovai Agenda: escondido até NEXT_PUBLIC_SHOW_AGENDA=1 (ver docs/agenda-no-site.md). */
const AGENDA_ON = process.env.NEXT_PUBLIC_SHOW_AGENDA === "1";
const segments = [
  { icon: UtensilsCrossed, name: "Restaurantes e pizzarias", slugs: ["innovai-nfc", "fila-virtual", "innovai-finance"], why: "Mais avaliações, fila organizada na porta e controle do caixa." },
  { icon: Coffee, name: "Cafeterias e bares", slugs: ["innovai-nfc", "innovai-finance", "fila-virtual"], why: "Reputação no Google e organização financeira do dia a dia." },
  AGENDA_ON
    ? { icon: Scissors, name: "Barbearias e salões", slugs: ["innovai-agenda", "innovai-nfc", "innovai-finance"], why: "Cliente marcando sozinho pelo link, avaliações no balcão e controle do caixa." }
    : { icon: Scissors, name: "Barbearias e salões", slugs: ["innovai-nfc", "fila-virtual", "innovai-finance"], why: "Avaliações no balcão e clientes esperando sem aglomerar." },
  { icon: HeartPulse, name: "Clínicas e consultórios", slugs: ["fila-virtual", "innovai-nfc", "automacao-e-projetos"], why: "Recepção organizada, reputação e processos digitalizados." },
  { icon: ShoppingBag, name: "Lojas e comércio", slugs: ["innovai-nfc", "innovai-finance", "automacao-e-projetos"], why: "Presença digital, controle financeiro e automação." },
  { icon: Hotel, name: "Hotéis e pousadas", slugs: ["innovai-nfc", "automacao-e-projetos"], why: "Avaliações durante a estadia e processos internos." },
  { icon: PartyPopper, name: "Eventos", slugs: ["fila-virtual", "automacao-e-projetos"], why: "Filas de atendimento e credenciamento sem confusão." },
  { icon: Truck, name: "Operações e logística", slugs: ["automacao-e-projetos", "innovai-finance"], why: "Dashboards, controle de entregas e integrações." },
];

export default function Page() {
  const products = getPublishedProducts();
  const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));

  return (
    <>
      <PageHero
        eyebrow="Para empresas"
        title={<>Tecnologia que encaixa <span className="text-lime">na rotina do seu negócio.</span></>}
        text="Escolha o seu segmento e veja por onde começar. As soluções se combinam: você pode adotar uma de cada vez."
      />

      <section className="container-x py-16 sm:py-20" aria-labelledby="segmentos">
        <h2 id="segmentos" className="sr-only">Soluções por segmento</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {segments.map(({ icon: I, name, slugs, why }) => (
            <li key={name} className="card p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl border border-lime/25 bg-lime/[0.07] text-lime"><I className="size-5" aria-hidden strokeWidth={1.75} /></span>
                <h3 className="text-lg font-semibold text-white">{name}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-mute">{why}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {slugs.filter((s) => bySlug[s]).map((s, i) => (
                  <li key={s}>
                    <Link
                      href={productPath(bySlug[s])}
                      data-track="segment_product_click"
                      data-track-product={s}
                      className={`inline-flex rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${i === 0 ? "border-lime/50 bg-lime/10 text-lime hover:bg-lime hover:text-black" : "border-line-strong text-white/80 hover:border-lime/50 hover:text-white"}`}
                    >
                      {bySlug[s].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line bg-ink-2" aria-labelledby="comparativo">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader id="comparativo" eyebrow="Comparativo" title="Qual solução resolve o quê" />
          <ul className="mt-10 space-y-3 md:hidden">
            {products.map((p) => (
              <li key={p.slug} className="rounded-2xl border border-line bg-ink p-5">
                <Link href={productPath(p)} className="font-semibold text-white hover:text-lime">{p.name}</Link>
                <p className="mt-2 text-sm leading-relaxed text-mute">{p.problem}</p>
                <Link href={productPath(p)} className="mt-3 inline-block text-sm font-semibold text-lime">{p.ctas.primary.label} →</Link>
              </li>
            ))}
          </ul>
          <div className="relative mt-10 hidden overflow-x-auto rounded-2xl border border-line md:block">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Comparativo das soluções Innovai</caption>
              <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.12em] text-dim">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Solução</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Resolve</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Formato</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Como começar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((p) => (
                  <tr key={p.slug} className="align-top">
                    <th scope="row" className="px-5 py-5 font-semibold text-white">
                      <Link href={productPath(p)} className="hover:text-lime">{p.name}</Link>
                    </th>
                    <td className="px-5 py-5 text-mute">{p.problem}</td>
                    <td className="px-5 py-5 text-mute">
                      {p.category === "produto-fisico" ? "Produto físico personalizado" : p.category === "aplicativo" ? "Aplicativo web, sem instalação" : "Projeto sob medida"}
                    </td>
                    <td className="px-5 py-5">
                      <Link href={productPath(p)} className="font-semibold text-lime hover:underline">{p.ctas.primary.label} →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand
        title="Não encontrou o seu segmento?"
        text="Conte como funciona o seu negócio. A Innovai indica a solução certa ou avalia um projeto sob medida."
        origin="para_empresas"
      />
    </>
  );
}
