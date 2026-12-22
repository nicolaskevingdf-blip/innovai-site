/**
 * CATÁLOGO DE SOLUÇÕES DA INNOVAI
 * ----------------------------------------------------------------------------
 * Fonte única de verdade para tudo que aparece no site: menu de soluções,
 * cards, páginas individuais (/solucoes/[slug]), sitemap e SEO.
 *
 * ▸ Para lançar uma nova solução: copie um bloco, ajuste os campos e mude
 *   `published` para true. Nenhuma página precisa ser criada à mão.
 * ▸ `published: false` mantém o produto fora do site, do sitemap e das buscas
 *   (útil para soluções em desenvolvimento que ainda não devem ser divulgadas).
 * ▸ Preço: deixe `price` indefinido para exibir "Solicite seu orçamento".
 *   Nunca coloque um valor que ainda não foi decidido.
 * ▸ Recursos: só liste o que já existe na versão atual do produto.
 */

import type { LeadKind } from "@/lib/leads";

export type ProductStatus = "disponivel" | "lancamento" | "beta" | "desenvolvimento" | "em-breve";
export type ProductCategory = "produto-fisico" | "aplicativo" | "servico";
export type Visual = "nfc" | "finance" | "fila" | "projetos";
export type IconName =
  | "nfc" | "qr" | "star" | "palette" | "store" | "link" | "shield" | "chart" | "wallet"
  | "card" | "target" | "file" | "sparkles" | "camera" | "users" | "building" | "clock"
  | "bell" | "tv" | "smartphone" | "list" | "workflow" | "code" | "plug" | "bot" | "layout"
  | "truck" | "mic" | "repeat" | "lock";

export interface Cta {
  label: string;
  href: string;
  /** Identificador usado nas métricas de clique. */
  id: string;
  external?: boolean;
}

/** Modelo do catálogo de placas (seção "Modelos"). */
export interface NfcModel {
  id: string;
  name: string;
  text: string;
  /** Id da arte em src/components/nfc/designs.tsx (define desenho e tamanhos). */
  design: string;
  /** Tecnologia exibida no selo, ex.: "NFC + QR Code". Omita se variar. */
  tech?: string;
  custom?: boolean;
}

export interface Plan {
  name: string;
  audience: string;
  /** null = valor ainda não definido ("Em definição"). */
  price: string | null;
  /** Período exibido após o preço, ex.: "/mês". */
  period?: string;
  /** Preço cheio riscado (quando há promoção, ex.: preço de fundador). */
  oldPrice?: string;
  /** Linha abaixo do preço, ex.: "ou R$ 99/ano". */
  priceNote?: string;
  /** Agrupamento exibido no card, ex.: "Para você". */
  group?: string;
  highlights: string[];
  featured?: boolean;
  cta?: Cta;
}

export interface Product {
  slug: string;
  name: string;
  /** Nome curto usado em badges e mensagens. */
  shortName: string;
  category: ProductCategory;
  status: ProductStatus;
  /** false = não aparece em lugar nenhum do site. */
  published: boolean;
  /** Ordem de exibição (menor primeiro). */
  order: number;
  visual: Visual;
  /** Ícone do card (padrão: ícone do primeiro recurso). */
  icon?: IconName;
  /** Imagem real opcional (em /public). Sem imagem, o site usa a demonstração ilustrada. */
  image?: string;
  /** Prints reais do app (galeria "Veja por dentro"). */
  screens?: { title: string; text: string; items: { src: string; alt: string; caption: string; frame?: "phone" | "browser" | "tablet"; w?: number; h?: number }[] };

  tagline: string;
  summary: string;
  description: string;
  /** Problema central em uma frase. */
  problem: string;
  pains: string[];
  audience: string[];
  benefits: { title: string; text: string; icon: IconName }[];
  features: { title: string; text: string; icon: IconName }[];
  steps?: { title: string; text: string }[];
  stepsTitle?: string;
  /** Exemplos de uso / aplicações. */
  useCases?: { title: string; text: string }[];
  /** Processo de compra ou contratação. */
  purchaseSteps?: { title: string; text: string }[];
  /** Observação honesta exibida junto da demonstração. */
  demoNote?: string;
  faq: { q: string; a: string }[];

  /** Endereço oficial do aplicativo (quando o produto tem ambiente próprio). */
  externalUrl?: string;
  /** Página interna que substitui a página padrão (ex.: projetos). */
  href?: string;

  /** Preço público. Indefinido = "Solicite seu orçamento". */
  price?: { label: string; note?: string };
  models?: { title: string; text: string; items: NfcModel[] };
  plans?: { title: string; heading?: string; note: string; items: Plan[]; link?: Cta };

