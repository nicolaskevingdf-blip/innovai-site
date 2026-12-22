/**
 * Dados legais da empresa (Decreto 7.962/2013 e LGPD).
 * Preencha pelas variáveis de ambiente na Vercel. Nada é inventado:
 * campo vazio não aparece no site.
 */
const env = (v: string | undefined) => (v ?? "").trim();

export const legal = {
  /** Razão social, como no cartão CNPJ. */
  legalName: env(process.env.NEXT_PUBLIC_LEGAL_NAME),
  cnpj: env(process.env.NEXT_PUBLIC_CNPJ),
  /** Endereço completo (rua, número, cidade/UF, CEP). */
  address: env(process.env.NEXT_PUBLIC_ADDRESS),
  /** E-mail para pedidos de privacidade (titular de dados). */
  privacyEmail: env(process.env.NEXT_PUBLIC_PRIVACY_EMAIL) || env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Data da última revisão dos documentos legais. */
  updatedAt: "22 de dezembro de 2026",
};
