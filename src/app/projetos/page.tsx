import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct } from "@/config/products";
import { ProductPage } from "@/components/ProductPage";

const SLUG = "automacao-e-projetos";
const p = getProduct(SLUG);

export const metadata: Metadata = p
  ? {
      title: p.seo.title,
      description: p.seo.description,
      keywords: p.seo.keywords,
      alternates: { canonical: "/projetos" },
      openGraph: { title: p.seo.title, description: p.seo.description, url: "/projetos" },
    }
  : {};

export default function Page() {
  if (!p) notFound();
  return <ProductPage p={p} />;
}
