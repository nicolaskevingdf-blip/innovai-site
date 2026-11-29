/**
 * Testes ponta a ponta do site Innovai.
 * Uso: npm run build && npm start   (em outro terminal)   →   npm run test:e2e [URL]
 * Requer Playwright disponível (npx playwright install chromium, se necessário).
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE = process.argv[2] || "http://localhost:3000";
let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? "✓" : "✗"} ${msg}`); if (!cond) fails++; };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const consoleErrors = [];
page.on("pageerror", (e) => consoleErrors.push(String(e)));
// 404 (teste da página inexistente) e 503 (contingência sem e-mail configurado) são esperados
page.on("console", (m) => m.type() === "error" && !/status of (404|503)/.test(m.text()) && consoleErrors.push(m.text()));

// 1) Rastreamento de todos os links internos
const seen = new Set(); const queue = ["/"]; const titles = new Map(); const descs = new Map();
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue; seen.add(path);
  const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
  ok(res.status() === 200, `GET ${path} → ${res.status()}`);
  const t = await page.title(); const d = await page.getAttribute('meta[name="description"]', "content");
  titles.set(t, [...(titles.get(t) || []), path]); descs.set(d, [...(descs.get(d) || []), path]);
  ok((await page.locator("h1").count()) === 1, `${path} tem exatamente um <h1>`);
  ok(!!(await page.getAttribute('link[rel="canonical"]', "href")), `${path} tem canonical`);
  for (const s of await page.locator('script[type="application/ld+json"]').allTextContents()) {
    try { JSON.parse(s); } catch { ok(false, `${path} JSON-LD inválido`); }
  }
  const links = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")));
  for (const l of links) { const p = l.split("#")[0].split("?")[0] || "/"; if (!seen.has(p) && !p.startsWith("/api")) queue.push(p); }
}
ok([...titles.values()].every((v) => v.length === 1), "títulos únicos por página");
ok([...descs.values()].every((v) => v.length === 1), "meta descriptions únicas por página");
ok(seen.size >= 10, `${seen.size} páginas rastreadas`);

// 2) 404, sitemap, robots, OG
let r = await page.goto(BASE + "/pagina-que-nao-existe");
ok(r.status() === 404 && (await page.textContent("h1")).includes("não existe"), "página 404 personalizada");
r = await page.request.get(BASE + "/sitemap.xml"); const sm = await r.text();
ok(r.ok() && ["/solucoes/innovai-nfc", "/solucoes/innovai-finance", "/solucoes/fila-virtual", "/projetos"].every((u) => sm.includes(u)), "sitemap lista os produtos");
r = await page.request.get(BASE + "/robots.txt"); const rb = await r.text();
ok(rb.includes("Sitemap:") && rb.includes("Disallow: /api/"), "robots.txt");
r = await page.request.get(BASE + "/opengraph-image"); ok(r.ok() && r.headers()["content-type"].includes("image/png"), "imagem Open Graph gerada");
ok((r = await page.request.get(BASE + "/")).headers()["x-frame-options"] === "DENY", "cabeçalhos de segurança");

// 3) Menu mobile
const m = await browser.newPage({ viewport: { width: 375, height: 800 } });
await m.goto(BASE + "/");
ok(await m.locator("#menu-mobile").isHidden(), "menu mobile começa fechado");
await m.getByRole("button", { name: "Abrir menu" }).click();
ok(await m.locator("#menu-mobile").isVisible(), "menu mobile abre");
await m.locator("#menu-mobile").getByRole("link", { name: "Projetos personalizados" }).click();
await m.waitForURL("**/projetos");
ok(await m.locator("#menu-mobile").waitFor({ state: "hidden", timeout: 5000 }).then(() => true, () => false), "menu fecha ao navegar");

// 4) Formulário (UI): validação + envio
await page.goto(BASE + "/solucoes/innovai-nfc#pedido");
const form = page.locator("#pedido form");
await form.getByRole("button", { name: /Solicitar orçamento/ }).click();
ok(await page.locator("#nfc-nome-err").isVisible(), "validação no navegador mostra erros");
await page.fill("#nfc-nome", "Teste Automatizado");
await page.fill("#nfc-empresa", "Empresa Teste");
await page.fill("#nfc-whatsapp", "(47) 99999-0000");
await page.selectOption("#nfc-tipo", "Avaliação no Google");
await page.fill("#nfc-quantidade", "2");
await form.getByRole("button", { name: /Solicitar orçamento/ }).click();
await page.waitForSelector("text=/Recebemos sua solicitação|Falta só um passo/", { timeout: 15000 });
const delivered = await page.locator("text=Recebemos sua solicitação").count();
ok(true, delivered ? "envio entregue (Resend/webhook configurado)" : "sem entrega configurada → contingência exibida (WhatsApp/Instagram/copiar)");

// 5) API: validação, honeypot e limite
const TEST_IP = `10.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;
const post = (fields) => { const fd = new FormData(); for (const [k, v] of Object.entries(fields)) fd.append(k, v); return fetch(BASE + "/api/lead", { method: "POST", body: fd, headers: { "x-forwarded-for": TEST_IP } }); };
r = await post({ kind: "contato", nome: "A", whatsapp: "1", mensagem: "" });
ok(r.status === 422, "API rejeita dados inválidos (422)");
r = await post({ kind: "desconhecido" }); ok(r.status === 400, "API rejeita formulário desconhecido");
r = await post({ kind: "contato", website: "spam" }); ok(r.status === 200, "honeypot descarta robôs silenciosamente");
let last; for (let i = 0; i < 6; i++) last = await post({ kind: "contato", nome: "Ana", whatsapp: "47999990000", assunto: "Outro assunto", mensagem: "Olá" });
ok(last.status === 429, "limite de envios por IP (429)");

ok(consoleErrors.length === 0, `sem erros no console${consoleErrors.length ? ": " + consoleErrors.slice(0, 3).join(" | ") : ""}`);
await browser.close();
console.log(fails ? `\n${fails} falha(s)` : "\nTudo certo.");
process.exit(fails ? 1 : 0);
