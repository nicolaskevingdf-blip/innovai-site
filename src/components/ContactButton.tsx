import { MessageCircle } from "lucide-react";
import { bestContactHref } from "@/lib/contact";

/**
 * Botão contextual de contato: abre o WhatsApp com mensagem pré-preenchida
 * identificando o produto. Sem número configurado, leva ao formulário de contato.
 */
export function ContactButton({
  label, message, origin, assunto, variant = "secondary", className = "",
}: { label: string; message: string; origin: string; assunto?: string; variant?: "primary" | "secondary" | "link"; className?: string }) {
  const c = bestContactHref(message, origin, assunto);
  const look = {
    primary: "min-h-11 py-2 text-center rounded-full px-5 bg-lime text-black hover:bg-lime-soft",
    secondary: "min-h-11 py-2 text-center rounded-full px-5 border border-line-strong bg-white/[0.03] text-white hover:border-lime/50",
    link: "text-mute hover:text-lime",
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${look} ${className}`;
  return (
    <a
      href={c.href}
      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-track={c.channel === "whatsapp" ? "whatsapp_click" : "cta_click"}
      data-track-label={label}
      data-track-product={origin}
      className={cls}
    >
      <MessageCircle className={`size-4 ${variant === "primary" ? "" : "text-lime"}`} aria-hidden />
      {label}
    </a>
  );
}
