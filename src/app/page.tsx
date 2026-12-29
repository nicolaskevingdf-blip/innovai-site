import Link from "next/link";
import { ArrowRight, Boxes, Cpu, Smartphone, Wrench } from "lucide-react";
import { getPublishedProducts, productPath, type Product } from "@/config/products";
import { Button } from "@/components/Button";
import { ContactButton } from "@/components/ContactButton";
import { CtaBand } from "@/components/CtaBand";
import { IconTile } from "@/components/Icon";
import { CategoryTag, SectionHeader, StatusBadge } from "@/components/ui";
import { HeroVisual, ProductVisual } from "@/components/visuals/ProductVisuals";

export default function Home() {
  const products = getPublishedProducts();

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative overflow-hidden">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="streak absolute -right-48 -top-10 h-[520px] w-[900px] opacity-60" aria-hidden />
        <div className="container-x relative grid grid-cols-1 items-center gap-12 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-24 lg:pt-20">
          <div>
            <Link
              href="/solucoes/innovai-finance"
              data-track="cta_click"
              data-track-label="hero_aviso_finance"
              data-track-product="innovai-finance"
              className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-lime/40 bg-lime/[0.08] py-1.5 pl-1.5 pr-4 text-xs font-medium text-white transition-colors hover:border-lime"
            >
              <span className="shrink-0 rounded-full bg-lime px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-black">Novo</span>
              <span className="truncate">Innovai Finance já disponível · 7 dias grátis</span>
              <ArrowRight className="size-3.5 shrink-0 text-lime" aria-hidden />
            </Link>
            <p className="eyebrow">Innovai Soluções · Tecnologia para pessoas e empresas</p>
            <h1 className="mt-5 text-balance text-[2.35rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-[3.4rem] lg:text-[3.85rem]">
              Inteligência e tecnologia para <span className="text-lime">simplificar</span> o seu dia a dia.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-mute sm:text-lg">
              Criamos soluções digitais, produtos inteligentes e automações que ajudam pessoas e empresas a trabalhar melhor, organizar processos e crescer.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="#solucoes" size="lg" trackLabel="hero_solucoes">Conheça nossas soluções</Button>
              <ContactButton label="Fale com a Innovai" message="Olá, Innovai! Vim pelo site e gostaria de conversar." origin="home_hero" className="h-13! px-7!" />
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
              {["Produtos físicos inteligentes", "Aplicativos próprios", "Projetos sob medida"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-lime" aria-hidden />{t}</li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* ───────────── ECOSSISTEMA ───────────── */}
      <section className="border-y border-line bg-ink-2" aria-labelledby="eco">
        <div className="container-x grid grid-cols-1 gap-10 py-14 lg:grid-cols-[1fr_2fr] lg:items-center lg:py-16">
          <div>
            <p className="eyebrow">O ecossistema Innovai</p>
            <h2 id="eco" className="mt-3 text-balance text-2xl font-semibold leading-snug text-white sm:text-3xl">
              Um ecossistema. Várias soluções. <span className="text-lime">Uma única marca.</span>
            </h2>
          </div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {[
              { icon: Boxes, t: "Produtos físicos", d: "Placas NFC e QR Code" },
              { icon: Smartphone, t: "Aplicativos", d: process.env.NEXT_PUBLIC_SHOW_AGENDA === "1" ? "Finance, Fila e Agenda" : "Finance e Fila Virtual" },
              { icon: Cpu, t: "Automação e IA", d: "Processos mais inteligentes" },
              { icon: Wrench, t: "Sob medida", d: "Sistemas e dashboards" },
            ].map(({ icon: I, t, d }) => (
              <li key={t} className="bg-ink-2 p-5">
                <I className="size-5 text-lime" aria-hidden strokeWidth={1.75} />
                <p className="mt-4 text-sm font-semibold text-white">{t}</p>
                <p className="mt-1 text-xs leading-relaxed text-mute">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── NOSSAS SOLUÇÕES ───────────── */}
      <section id="solucoes" className="container-x py-20 sm:py-28" aria-labelledby="solucoes-titulo">
        <SectionHeader
          id="solucoes-titulo"
          eyebrow="Nossas soluções"
          title="Produtos reais para problemas do dia a dia."
          text="Cada solução nasce de um problema concreto. Veja o que cada uma resolve e escolha por onde começar."
        />
        <div className="mt-14 space-y-6 sm:mt-16 sm:space-y-8">
          {products.map((p, i) => <Showcase key={p.slug} p={p} flip={i % 2 === 1} />)}
        </div>
      </section>

      {/* ───────────── ENCONTRE A SOLUÇÃO ───────────── */}
      <section className="border-t border-line bg-ink-2" aria-labelledby="encontre">
        <div className="container-x py-20 sm:py-24">
          <SectionHeader id="encontre" eyebrow="Encontre a solução ideal" title="O que você quer resolver agora?" />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {[
              { q: "Quero mais avaliações no Google", slug: "innovai-nfc" },
              { q: "Quero organizar minhas finanças ou as da empresa", slug: "innovai-finance" },
              { q: "Quero acabar com a confusão da fila", slug: "fila-virtual" },
              { q: "Quero automatizar um processo ou criar um sistema", slug: "automacao-e-projetos" },
            ].map(({ q, slug }) => {
              const p = products.find((x) => x.slug === slug);
              if (!p) return null;
              return (
                <Link
                  key={slug}
                  href={productPath(p)}
                  data-track="finder_click"
                  data-track-product={slug}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-ink p-5 transition-colors hover:border-lime/50 sm:p-6"
                >
                  <span>
                    <span className="block text-base font-semibold text-white sm:text-lg">{q}</span>
                    <span className="mt-1 block text-sm text-lime">{p.name}</span>
                  </span>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-black">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── PRINCÍPIOS ───────────── */}
      <section className="container-x py-20 sm:py-28" aria-labelledby="principios">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeader
            id="principios"
            eyebrow="Como a Innovai trabalha"
            title="Tecnologia precisa ser útil, simples e acessível."
            text="Acreditamos que a tecnologia transforma problemas do dia a dia em experiências mais inteligentes, quando é feita com clareza e honestidade."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "Útil antes de tudo", d: "Começamos pelo problema, não pela ferramenta." },
              { t: "Simples de usar", d: "Interfaces claras, sem instalar nada quando possível." },
              { t: "Transparente", d: "Mostramos o que o produto faz hoje, sem promessas vazias." },
              { t: "Em evolução", d: "Um ecossistema que cresce com novas soluções." },
            ].map((x, i) => (
              <li key={x.t} className="card p-6">
                <span className="text-sm font-semibold text-lime">0{i + 1}</span>
                <p className="mt-3 text-lg font-semibold text-white">{x.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-mute">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand origin="home_final" />
    </>
  );
}

function Showcase({ p, flip }: { p: Product; flip: boolean }) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-b from-white/[0.03] to-transparent">
      <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">
        <div className={flip ? "lg:order-2" : ""}>
          <div className="flex flex-wrap items-center gap-3">
            <CategoryTag product={p} />
            <StatusBadge status={p.status} />
          </div>
          <h3 className="mt-5 text-[1.7rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl">{p.name}</h3>
          <p className="mt-3 text-lg font-medium text-lime">{p.tagline}</p>
          <p className="mt-4 text-pretty leading-relaxed text-mute">{p.summary}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {p.benefits.slice(0, 4).map((b) => (
              <li key={b.title} className="flex items-start gap-3">
                <IconTile name={b.icon} />
                <span>
                  <span className="block text-sm font-semibold text-white">{b.title}</span>
                  <span className="block text-xs leading-relaxed text-mute">{b.text}</span>
                </span>
              </li>
            ))}
          </ul>
          {p.price && <p className="mt-6 text-sm font-semibold text-white">{p.price.label}{p.price.note && <span className="ml-2 text-xs font-normal text-mute">{p.price.note}</span>}</p>}
          <p className="mt-6 text-xs text-dim">
            <span className="font-semibold text-white/70">Para:</span> {p.audience.slice(0, 6).join(" · ")}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={productPath(p)} product={p.slug} trackLabel={`home_conhecer_${p.slug}`}>Conhecer {p.shortName}</Button>
            {p.externalUrl ? (
              p.ctas.primary.external
                ? <Button href={p.ctas.primary.href} variant="secondary" track="external_app_click" product={p.slug} trackLabel={`home_${p.ctas.primary.id}`}>{p.ctas.primary.label}</Button>
                : <Button href={p.externalUrl} variant="secondary" track="external_app_click" product={p.slug}>Acessar o aplicativo</Button>
            ) : (
              <ContactButton label={p.whatsapp.label} message={p.whatsapp.message} origin={p.slug} assunto={p.shortName} />
            )}
          </div>
        </div>
        <div className={flip ? "lg:order-1" : ""}>
          <ProductVisual visual={p.visual} image={p.image} alt={p.name} />
        </div>
      </div>
    </article>
  );
}
