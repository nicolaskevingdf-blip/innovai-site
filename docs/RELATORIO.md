# Relatório de entrega — Site oficial Innovai Soluções

Data: 29/11/2026

## Publicação

- **No ar:** https://innovai-site.vercel.app (projeto Vercel `innovai-site`, região São Paulo `gru1`).
- Proteção da Vercel apenas nas prévias; a produção é pública.
- `NEXT_PUBLIC_SITE_URL` = `https://innovai-site.vercel.app` (trocar quando houver domínio próprio).
- Verificado em produção: home, página de produto, sitemap, robots, imagem Open Graph, 404 e cabeçalhos de segurança.
- O deploy foi enviado direto para a Vercel (sem Git), porque o repositório `innovai-site` no GitHub ainda não está acessível para o Claude nem para a Vercel. Ver "Pendências".

## 1. Análise inicial

- **Ambiente:** o projeto começou do zero, num diretório vazio. Sem repositório do site.
- **Assets disponíveis:** logo circular completa, símbolo "N" e prancha de identidade
  (paleta #A6FF00 / #0B0B0B / #1E1E1E / #FFFFFF, tipografia Montserrat, slogan "Inovar é facilitar.").
  Os arquivos foram usados sem redesenho. O símbolo ganhou uma cópia com fundo transparente,
  e os tamanhos foram ajustados para web.
- **Produtos verificados nas fontes reais:**
  - **Innovai Finance:** código no GitHub (`innovai-finance`) e projeto na Vercel. Domínio em
    produção: `innovaifinance.com.br`, com cadastro em `/cadastro`. A chave de IA está configurada
    em produção, então a leitura de notas por foto e o assistente estão ativos. Status interno:
    beta, todos os ambientes com acesso completo e **nenhum preço definido**.
  - **Fila Virtual:** código-fonte lido no deploy da Vercel; não há repositório no GitHub.
    Recursos confirmados: entrada por QR Code, senha e posição em tempo real, avisos no celular
    (Web Push), painel com cadastro manual, várias filas, modo TV, equipe, relatórios e cartaz com
    QR Code. Endereço público: `fila-virtual-innovai.vercel.app`.
  - **Innovai NFC:** não existe sistema; é produto físico, com orçamento sob consulta.

## 2. Estrutura do site

`/` · `/solucoes` · `/solucoes/innovai-nfc` · `/solucoes/innovai-finance` · `/solucoes/fila-virtual` ·
`/produtos` · `/para-empresas` · `/projetos` · `/sobre` · `/contato` · `/privacidade` · 404 ·
`/api/lead` (recebimento dos formulários).

Menu: Início, Soluções, Produtos, Para empresas, Projetos personalizados, Sobre, Contato.
Botão de destaque: "Encontre a solução ideal". Menu completo no desktop e em gaveta no mobile.

## 3. Produtos cadastrados

| Produto | Status exibido | Página | Links |
|---|---|---|---|
| Innovai NFC | Disponível | `/solucoes/innovai-nfc` | Pedido no site; WhatsApp contextual |
| Innovai Finance | **Acesso antecipado** (não se apresenta como produto consolidado) | `/solucoes/innovai-finance` | `innovaifinance.com.br/cadastro` e `innovaifinance.com.br` |
| Innovai Fila Virtual | Disponível | `/solucoes/fila-virtual` | `fila-virtual-innovai.vercel.app` e pedido de demonstração |
| Automação e Projetos | Disponível | `/projetos` | Formulário comercial |

## 4. Recursos implementados

- **Catálogo central** (`src/config/products.ts`): com um único arquivo é possível publicar ou
  esconder um produto, definir status e preço opcional e preencher planos, FAQ, CTAs e SEO.
- **Página padrão de produto**, reaproveitada por todos os produtos. Seções: o problema, como
  funciona, recursos, benefícios, público, aplicações, planos, processo de compra, formulário,
  FAQ e outras soluções.
- **Demonstrações ilustradas em código** para NFC, Finance, Fila e Projetos. Todas trazem o selo
  "Imagem ilustrativa" e mantêm a proporção em qualquer largura de tela.
- **CTAs de WhatsApp por produto**, com mensagem pré-preenchida e origem do contato.
- **Comparativo das soluções** e **página por segmento** (restaurantes, barbearias, clínicas,
  lojas, hotéis, eventos, logística).
- **Venda online preparada:** basta preencher `commerce.checkoutUrl` e `price`.
- Planos do Finance (Gratuito, Premium, Empresarial) aparecem como "Valores em definição".

## 5. Formulários

| Formulário | Onde | Campos |
|---|---|---|
| Placa NFC | NFC e `/produtos` | nome, empresa, WhatsApp, tipo, quantidade, personalização, link, logo (até 4 MB), observações |
| Interesse Finance | Finance | nome, e-mail, WhatsApp, uso |
| Demonstração Fila | Fila Virtual | nome, empresa, WhatsApp, segmento, movimento, observações |
| Projeto | `/projetos` | nome, empresa, WhatsApp, e-mail, tipo, descrição, orçamento e prazo opcionais |
| Contato | `/contato` | nome, WhatsApp, e-mail, assunto (pré-selecionado pelo link), mensagem |

Proteções: a mesma validação roda no navegador e no servidor, há honeypot anti-robô, limite de
5 envios a cada 10 minutos por IP e checagem de tipo e tamanho de arquivo. Entrega via Resend
(e-mail) e/ou webhook. Sem configuração, o site oferece a contingência por WhatsApp, Instagram
ou "copiar mensagem", sem perder o pedido.

## 6. SEO

- Título e descrição únicos por página, canonical, Open Graph e imagem OG gerada.
- `sitemap.xml` automático com os produtos publicados e `robots.txt` (bloqueia `/api/`).
- URLs amigáveis em português.
- Dados estruturados: Organization, Product (NFC), SoftwareApplication (Finance e Fila),
  Service (Projetos), FAQPage, BreadcrumbList e ItemList.
- Palavras-chave usadas de forma natural nos títulos, sem repetição forçada: placa NFC para
  avaliação Google, placa QR Code, sistema de fila virtual, aplicativo de controle financeiro,
  gestão financeira com IA, automação para empresas e sistemas personalizados.
- **SEO local:** não aplicado, porque não há endereço físico informado. Quando houver,
  adicionar `LocalBusiness`.

## 7. Testes realizados

- **Build de produção:** sem erros de tipo; 19 rotas estáticas e 1 de API.
- **Testes unitários:** 9/9, cobrindo validação dos formulários, resumo dos pedidos, slugs
  únicos, ausência de preços inventados e limites de SEO.
- **Testes ponta a ponta:** 51/51, em duas execuções seguidas.
  - Rastreamento de todos os links internos: 11 páginas, todas com status 200, um `<h1>` e canonical.
  - Títulos e descrições únicos, JSON-LD válido, 404 personalizada, sitemap, robots, imagem OG
    e cabeçalhos de segurança.
  - Menu mobile: abre, navega e fecha.
  - Formulário no navegador: erros de validação e envio com contingência.
  - API: rejeita dados inválidos e formulário desconhecido, descarta robôs pelo honeypot e
    aplica o limite por IP.
  - Nenhum erro inesperado no console.
- **Entrega com sucesso:** testada com webhook simulado. O pedido completo chegou, com logo
  anexada, e o arquivo de tipo proibido foi recusado.
- **Responsividade:** sem rolagem horizontal em 11 páginas × 9 larguras
  (320, 360, 375, 390, 414, 430, 768, 1024 e 1440 px). Também houve revisão visual por capturas.
- **Contraste:** todos os textos passam no critério WCAG AA (cinza secundário com 5,7:1,
  verde-lima com 15,9:1).

## 8. Problemas encontrados e corrigidos

1. O TypeScript 7 é incompatível com o Next 15. Fixado o TypeScript 5.
2. O menu mobile ficava preso dentro do cabeçalho por causa do `backdrop-filter`, e os links não
   recebiam clique. O menu foi movido para fora do `<header>`. O teste automatizado detectou o
   problema.
3. Havia rolagem horizontal em 320–375 px em `/sobre` (imagem) e `/para-empresas` (tabela).
   Os grids foram ajustados e o comparativo ganhou versão em cartões no celular.
4. As demonstrações ficavam espremidas no celular. Agora são desenhadas numa prancheta fixa e
   reduzidas proporcionalmente.

## 9. Pendências (precisam de você)

| Pendência | Por quê |
|---|---|
| **Repositório GitHub `innovai-site`** | O app do Claude e o app da Vercel no GitHub ainda não enxergam o repositório. Libere o acesso em GitHub → Settings → Applications (Claude e Vercel) para ligar deploy automático a cada alteração. O código completo está no arquivo `innovai-site.zip`. |
| **Número de WhatsApp comercial** | Nenhum número real foi informado. O da prancha (`5547 9999-9999`) é um exemplo e não foi usado. |
| **E-mail comercial** e configuração do Resend ou webhook | Para receber os formulários automaticamente. |
| **Domínio do site** | Não definido. Opções a verificar: `innovai.com.br`, `innovaisolucoes.com.br`, `innovai.app`. A disponibilidade não foi consultada nem houve compra. |
| **Fila Virtual com domínio próprio** | O link atual termina em `.vercel.app`. O ideal é um subdomínio da marca (ex.: `fila.seudominio.com.br`). |
| **Fotos reais** das placas e telas | Hoje o site usa demonstrações ilustradas. Basta preencher `image` no produto. |
| **Logo horizontal em PNG/SVG transparente** | O cabeçalho usa o símbolo oficial com o nome em texto. |
| **Preços e planos** | Finance: valores e recursos por plano. NFC: tabela ou checkout. Fila: os planos existem no app, mas os valores não foram publicados no site. |
| **Teste grátis da Fila Virtual** | Existe uma migração de "teste grátis de 7 dias" no app. Não foi divulgado no site sem a sua confirmação. |
| **Revisão jurídica** da política de privacidade | O texto atual é um rascunho técnico. |
| **Plano da Vercel** | Hobby não permite uso comercial. Avalie o Pro ou uma alternativa (ver README). |
| **Outros produtos da prancha** | Chaveiros NFC, cardápios digitais, sites e biosites aparecem na identidade visual, mas não foram cadastrados por não estarem no escopo informado. Basta adicioná-los ao catálogo quando forem oferecidos. |

## 10. Manutenção, novos produtos e publicação

Veja o `README.md`: onde mudar cada coisa, passo a passo para novos produtos, venda online,
formulários, métricas, publicação e custos.
