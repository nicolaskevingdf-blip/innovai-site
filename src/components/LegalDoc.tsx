import type { ReactNode } from "react";
import { legal } from "@/config/legal";
import { site } from "@/config/site";
import { whatsappHref } from "@/lib/contact";

/** Corpo padrão das páginas legais. */
export function LegalDoc({ children }: { children: ReactNode }) {
  return (
    <article className="container-x max-w-3xl space-y-9 py-16 leading-relaxed text-mute [&_a]:text-lime [&_a]:underline [&_a]:underline-offset-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white [&_li]:mt-1.5 [&_p]:mt-2 [&_strong]:text-white [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
      {children}
      <p className="border-t border-line pt-6 text-sm text-dim">Última atualização: {legal.updatedAt}.</p>
    </article>
  );
}

/** Identificação do controlador / fornecedor, com o que estiver preenchido. */
export function CompanyId() {
  return (
    <ul>
      <li><strong>{legal.legalName || site.name}</strong>{legal.legalName ? ` (nome fantasia: ${site.name})` : ""}</li>
      {legal.cnpj && <li>CNPJ: {legal.cnpj}</li>}
      {legal.address && <li>Endereço: {legal.address}</li>}
    </ul>
  );
}

/** Canais para o titular exercer direitos. */
export function PrivacyChannels() {
  const wa = whatsappHref("Olá, Innovai! Quero fazer um pedido sobre os meus dados pessoais (LGPD).", "privacidade");
  return (
    <ul>
      {legal.privacyEmail && <li>E-mail: <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a></li>}
      {wa && <li>WhatsApp: <a href={wa} target="_blank" rel="noopener noreferrer">fale com a Innovai</a> (escreva “LGPD” na mensagem)</li>}
      <li>Formulário: <a href="/contato">página de contato</a>, assunto “Privacidade e dados pessoais (LGPD)”</li>
    </ul>
  );
}
