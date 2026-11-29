import { describe, expect, it } from "vitest";
import { leadForms, leadSummary, schemaFor } from "../src/lib/leads";
import { getPublishedProducts, allProducts, productPath } from "../src/config/products";

describe("formulários", () => {
  it("aceita um pedido de placa NFC válido", () => {
    const r = schemaFor("nfc").safeParse({ nome: "Ana Souza", empresa: "Café Bom", whatsapp: "(47) 99999-0000", tipo: "Avaliação no Google", quantidade: "2", personalizacao: "", link: "", observacoes: "" });
    expect(r.success).toBe(true);
  });
  it("rejeita WhatsApp sem DDD, e-mail inválido e opção fora da lista", () => {
    const r = schemaFor("projeto").safeParse({ nome: "Ana", empresa: "", whatsapp: "9999", email: "x@", tipo: "Foguete", descricao: "Preciso de um sistema", orcamento: "", prazo: "" });
    expect(r.success).toBe(false);
    const fields = r.success ? [] : r.error.issues.map((i) => i.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["whatsapp", "email", "tipo"]));
  });
  it("exige quantidade numérica positiva", () => {
    const base = { nome: "Ana", empresa: "X", whatsapp: "47999990000", tipo: "Instagram", personalizacao: "", link: "", observacoes: "" };
    expect(schemaFor("nfc").safeParse({ ...base, quantidade: "0" }).success).toBe(false);
    expect(schemaFor("nfc").safeParse({ ...base, quantidade: "abc" }).success).toBe(false);
  });
  it("resumo identifica o formulário e a origem", () => {
    const s = leadSummary("fila", { nome: "Bia", empresa: "Barbearia Z", whatsapp: "47999990000", segmento: "Barbearia ou salão" }, "site/fila-virtual");
    expect(s).toContain("Demonstração da Fila Virtual");
    expect(s).toContain("Barbearia Z");
    expect(s).toContain("Origem: site/fila-virtual");
  });
  it("todo select tem opções e todo formulário tem nome", () => {
    for (const [, def] of Object.entries(leadForms)) {
      expect(def.fields.some((f) => f.name === "nome")).toBe(true);
      for (const f of def.fields) if (f.type === "select") expect(f.options?.length).toBeGreaterThan(1);
    }
  });
});

describe("catálogo", () => {
  it("slugs únicos e em formato de URL", () => {
    const slugs = allProducts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
  it("produtos não publicados ficam fora da listagem", () => {
    expect(getPublishedProducts().every((p) => p.published)).toBe(true);
  });
  it("nenhum preço inventado: planos sem valor definido usam null", () => {
    for (const p of allProducts) for (const plan of p.plans?.items ?? []) expect(plan.price === null || /R\$/.test(plan.price)).toBe(true);
  });
  it("SEO completo e caminhos válidos", () => {
    for (const p of getPublishedProducts()) {
      expect(p.seo.title.length).toBeLessThanOrEqual(90);
      expect(p.seo.description.length).toBeGreaterThan(80);
      expect(p.seo.description.length).toBeLessThanOrEqual(170);
      expect(productPath(p)).toMatch(/^\//);
      expect(p.faq.length).toBeGreaterThan(0);
    }
  });
});
