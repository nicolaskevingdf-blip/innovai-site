import type { Metadata } from "next";
import { getPublishedProducts, type ProductCategory } from "@/config/products";
import { CtaBand } from "@/components/CtaBand";
import { PageHero, ProductCard } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Soluções | Innovai Soluções",
  description: `Todas as soluções da Innovai: placas NFC para avaliação no Google, Innovai Finance, Fila Virtual${process.env.NEXT_PUBLIC_SHOW_AGENDA === "1" ? ", Innovai Agenda" : ""} e projetos de automação sob medida.`,
  alternates: { canonical: "/solucoes" },
};

const order: ProductCategory[] = ["produto-fisico", "aplicativo", "servico"];
const groupTitle: Record<ProductCategory, string> = {
  "produto-fisico": "Produtos físicos",
  aplicativo: "Aplicativos",
  servico: "Serviços sob medida",
};

export default function Page() {
  const products = getPublishedProducts();
  return (
    <>
      <PageHero
        eyebrow="Soluções Innovai"
        title={<>Todas as soluções da Innovai <span className="text-lime">em um só lugar.</span></>}
        text="Produtos físicos, aplicativos e projetos sob medida. Escolha pelo problema que você quer resolver."
      />
      <div className="container-x space-y-16 py-16 sm:py-20">
        {order.map((cat) => {
          const list = products.filter((p) => p.category === cat);
          if (!list.length) return null;
          return (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <h2 id={`cat-${cat}`} className="eyebrow">{groupTitle[cat]}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => <ProductCard key={p.slug} product={p} />)}
              </div>
            </section>
          );
        })}
      </div>
      <CtaBand origin="solucoes" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Soluções Innovai",
          itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${site.url}${p.href ?? `/solucoes/${p.slug}`}` })),
        }}
      />
    </>
  );
}
