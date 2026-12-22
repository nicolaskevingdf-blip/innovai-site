import type { Metadata } from "next";
import { getPublishedProducts, productPath } from "@/config/products";
import { Button } from "@/components/Button";
import { ContactButton } from "@/components/ContactButton";
import { LeadForm } from "@/components/LeadForm";
import { CategoryTag, PageHero, SectionHeader, StatusBadge, Steps } from "@/components/ui";
import { ProductVisual } from "@/components/visuals/ProductVisuals";
import { NfcModels } from "@/components/nfc/NfcModels";

export const metadata: Metadata = {
  title: "Produtos | Placas NFC e QR Code personalizadas | Innovai",
  description: "Produtos físicos inteligentes da Innovai: placas personalizadas com NFC e QR Code para avaliações no Google, Instagram, cardápio e mais.",
  alternates: { canonical: "/produtos" },
};

export default function Page() {
  const physical = getPublishedProducts().filter((p) => p.category === "produto-fisico");
  return (
    <>
      <PageHero
        eyebrow="Produtos Innovai"
        title={<>Produtos inteligentes, <span className="text-lime">feitos com a sua marca.</span></>}
        text="Peças físicas que conectam o mundo real ao digital — personalizadas, configuradas e testadas pela Innovai."
      />

      {physical.map((p) => (
        <section key={p.slug} className="container-x py-16 sm:py-20" aria-labelledby={`prod-${p.slug}`}>
          <div className="grid grid-cols-1 items-center gap-10 rounded-[1.75rem] border border-line bg-gradient-to-b from-white/[0.03] to-transparent p-6 sm:p-10 lg:grid-cols-2 lg:p-12">
            <div>
              <div className="flex flex-wrap items-center gap-3"><CategoryTag product={p} /><StatusBadge status={p.status} /></div>
              <h2 id={`prod-${p.slug}`} className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{p.name}</h2>
              <p className="mt-3 text-lg font-medium text-lime">{p.tagline}</p>
              <p className="mt-4 leading-relaxed text-mute">{p.description}</p>
              <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-line p-4"><dt className="text-dim">Tecnologia</dt><dd className="mt-1 font-semibold text-white">NFC + QR Code</dd></div>
                <div className="rounded-xl border border-line p-4"><dt className="text-dim">Investimento</dt><dd className="mt-1 font-semibold text-white">{p.price?.label ?? "Solicite seu orçamento"}</dd></div>
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {p.commerce?.purchasable && p.commerce.checkoutUrl ? (
                  <Button href={p.commerce.checkoutUrl} product={p.slug} trackLabel="comprar_placa">Comprar minha placa</Button>
                ) : (
                  <Button href="#pedido" product={p.slug} trackLabel="produtos_solicitar_orcamento">Solicitar orçamento</Button>
                )}
                <Button href="#modelos" variant="secondary" product={p.slug} trackLabel="produtos_ver_modelos">Ver todos os modelos</Button>
                <Button href={productPath(p)} variant="ghost" product={p.slug}>Detalhes e como funciona</Button>
              </div>
            </div>
            <ProductVisual visual={p.visual} image={p.image} alt={p.name} />
          </div>

          {p.models && (
            <div id="modelos" className="mt-16 scroll-mt-24">
              <SectionHeader eyebrow="Todas as placas" title={p.models.title} text={p.models.text} />
              <div className="mt-10"><NfcModels models={p.models.items} origin="produtos" /></div>
            </div>
          )}

          {p.purchaseSteps && (
            <div className="mt-16">
              <SectionHeader eyebrow="Como comprar" title="Do pedido à placa pronta" />
              <div className="mt-10"><Steps steps={p.purchaseSteps} /></div>
            </div>
          )}
        </section>
      ))}

      {physical[0]?.form && (
        <section id="pedido" className="border-t border-line bg-ink-2" aria-labelledby="pedido-titulo">
          <div className="container-x grid grid-cols-1 gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <SectionHeader id="pedido-titulo" eyebrow="Pedido" title="Quero minha placa Innovai" text={physical[0].form.text} />
              <div className="mt-8"><ContactButton label={physical[0].whatsapp.label} message={physical[0].whatsapp.message} origin="produtos" assunto="Placa NFC" /></div>
            </div>
            <LeadForm kind={physical[0].form.kind} origin="produtos" />
          </div>
        </section>
      )}
    </>
  );
}
