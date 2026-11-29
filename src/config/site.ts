/**
 * CONFIGURAÇÃO CENTRAL DA INNOVAI SOLUÇÕES
 * ----------------------------------------------------------------------------
 * Todos os dados de contato, redes e domínio ficam aqui ou em variáveis de
 * ambiente (.env.local / painel da Vercel). Nada de telefone ou e-mail
 * inventado: enquanto um campo estiver vazio, o site esconde o botão
 * correspondente e usa o próximo canal disponível.
 */

const env = (v: string | undefined) => (v ?? "").trim();

export const site = {
  name: "Innovai Soluções",
  shortName: "Innovai",
  tagline: "Soluções digitais e automação",
  slogan: "Inovar é facilitar.",
  description:
    "A Innovai cria soluções digitais, produtos inteligentes e automações que ajudam pessoas e empresas a trabalhar melhor, organizar processos e crescer.",
  /** Domínio definitivo: defina NEXT_PUBLIC_SITE_URL quando estiver registrado. */
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",

  contact: {
    /** Apenas dígitos, com 55 + DDD. Vazio = botões de WhatsApp levam ao formulário de contato. */
    whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    instagram: {
      handle: "@innovai.solucoes",
      url: "https://www.instagram.com/innovai.solucoes/",
    },
  },

  analytics: {
    /** "vercel" = Vercel Web Analytics (sem cookies). Vazio = desligado. */
    provider: env(process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER) as "" | "vercel",
  },
} as const;

export type NavItem = { label: string; href: string; short?: string };

export const mainNav: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Soluções", href: "/solucoes" },
  { label: "Produtos", href: "/produtos" },
  { label: "Para empresas", href: "/para-empresas" },
  { label: "Projetos personalizados", short: "Projetos", href: "/projetos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];
