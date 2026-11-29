import { site } from "@/config/site";

/**
 * Link de WhatsApp com mensagem pré-preenchida identificando a origem do contato.
 * Retorna null enquanto o número não estiver configurado.
 */
export function whatsappHref(message: string, origin?: string): string | null {
  const n = site.contact.whatsapp;
  if (!n) return null;
  const text = origin ? `${message}\n\n[origem: site/${origin}]` : message;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}

/** Melhor canal disponível: WhatsApp se configurado; senão, o formulário de contato. */
export function bestContactHref(message: string, origin: string, assunto?: string): { href: string; external: boolean; channel: "whatsapp" | "form" } {
  const wa = whatsappHref(message, origin);
  if (wa) return { href: wa, external: true, channel: "whatsapp" };
  const q = assunto ? `?assunto=${encodeURIComponent(assunto)}` : "";
  return { href: `/contato${q}#formulario`, external: false, channel: "form" };
}
