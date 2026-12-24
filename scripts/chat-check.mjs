/**
 * Confere se o chat da Nina continua funcionando no site publicado.
 * Uso: node scripts/chat-check.mjs [URL]   (padrão: https://innovai-site.vercel.app)
 *
 * Simula um iPhone, toca no botão flutuante e espera a conversa abrir em português.
 * Não envia mensagem para a Nina (não gasta respostas do plano).
 * Roda todo dia pelo GitHub Actions (.github/workflows/chat-check.yml); se falhar,
 * o GitHub avisa por e-mail o dono do repositório.
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");

const URL = process.argv[2] || "https://innovai-site.vercel.app";
const fail = (msg) => { console.error(`✗ ${msg}`); process.exitCode = 1; };

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices["iPhone 13"] });
await context.addInitScript(() => { try { localStorage.setItem("innovai-aviso-cookies", "1"); } catch {} });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));

const launcherCenter = () =>
  page.evaluate(() => {
    const els = [...document.querySelectorAll(".mcb-root *")].filter(
      (e) => e.offsetParent && getComputedStyle(e).cursor === "pointer",
    );
    const r = els[els.length - 1]?.getBoundingClientRect();
    return r ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null;
  });

try {
  await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });

  // 1) O botão flutuante aparece
  let launcher = null;
  for (let i = 0; i < 30 && !launcher; i++) { await page.waitForTimeout(500); launcher = await launcherCenter(); }
  if (!launcher) throw new Error("o botão do chat não apareceu em 15 segundos");
  console.log("✓ botão do chat apareceu");

  // 2) Um toque abre direto na conversa, em português
  await page.mouse.click(launcher.x, launcher.y);
  const box = page.locator(".mcb-root textarea");
  await box.waitFor({ state: "visible", timeout: 10000 }).catch(() => { throw new Error("um toque no botão não abriu a conversa"); });
  console.log("✓ um toque abriu a conversa");
  const placeholder = await box.getAttribute("placeholder");
  if (placeholder !== "Escreva sua mensagem...") fail(`a caixa de texto não está em português (veio "${placeholder}")`);
  else console.log("✓ conversa em português");

  // 3) Fechar volta ao botão e não reabre sozinho
  const close = page.locator('.mcb-root [aria-label="Fechar"]').first();
  await close.click({ timeout: 5000 }).catch(() => { throw new Error('o botão "Fechar" não foi encontrado (tradução quebrou?)'); });
  await page.waitForTimeout(2500);
  if (await box.isVisible()) fail("o chat reabriu sozinho depois de fechado");
  else console.log("✓ fechar funciona");

  if (errors.length) fail(`erros de JavaScript na página: ${errors.join(" | ")}`);
} catch (e) {
  fail(e.message);
  await page.screenshot({ path: "chat-check-falhou.png" }).catch(() => {});
} finally {
  await browser.close();
}

if (process.exitCode) console.error("\nO chat da Nina pode ter parado de funcionar. Veja docs/chat-nina.md.");
else console.log("\nChat da Nina funcionando.");
