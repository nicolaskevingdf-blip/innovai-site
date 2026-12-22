import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getPublishedProducts, productPath } from "@/config/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["", "/solucoes", "/produtos", "/para-empresas", "/projetos", "/sobre", "/contato", "/privacidade", "/termos", "/cookies"];
  const productPages = getPublishedProducts().map(productPath).filter((p) => !staticPages.includes(p));
  return [...staticPages, ...productPages].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/solucoes/") ? 0.9 : ["/privacidade", "/termos", "/cookies"].includes(path) ? 0.2 : 0.7,
  }));
}
