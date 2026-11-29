import type { Metadata } from "next";
import { site } from "@/config/site";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Política de privacidade | Innovai Soluções",
  description: "Como a Innovai trata os dados enviados pelos formulários do site.",
  alternates: { canonical: "/privacidade" },
};

// Rascunho técnico — revisar com assessoria jurídica antes da publicação definitiva.
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Privacidade" title="Política de privacidade" text="Resumo de como tratamos os dados enviados por este site, em linha com a LGPD (Lei 13.709/2018)." />
      <article className="container-x max-w-3xl space-y-8 py-16 leading-relaxed text-mute [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white">
        <section><h2>Quais dados coletamos</h2><p className="mt-2">Apenas o que você informa nos formulários (como nome, empresa, WhatsApp, e-mail e detalhes do pedido) e, quando enviado, o arquivo da sua logo.</p></section>
        <section><h2>Para que usamos</h2><p className="mt-2">Exclusivamente para responder à sua solicitação, preparar orçamentos e prestar o atendimento pedido. Não vendemos nem compartilhamos seus dados para fins de marketing de terceiros.</p></section>
        <section><h2>Métricas de uso</h2><p className="mt-2">Podemos medir visitas e cliques de forma agregada, sem cookies de rastreamento e sem identificar você pessoalmente. Ferramentas que usem cookies só serão ativadas com o seu consentimento.</p></section>
        <section><h2>Por quanto tempo</h2><p className="mt-2">Pelo tempo necessário ao atendimento e às obrigações legais aplicáveis.</p></section>
        <section><h2>Seus direitos</h2><p className="mt-2">Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelos canais de contato da {site.name}{site.contact.email ? ` ou pelo e-mail ${site.contact.email}` : ""}.</p></section>
      </article>
    </>
  );
}
