# Innovai Soluções — site oficial

Central de produtos, serviços, tecnologia e vendas da Innovai.
**Um ecossistema. Várias soluções. Uma única marca.**

Next.js 15 (App Router, páginas estáticas) · React 19 · TypeScript · Tailwind CSS v4 · Zod.
Independente do Innovai Finance e da Fila Virtual — os produtos são acessados por links.

---

## Rodar no computador

```bash
npm install
cp .env.example .env.local   # preencha o que já tiver (tudo é opcional para desenvolver)
npm run dev                  # http://localhost:3000
```

Testes:

```bash
npm test                     # testes unitários (formulários e catálogo)
npm run typecheck
npm run build && npm start   # em outro terminal:
npm run test:e2e -- http://localhost:3000   # 50+ verificações ponta a ponta
```

---

## Onde fica cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| WhatsApp, e-mail, Instagram, domínio | variáveis de ambiente (`.env.example`) e `src/config/site.ts` |
| Produtos, textos, preços, status, links, FAQ | `src/config/products.ts` |
| Campos dos formulários | `src/lib/leads.ts` |
| Menu | `mainNav` em `src/config/site.ts` |
| Cores e fonte | `@theme` em `src/app/globals.css` |
| Logo | `public/brand/` (arquivos oficiais, sem alterações de desenho) |
| Demonstrações ilustradas dos produtos | `src/components/visuals/` |

### Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Hero, ecossistema, vitrine das soluções, "encontre a solução ideal", princípios, CTA |
| `/solucoes` | Catálogo completo agrupado por tipo |
| `/solucoes/[slug]` | Página individual de cada produto (gerada do catálogo) |
| `/produtos` | Produtos físicos (NFC), processo de compra, pedido — pronto para venda online |
| `/para-empresas` | Soluções por segmento + comparativo |
| `/projetos` | Automação e projetos sob medida + formulário comercial |
| `/sobre` | Institucional (sem números inventados) |
| `/contato` | Central de contato: WhatsApp, Instagram, e-mail, atalhos e formulário |
| `/privacidade` | Política de privacidade (rascunho — revisar juridicamente) |
| `404`, `sitemap.xml`, `robots.txt`, `opengraph-image`, `manifest.webmanifest` | automáticos |

---

## Como adicionar um novo produto

1. Abra `src/config/products.ts`.
2. Copie o bloco de um produto parecido e altere `slug`, `name`, textos, recursos e FAQ.
3. Escolha `category` (`produto-fisico`, `aplicativo`, `servico`) e `status`
   (`disponivel`, `lancamento`, `beta` → "Acesso antecipado", `desenvolvimento`, `em-breve`).
4. Deixe `published: false` enquanto não quiser divulgar. Com `true`, o produto aparece
   automaticamente na home, em `/solucoes`, no rodapé, no comparativo, no sitemap e ganha a página
   `/solucoes/<slug>` com SEO e dados estruturados.
5. Opcional: `externalUrl` (endereço do app), `price` (sem preço → "Solicite seu orçamento"),
   `plans`, `useCases`, `purchaseSteps`, `form` (formulário na página), `image` (foto real em
   `/public`, substitui a demonstração ilustrada).
6. Para uma demonstração ilustrada nova, crie um componente em `src/components/visuals/` e
   registre-o em `ProductVisual`. Sem isso, use `image`.
7. Para aparecer em `/para-empresas`, adicione o `slug` aos segmentos em `src/app/para-empresas/page.tsx`.
8. `npm test && npm run build` — os testes verificam slugs, SEO e preços.

**Regra da casa:** só liste recursos que existem na versão atual. Nada de preço, cliente,
depoimento ou número que ainda não seja real.

### Venda online da placa (futuro)

Quando houver checkout (Mercado Pago, Stripe, Asaas, link de pagamento…), preencha no produto:

```ts
commerce: { purchasable: true, checkoutUrl: "https://link-do-checkout" },
price: { label: "R$ 00,00", note: "por unidade" },
```