  ctas: { primary: Cta; secondary?: Cta };
  whatsapp: { label: string; message: string };
  /** Formulário exibido na página do produto. */
  form?: { kind: LeadKind; title: string; text: string };
  /** Preparação para venda online futura. */
  commerce?: { purchasable: boolean; checkoutUrl?: string };

  seo: { title: string; description: string; keywords: string[] };
}

export const statusLabel: Record<ProductStatus, string> = {
  disponivel: "Disponível",
  lancamento: "Em lançamento",
  beta: "Acesso antecipado",
  desenvolvimento: "Em desenvolvimento",
  "em-breve": "Em breve",
};

export const categoryLabel: Record<ProductCategory, string> = {
  "produto-fisico": "Produto físico",
  aplicativo: "Aplicativo",
  servico: "Serviço sob medida",
};

const FINANCE_URL = "https://innovaifinance.com.br";
const FILA_URL = "https://fila-virtual-innovai.vercel.app";

const products: Product[] = [
  /* ───────────────────────────── INNOVAI NFC ───────────────────────────── */
  {
    slug: "innovai-nfc",
    name: "Innovai NFC",
    shortName: "Placa NFC",
    category: "produto-fisico",
    status: "disponivel",
    published: true,
    order: 1,
    visual: "nfc",
    tagline: "Mais avaliações no Google com um toque.",
    summary:
      "Placas personalizadas com NFC e QR Code que levam o cliente direto para a avaliação do seu negócio.",
    description:
      "A placa Innovai NFC é uma peça personalizada com a identidade do seu estabelecimento. O cliente aproxima o celular (ou aponta a câmera para o QR Code) e abre na hora a página configurada — começando pela avaliação no Google.",
    problem: "Clientes satisfeitos raramente avaliam porque dá trabalho procurar o seu negócio no Google.",
    pains: [
      "Poucos clientes deixam avaliação, mesmo quando gostaram do atendimento.",
      "Pedir avaliação verbalmente é constrangedor e fácil de esquecer.",
      "Procurar o perfil da empresa no Google tem etapas demais.",
      "Concorrentes com mais avaliações aparecem primeiro nas buscas.",
    ],
    audience: [
      "Restaurantes", "Cafeterias", "Barbearias", "Salões", "Clínicas",
      "Lojas", "Hotéis", "Prestadores de serviço", "Empresas em geral",
    ],
    benefits: [
      { icon: "star", title: "Mais avaliações", text: "Reduz o caminho até a avaliação a um único gesto." },
      { icon: "smartphone", title: "Sem aplicativo", text: "Abre no navegador do celular, sem instalar nada." },
      { icon: "qr", title: "Dupla entrada", text: "NFC para aparelhos compatíveis e QR Code para todos os outros." },
      { icon: "palette", title: "Com a sua marca", text: "Nome, logo e cores do seu estabelecimento." },
    ],
    features: [
      { icon: "nfc", title: "Chip NFC", text: "Leitura por aproximação em celulares com NFC ativado." },
      { icon: "qr", title: "QR Code impresso", text: "Alternativa universal: funciona com a câmera de praticamente qualquer smartphone." },
      { icon: "link", title: "Link de destino", text: "Avaliação no Google por padrão — também pode apontar para Instagram, cardápio, site ou WhatsApp." },
      { icon: "palette", title: "Personalização", text: "Arte com logo, cores e textos do seu negócio." },
      { icon: "store", title: "Para balcão e mesa", text: "Modelos pensados para ficar visíveis onde o cliente está." },
      { icon: "shield", title: "Configuração assistida", text: "A Innovai grava o link e confere o funcionamento antes do envio." },
    ],
    stepsTitle: "Como funciona",
    steps: [
      { title: "O cliente aproxima o celular", text: "Ou aponta a câmera para o QR Code da placa." },
      { title: "O link abre na hora", text: "O celular mostra a página configurada, sem instalar nada." },
      { title: "A avaliação aparece", text: "O cliente cai direto na tela de avaliação do seu negócio no Google." },
      { title: "Ele avalia em segundos", text: "Dá as estrelas, comenta e pronto. Você ganha visibilidade." },
    ],
    models: {
      title: "Escolha o modelo e o tamanho",
      text: "Todos chegam com a sua logo, configurados e testados. Toque em qualquer peça para ver em tela cheia e girar em 360°.",
      items: [
        { id: "google", design: "01-placa-avaliacao-google", name: "Placa de avaliação Google", tech: "NFC + QR Code", custom: true, text: "O cliente aproxima o celular ou escaneia e cai direto na tela de avaliação do seu perfil no Google." },
        { id: "instagram", design: "02-placa-instagram", name: "Placa de Instagram", tech: "NFC + QR Code", custom: true, text: "Leva o cliente ao seu perfil do Instagram para seguir na hora." },
        { id: "whatsapp", design: "03-placa-whatsapp", name: "Placa de WhatsApp", tech: "NFC + QR Code", custom: true, text: "Abre uma conversa com o seu WhatsApp, sem precisar salvar o número." },
        { id: "hibrida", design: "04-placa-hibrida-google-instagram", name: "Placa híbrida Google + Instagram", tech: "NFC + 2 QR Codes", custom: true, text: "Uma placa, dois destinos: avaliação no Google pela aproximação e QR Codes para o Google e o Instagram." },
        { id: "tripadvisor", design: "05-placa-tripadvisor", name: "Placa Tripadvisor", tech: "NFC + QR Code", custom: true, text: "Para hotéis, pousadas e restaurantes que recebem turistas." },
        { id: "personalizada", design: "06-placa-personalizada", name: "Placa personalizada", tech: "NFC + QR Code", custom: true, text: "Com as cores da sua marca e o link que você quiser: site, cardápio, Pix, Wi-Fi ou promoção." },
        { id: "cardapio", design: "07-placa-cardapio-mesa", name: "Placa de mesa: cardápio digital", tech: "NFC + QR Code", custom: true, text: "O cliente abre o cardápio no celular direto da mesa, com o número da mesa na placa." },
        { id: "bolinha", design: "12-bolinha-mesa-cardapio", name: "Bolinha NFC de mesa: cardápio digital", tech: "NFC", custom: true, text: "Discreta, 5 cm, colada na mesa: o cliente aproxima e abre o cardápio." },
        { id: "cartao", design: "08-cartao-visita-nfc", name: "Cartão de visita digital NFC", tech: "NFC + QR Code", custom: true, text: "Encoste no celular de quem você conhece e compartilhe contatos, WhatsApp e redes." },
        { id: "cartao-google", design: "09-cartao-avaliacao-google", name: "Cartão de avaliação Google", tech: "NFC + QR Code", custom: true, text: "Para a equipe entregar ao cliente no fim do atendimento." },
        { id: "adesivo", design: "10-adesivo-nfc-google", name: "Adesivo NFC de avaliação Google", tech: "NFC + QR Code", text: "Para colar no balcão, na maquininha ou no caixa." },
        { id: "chaveiro", design: "11-chaveiro-nfc", name: "Chaveiro NFC", tech: "NFC", custom: true, text: "Seus contatos e redes no chaveiro: é só aproximar o celular." },
      ],
    },
    useCases: [
      { title: "Mesa de restaurante e cafeteria", text: "O cliente avalia enquanto espera a conta." },
      { title: "Balcão de barbearia e salão", text: "No momento do pagamento, quando a experiência está fresca." },
      { title: "Recepção de clínica e consultório", text: "Discreta, sem precisar pedir verbalmente." },
      { title: "Quarto ou recepção de hotel", text: "Avaliação no check-out ou durante a estadia." },
      { title: "Caixa de loja", text: "Também pode levar ao Instagram ou ao catálogo." },
      { title: "Prestadores de serviço", text: "Uma placa ou chaveiro para levar até o cliente." },
    ],
    purchaseSteps: [
      { title: "Solicitação", text: "Você envia os dados do negócio, a logo e o link de destino." },
      { title: "Arte para aprovação", text: "A Innovai prepara a arte personalizada e envia para você aprovar." },
      { title: "Produção e configuração", text: "A placa é produzida, o NFC é gravado e o QR Code é testado." },
      { title: "Entrega", text: "Você recebe a placa pronta para usar, com orientação de posicionamento." },
    ],
    demoNote:
      "A leitura por aproximação depende de o celular ter NFC e de o recurso estar ativado. Por isso toda placa também traz QR Code, que funciona com a câmera de praticamente qualquer smartphone.",
    faq: [
      { q: "Funciona em qualquer celular?", a: "O NFC funciona em aparelhos compatíveis e com o recurso ativado — a maioria dos smartphones recentes tem. Para os demais, a placa traz um QR Code, que abre o mesmo link pela câmera." },
      { q: "O cliente precisa instalar algum aplicativo?", a: "Não. O link abre no navegador do próprio celular." },
      { q: "Posso usar para outra coisa além do Google?", a: "Sim. O destino pode ser o seu Instagram, cardápio digital, site, WhatsApp ou outra página. A avaliação no Google é o uso mais comum." },
      { q: "A placa garante avaliações positivas?", a: "Não — e nenhuma ferramenta honesta garante. A placa facilita que clientes satisfeitos avaliem; o que eles dizem depende da experiência que você oferece." },
      { q: "Preciso enviar minha logo?", a: "Se quiser a placa com a sua marca, sim. Você pode anexar no formulário ou enviar depois pelo WhatsApp." },
      { q: "Quanto custa?", a: "O valor depende do modelo, da quantidade e da personalização. Envie sua solicitação e a Innovai retorna com o orçamento." },
    ],
    ctas: {
      primary: { label: "Quero minha placa Innovai", href: "#pedido", id: "nfc_pedido" },
      secondary: { label: "Ver os modelos", href: "#modelos", id: "nfc_ver_modelos" },
    },
    whatsapp: {
      label: "Quero uma placa personalizada",
      message: "Olá, Innovai! Vim pelo site e quero uma placa NFC personalizada para o meu negócio.",
    },
    form: {
      kind: "nfc",
      title: "Solicite sua placa personalizada",
      text: "Conte sobre o seu negócio. A Innovai retorna com a proposta de arte e o orçamento.",
    },
    commerce: { purchasable: false },
    seo: {
      title: "Placa NFC para avaliação no Google | Innovai NFC",
      description:
        "Placas personalizadas com NFC e QR Code para seus clientes avaliarem seu negócio no Google com um toque. Para restaurantes, barbearias, clínicas, lojas e mais.",
      keywords: ["placa NFC para avaliação Google", "placa QR Code para empresas", "placa avaliação Google"],
    },
  },

  /* ─────────────────────────── INNOVAI FINANCE ─────────────────────────── */
  // Preços conferidos em innovaifinance.com.br/precos (22/12/2026). Se mudarem lá, atualize aqui.
  {
    slug: "innovai-finance",
    name: "Innovai Finance",
    shortName: "Finance",
    category: "aplicativo",
    status: "disponivel",
    published: true,
    order: 2,
    visual: "finance",
    externalUrl: FINANCE_URL,
    screens: {
      title: "Veja o app por dentro",
      text: "Telas reais do Innovai Finance, com dados de demonstração.",
      items: [
        { src: "/prints/finance/inicio.webp", alt: "Tela inicial do Innovai Finance com saldo disponível estimado", caption: "Quanto você realmente tem disponível no mês." },
        { src: "/prints/finance/nota-fiscal.webp", alt: "Nota fiscal lida pela IA no Innovai Finance, pronta para confirmar", caption: "Fotografe a nota: a IA lê e você só confirma." },
        { src: "/prints/finance/assistente.webp", alt: "Assistente financeiro do Innovai Finance respondendo uma pergunta", caption: "Pergunte em português e receba a conta explicada." },
        { src: "/prints/finance/empresa.webp", alt: "Painel da empresa no Innovai Finance com resultado do mês e contas a pagar", caption: "Na empresa: resultado do mês e contas a pagar." },
      ],
    },
    price: { label: "Grátis ou a partir de R$ 9,90/mês", note: "preço de fundador · 7 dias grátis" },
    tagline: "Seu dinheiro organizado, com inteligência.",
    summary:
      "Aplicativo de gestão financeira para a vida pessoal e para pequenas empresas, com leitura de notas por foto. Teste 7 dias grátis, sem cartão.",
    description:
      "O Innovai Finance reúne contas, cartões, receitas, despesas, contas do mês, planejamento e relatórios em um só lugar. Funciona para finanças pessoais e empresariais, em ambientes separados, e usa inteligência artificial para registrar movimentações por foto, áudio ou texto. Comece grátis ou teste o Premium por 7 dias, sem cartão.",
    problem: "É difícil decidir bem quando você não sabe exatamente para onde o dinheiro está indo.",
    pains: [
      "Falta de controle sobre as despesas do mês.",
      "Dificuldade de acompanhar o saldo real entre contas e cartões.",
      "Faturas, parcelas e contas a pagar espalhadas.",
      "Planejamento que fica só na intenção.",
      "Trabalho manual para registrar cada movimentação.",
    ],
    audience: ["Pessoas e famílias", "Casais", "MEI e autônomos", "Restaurantes", "Barbearias", "Lojas", "Prestadores de serviço"],
    benefits: [
      { icon: "chart", title: "Clareza", text: "Saldo, compromissos e previsão explicados de forma simples." },
      { icon: "camera", title: "Menos digitação", text: "Fotografe a nota, mande um áudio ou escreva uma frase: o app sugere o lançamento." },
      { icon: "target", title: "Planejamento real", text: "Orçamento com alertas, metas e as contas do mês em uma tela." },
      { icon: "building", title: "Pessoal e empresa", text: "Ambientes separados no mesmo aplicativo." },
    ],
    features: [
      { icon: "layout", title: "Dashboard financeiro", text: "Saldo, compromissos e previsão em uma tela." },
      { icon: "wallet", title: "Receitas, despesas e contas", text: "Categorias, transferências, recorrências e ajustes auditáveis." },
      { icon: "card", title: "Cartões de crédito", text: "Faturas, parcelamentos, limite comprometido e pagamento." },
      { icon: "list", title: "Contas do mês", text: "Todos os vencimentos do mês em uma lista, com as já pagas separadas." },
      { icon: "target", title: "Planejamento e metas", text: "Orçamento por categoria com alertas, metas e plano para dívidas." },
      { icon: "camera", title: "Caixa de Entrada com IA", text: "Foto de nota fiscal, comprovante, áudio ou texto viram lançamentos para você confirmar." },
      { icon: "file", title: "Relatórios e extratos", text: "Relatórios por período e importação de extratos bancários com conciliação." },
      { icon: "sparkles", title: "Inteligência Innovai", text: "Insights, resumos e um assistente que responde com base nos seus números." },
      { icon: "building", title: "Gestão empresarial", text: "Contas a pagar e receber, fluxo de caixa, fechamento de caixa, clientes e fornecedores." },
      { icon: "users", title: "Compartilhamento", text: "Use em família ou com a equipe, com perfis de permissão." },
      { icon: "lock", title: "Segurança e LGPD", text: "Dados isolados por ambiente, documentos em armazenamento privado e exclusão de conta quando quiser." },
      { icon: "smartphone", title: "Instalável no celular", text: "Funciona no navegador, pode ser instalado como aplicativo e tem guia com vídeos." },
    ],
    stepsTitle: "Do cadastro à decisão",
    steps: [
      { title: "Crie sua conta grátis", text: "Em minutos, sem cartão de crédito." },
      { title: "Registre do jeito mais fácil", text: "Digitando, por áudio ou com a foto da nota." },
      { title: "Confirme as sugestões", text: "A IA sugere; nada é gravado sem a sua confirmação." },
      { title: "Acompanhe e planeje", text: "Painel, contas do mês e relatórios mostram o caminho." },
    ],
    demoNote: "Valores e telas desta página são ilustrativos.",
    faq: [
      { q: "Quanto custa?", a: "Há um plano gratuito para sempre. O Premium pessoal custa R$ 9,90/mês no preço de fundador (R$ 14,90 no preço normal) e os planos para empresas começam em R$ 29,90/mês. Também há opção anual, em até 12x no cartão." },
      { q: "Posso testar antes de pagar?", a: "Sim. Você testa os recursos pagos por 7 dias, sem cadastrar cartão. Depois escolhe se quer assinar ou continuar no plano grátis." },
      { q: "Como pago?", a: "Com Pix ou cartão, pelo Mercado Pago. Não há renovação automática: você renova quando quiser." },
      { q: "E se eu não gostar?", a: "Você pode pedir reembolso em até 7 dias após o pagamento. Se o plano vencer, seus dados não são apagados: o app volta ao plano grátis." },
      { q: "Serve para pessoa física e para empresa?", a: "Sim. Você pode ter um ambiente pessoal e um empresarial, com dados totalmente separados." },
      { q: "A inteligência artificial grava dados sozinha?", a: "Não. A IA interpreta e sugere; os lançamentos só são salvos depois que você confirma. Os cálculos financeiros seguem regras fixas e testadas." },
      { q: "Ele se conecta ao meu banco?", a: "Ainda não há conexão automática com bancos. Você registra por foto, áudio ou texto e pode importar extratos para conciliar." },
    ],
    plans: {
      title: "Planos",
      heading: "Comece grátis. Assine quando fizer sentido.",
      note: "Preço de Fundador: valor especial travado enquanto você mantiver o plano, por tempo limitado. Teste 7 dias grátis, sem cartão. Pix ou cartão, sem renovação automática.",
      items: [
        { group: "Para você", name: "Pessoal Gratuito", audience: "Para começar a organizar suas finanças.", price: "R$ 0", highlights: ["Lançamentos, categorias e painel", "Planejamento e orçamento do mês", "Até 3 contas e 2 metas"], cta: { label: "Começar grátis", href: `${FINANCE_URL}/cadastro`, id: "finance_plano_gratis", external: true } },
        { group: "Para você", name: "Pessoal Premium", audience: "IA, cartões, relatórios e contas ilimitadas.", price: "R$ 9,90", period: "/mês", oldPrice: "R$ 14,90", priceNote: "ou R$ 99,00/ano, em até 12x", highlights: ["Contas e metas sem limite", "Caixa de Entrada com IA: foto, áudio e texto", "Cartões, faturas e parcelas", "Relatórios avançados e extratos", "Compartilhar com a família"], featured: true, cta: { label: "Testar 7 dias grátis", href: `${FINANCE_URL}/cadastro`, id: "finance_plano_premium", external: true } },
        { group: "Para empresas", name: "Empresas Inicial", audience: "Para MEI e autônomos.", price: "R$ 29,90", period: "/mês", oldPrice: "R$ 39,90", priceNote: "ou R$ 299,00/ano, em até 12x", highlights: ["Contas a pagar e a receber", "Fluxo de caixa", "Contas do mês da empresa", "Até 2 usuários"], cta: { label: "Testar 7 dias grátis", href: `${FINANCE_URL}/cadastro`, id: "finance_plano_empresas_inicial", external: true } },
        { group: "Para empresas", name: "Empresas Profissional", audience: "Para pequenas empresas com equipe.", price: "R$ 59,90", period: "/mês", oldPrice: "R$ 79,90", priceNote: "ou R$ 599,00/ano, em até 12x", highlights: ["Tudo do Inicial", "Caixa de Entrada com IA", "Projeções e relatórios avançados", "Fechamento de caixa e documentos", "Até 10 usuários"], featured: true, cta: { label: "Testar 7 dias grátis", href: `${FINANCE_URL}/cadastro`, id: "finance_plano_empresas_pro", external: true } },
      ],
      link: { label: "Ver detalhes na página de preços", href: `${FINANCE_URL}/precos`, id: "finance_precos", external: true },
    },
    ctas: {
      primary: { label: "Testar 7 dias grátis", href: `${FINANCE_URL}/cadastro`, id: "finance_cadastro", external: true },
      secondary: { label: "Ver planos e preços", href: "#planos", id: "finance_ver_planos" },
    },
    whatsapp: {
      label: "Tirar dúvidas no WhatsApp",
      message: "Olá, Innovai! Vim pelo site e tenho dúvidas sobre o Innovai Finance.",
    },
    seo: {
      title: "Innovai Finance | Aplicativo de controle financeiro com IA, a partir de R$ 0",
      description:
        "Controle financeiro pessoal e empresarial com IA: contas, cartões, contas do mês, metas e leitura de notas por foto. Plano grátis e Premium com 7 dias de teste.",
      keywords: ["aplicativo de controle financeiro", "gestão financeira com inteligência artificial", "controle financeiro empresa"],
    },
  },

  /* ─────────────────────────── FILA VIRTUAL ────────────────────────────── */
  {
    slug: "fila-virtual",
    name: "Innovai Fila Virtual",
    shortName: "Fila Virtual",
    category: "aplicativo",
    status: "disponivel",
    published: true,
    order: 3,
    visual: "fila",
    externalUrl: FILA_URL,
    screens: {
      title: "Veja o sistema por dentro",
      text: "Telas reais da Fila Virtual, com dados de demonstração.",
      items: [
        { src: "/prints/fila/fila-ao-vivo.webp", frame: "browser", w: 2000, h: 1571, alt: "Painel da recepção da Fila Virtual com a fila ao vivo", caption: "Fila ao vivo: chame a próxima senha, veja quem está a caminho e quem aguarda." },
        { src: "/prints/fila/visao-geral.webp", frame: "tablet", w: 1179, h: 1979, alt: "Visão geral da loja na Fila Virtual com números do dia", caption: "Visão geral: quantos aguardam, espera média e movimento da semana." },
        { src: "/prints/fila/cliente-aguardando.webp", w: 1159, h: 2000, alt: "Celular do cliente na Fila Virtual mostrando a senha, a posição e a previsão", caption: "No celular do cliente: senha, posição e previsão, atualizando sozinho." },
        { src: "/prints/fila/cliente-chamado.webp", w: 1179, h: 1878, alt: "Celular do cliente na Fila Virtual avisando que é a vez dele", caption: "Quando chega a vez, o celular avisa e mostra o tempo para chegar." },
      ],
    },
    tagline: "Sua fila organizada. Seu cliente livre para esperar onde quiser.",
    summary:
      "Sistema de fila virtual: o cliente entra pelo QR Code, acompanha a posição no celular e é avisado quando chega a vez.",
    description:
      "A Fila Virtual substitui a prancheta e o aglomerado na porta. O cliente escaneia um QR Code, entra na fila pelo celular — sem instalar nada — e acompanha sua posição em tempo real. O estabelecimento chama, organiza e mede o atendimento por um painel simples.",
    problem: "Filas presenciais geram desorganização, desistência e uma primeira impressão ruim.",
    pains: [
      "Clientes amontoados na entrada ou desistindo da espera.",
      "Lista em papel, nomes ilegíveis e gente furando a fila.",
      "Equipe interrompida o tempo todo com \"falta muito?\".",
      "Nenhum dado sobre tempo de espera e movimento.",
    ],
    audience: ["Restaurantes", "Pizzarias e bares", "Barbearias", "Clínicas", "Eventos", "Serviços presenciais"],
    benefits: [
      { icon: "clock", title: "Espera tranquila", text: "O cliente acompanha a posição e não precisa ficar na porta." },
      { icon: "list", title: "Ordem garantida", text: "Senhas em sequência, chamadas pelo painel." },
      { icon: "chart", title: "Dados do atendimento", text: "Relatórios de movimento e tempo de espera." },
      { icon: "smartphone", title: "Sem aplicativo", text: "Entrada pelo QR Code, direto no navegador." },
    ],
    features: [
      { icon: "qr", title: "Entrada por QR Code", text: "Cartaz com QR Code pronto para imprimir." },
      { icon: "smartphone", title: "Acompanhamento em tempo real", text: "Senha e posição na fila na tela do cliente." },
      { icon: "bell", title: "Avisos no celular", text: "Notificação quando a vez está chegando (com permissão do cliente)." },
      { icon: "list", title: "Painel de atendimento", text: "Chame, pule ou finalize senhas; cadastro manual para quem não usa celular." },
      { icon: "tv", title: "Modo TV", text: "Tela para exibir as senhas chamadas no salão." },
      { icon: "repeat", title: "Múltiplas filas", text: "Separe por tipo de atendimento ou setor." },
      { icon: "users", title: "Equipe", text: "Convide atendentes para operar o painel." },
      { icon: "chart", title: "Relatórios", text: "Movimento por período para planejar a equipe." },
    ],
    stepsTitle: "Como funciona",
    steps: [
      { title: "O cliente entra na fila", text: "Escaneia o QR Code e informa os dados pedidos." },
      { title: "Recebe sua senha e posição", text: "Tudo aparece na tela do celular." },
      { title: "Acompanha o atendimento", text: "A posição atualiza sozinha enquanto ele espera onde quiser." },
      { title: "O estabelecimento chama", text: "A equipe organiza as chamadas pelo painel ou pela TV." },
      { title: "O cliente é atendido", text: "Sem aglomeração, sem papel, sem confusão." },
    ],
    useCases: [
      { title: "Restaurantes e pizzarias", text: "Espera por mesa sem aglomeração na porta." },
      { title: "Barbearias e salões", text: "Cliente aguarda por perto e volta na hora certa." },
      { title: "Clínicas", text: "Recepção organizada e sala de espera mais tranquila." },
      { title: "Eventos", text: "Filas de atendimento, credenciamento ou atrações." },
    ],
    demoNote: "Telas ilustrativas. Os avisos no celular dependem da permissão de notificações do cliente.",
    faq: [
      { q: "O cliente precisa baixar um aplicativo?", a: "Não. Ele escaneia o QR Code e usa a fila pelo navegador do celular." },
      { q: "E quem não tem celular?", a: "A equipe pode cadastrar a pessoa manualmente pelo painel." },
      { q: "Funciona para mais de um tipo de atendimento?", a: "Sim. É possível criar mais de uma fila no mesmo estabelecimento." },
      { q: "Consigo mostrar as senhas em uma TV?", a: "Sim. O sistema tem um modo TV para exibir as chamadas no ambiente." },
      { q: "Quanto custa?", a: "A Fila Virtual é vendida por assinatura mensal. Solicite uma demonstração para conhecer os planos adequados ao seu estabelecimento." },
    ],
    ctas: {
      primary: { label: "Solicite uma demonstração", href: "#pedido", id: "fila_demo" },
      secondary: { label: "Conhecer o aplicativo", href: FILA_URL, id: "fila_app", external: true },
    },
    whatsapp: {
      label: "Quero uma demonstração",
      message: "Olá, Innovai! Vim pelo site e quero uma demonstração da Fila Virtual para o meu estabelecimento.",
    },
    form: {
      kind: "fila",
      title: "Quero usar no meu estabelecimento",
      text: "Conte sobre o seu atendimento. A Innovai agenda uma demonstração com você.",
    },
    seo: {
      title: "Sistema de fila virtual por QR Code | Innovai Fila Virtual",
      description:
        "Sistema de fila virtual para restaurantes, barbearias, clínicas e eventos. Cliente entra pelo QR Code, acompanha a posição no celular e é avisado na hora certa.",
      keywords: ["sistema de fila virtual", "fila virtual QR Code", "fila de espera restaurante"],
    },
  },

  /* ─────────────────────── AUTOMAÇÃO E PROJETOS ────────────────────────── */
  {
    slug: "automacao-e-projetos",
    name: "Innovai Automação e Projetos",
    shortName: "Projetos",
    category: "servico",
    status: "disponivel",
    published: true,
    order: 4,
    visual: "projetos",
    icon: "workflow",
    href: "/projetos",
    tagline: "Tem um problema que podemos resolver?",
    summary:
      "Aplicativos, sistemas internos, dashboards, automações e IA desenvolvidos sob medida para a sua operação.",
    description:
      "Além dos produtos próprios, a Innovai desenvolve soluções sob demanda. Cada projeto começa pelo problema: entendemos o processo, avaliamos a viabilidade e propomos o caminho mais simples que funciona.",
    problem: "Processos manuais, planilhas soltas e sistemas que não conversam entre si.",
    pains: [
      "Tarefas repetitivas consumindo horas da equipe.",
      "Informações espalhadas em planilhas e mensagens.",
      "Falta de visão clara dos números da operação.",
      "Sistemas que não se integram.",
    ],
    audience: ["Pequenas e médias empresas", "Operações e logística", "Comércio e serviços", "Profissionais autônomos"],
    benefits: [
      { icon: "workflow", title: "Menos trabalho manual", text: "Automação das etapas repetitivas." },
      { icon: "chart", title: "Decisão com dados", text: "Dashboards com os números que importam." },
      { icon: "plug", title: "Tudo conectado", text: "Integrações entre ferramentas que você já usa." },
      { icon: "code", title: "Feito para você", text: "Solução desenhada para o seu processo." },
    ],
    features: [
      { icon: "smartphone", title: "Aplicativos", text: "Web e mobile para clientes ou equipe." },
      { icon: "layout", title: "Dashboards", text: "Indicadores e relatórios em tempo real." },
      { icon: "building", title: "Sistemas internos", text: "Gestão, cadastros, controles e permissões." },
      { icon: "workflow", title: "Automação de processos", text: "Fluxos que eliminam retrabalho." },
      { icon: "bot", title: "Inteligência artificial", text: "Leitura de documentos, classificação e assistentes." },
      { icon: "plug", title: "Integrações", text: "APIs, planilhas, e-mail e sistemas existentes." },
      { icon: "truck", title: "Logística", text: "Controle de entregas, estoques e operações." },
      { icon: "store", title: "Sites", text: "Sites e páginas comerciais com foco em conversão." },
    ],
    stepsTitle: "Como um projeto acontece",
    steps: [
      { title: "Conversa inicial", text: "Você conta o problema e como o processo funciona hoje." },
      { title: "Avaliação", text: "Analisamos viabilidade, prioridades e o caminho mais simples." },
      { title: "Proposta", text: "Escopo, etapas, prazo e investimento claros, antes de começar." },
      { title: "Desenvolvimento e entrega", text: "Entregas por etapas, com testes e acompanhamento." },
    ],
    faq: [
      { q: "Vocês fazem qualquer tipo de sistema?", a: "Avaliamos cada caso. Se o projeto não for viável ou houver uma alternativa mais simples (inclusive uma ferramenta pronta), diremos isso com transparência." },
      { q: "Quanto custa um projeto?", a: "Depende do escopo. Após entender o problema, enviamos uma proposta com etapas e investimento." },
      { q: "Qual o prazo?", a: "Definido na proposta, de acordo com a complexidade. Preferimos entregar por etapas, para você usar o quanto antes." },
    ],
    ctas: {
      primary: { label: "Solicite um projeto", href: "/projetos#pedido", id: "projetos_pedido" },
      secondary: { label: "Ver o que desenvolvemos", href: "/projetos#servicos", id: "projetos_servicos" },
    },
    whatsapp: {
      label: "Quero desenvolver uma solução",
      message: "Olá, Innovai! Vim pelo site e quero conversar sobre o desenvolvimento de uma solução para o meu negócio.",
    },
    form: {
      kind: "projeto",
      title: "Conte o seu desafio",
      text: "Quanto mais contexto, melhor a avaliação. Retornamos com os próximos passos.",
    },
    seo: {
      title: "Desenvolvimento de sistemas personalizados e automação para empresas | Innovai",
      description:
        "Aplicativos, dashboards, sistemas internos, integrações, automação de processos e inteligência artificial sob medida para empresas.",
      keywords: ["desenvolvimento de sistemas personalizados", "automação para empresas", "dashboards para empresas"],
    },
  },
];

/* ─────────────────────────── Consultas ─────────────────────────── */

export const allProducts = products;

export function getPublishedProducts(): Product[] {
  return products.filter((p) => p.published).sort((a, b) => a.order - b.order);
}

export function getProduct(slug: string): Product | undefined {
  return getPublishedProducts().find((p) => p.slug === slug);
}

/** Caminho da página do produto (respeita páginas próprias, como /projetos). */
export function productPath(p: Product): string {
  return p.href ?? `/solucoes/${p.slug}`;
}
