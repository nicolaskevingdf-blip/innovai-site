import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getPublishedProducts } from "@/config/products";
import { ProductPage } from "@/components/ProductPage";

export const dynamicParams = false;

export function generateStaticParams() {
  // Produtos com página própria (ex.: /projetos) não geram rota aqui.
  return getPublishedProducts().filter((p) => !p.href).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.seo.title,
    description: p.seo.description,
    keywords: p.seo.keywords,
    alternates: { canonical: `/solucoes/${p.slug}` },
    openGraph: { title: p.seo.title, description: p.seo.description, url: `/solucoes/${p.slug}`, type: "website" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p || p.href) notFound();
  return <ProductPage p={p} />;
}