O botão "Comprar minha placa" aparece sozinho em `/produtos`.

---

## Formulários e contatos

Formulários: pedido de placa NFC (com envio de logo), interesse no Finance, demonstração da
Fila Virtual, projeto personalizado e contato geral. Validação no navegador e no servidor (mesma
regra), proteção anti-robô invisível e limite de envios por IP.

Para receber os pedidos, configure **pelo menos um**:

- **E-mail (recomendado):** conta no [Resend](https://resend.com) (grátis até 3.000 e-mails/mês),
  domínio verificado, e as variáveis `RESEND_API_KEY`, `LEADS_TO_EMAIL`, `LEADS_FROM_EMAIL`.
- **Webhook:** `LEADS_WEBHOOK_URL` recebe um JSON por pedido (Make, Zapier, n8n, Google Apps
  Script para salvar em planilha, etc.).

Sem nenhum dos dois, o site **não perde o pedido**: mostra a mensagem pronta para enviar pelo
WhatsApp/Instagram ou copiar.

WhatsApp: defina `NEXT_PUBLIC_WHATSAPP_NUMBER` (ex.: `5547999998888`). Todos os botões contextuais
("Quero uma placa personalizada", "Quero conhecer os planos", "Quero uma demonstração",
"Quero desenvolver uma solução") passam a abrir o WhatsApp com mensagem pré-preenchida e a origem.
Sem número, os botões levam ao formulário de contato com o assunto já selecionado.

---

## Métricas

Eventos enviados (sem dados pessoais): `cta_click`, `whatsapp_click`, `instagram_click`,
`external_app_click`, `product_card_click`, `finder_click`, `segment_product_click`,
`lead_submit`, `lead_fallback` — com rótulo, produto e página.

- `NEXT_PUBLIC_ANALYTICS_PROVIDER=vercel` liga o **Vercel Web Analytics** (sem cookies, não exige
  banner). Ative também em Vercel → projeto → Analytics.
- Os mesmos eventos vão para `window.dataLayer`, prontos para um Google Tag Manager/GA4 futuro.
  **GA4, Meta Pixel e similares usam cookies:** só instale com banner de consentimento (LGPD).

---

## Publicar (Vercel)

**Situação atual:** publicado em https://innovai-site.vercel.app (projeto `innovai-site`), conectado ao
repositório https://github.com/nicolaskevingdf-blip/innovai-site. Cada envio para a branch `main`
publica o site automaticamente; outras branches geram prévias protegidas.

Para publicar do zero:

1. Suba este projeto para um repositório no GitHub.
2. Vercel → Add New Project → importe o repositório (framework detectado: Next.js).
3. Cadastre as variáveis de `.env.example` (Production).
4. Deploy. Depois, em Settings → Domains, adicione o domínio próprio e siga as instruções de DNS
   (o SSL é emitido automaticamente).
5. Atualize `NEXT_PUBLIC_SITE_URL` para o domínio final e faça novo deploy (canonical, sitemap e
   Open Graph usam esse valor).
6. Google Search Console: adicione o domínio e envie `https://seudominio/sitemap.xml`.

Monitoramento básico: logs e erros em Vercel → Logs; envios que falham ficam registrados como
`[lead]` nos logs.

---

## Custos estimados (mensais)

| Item | Custo |
|---|---|
| Hospedagem Vercel | Hobby é gratuito, mas é para uso **não comercial**. Para o site da empresa, o indicado é o plano Pro (US$ 20/mês por membro). Alternativa gratuita com uso comercial: Cloudflare Pages/Workers (exige adaptação do build). |
| Domínio `.com.br` | ~R$ 40/ano no Registro.br |
| E-mail dos formulários (Resend) | Grátis até 3.000 e-mails/mês |
| Vercel Web Analytics | Incluído (limites por plano) |

Valores de referência — confira os preços atuais antes de contratar.
