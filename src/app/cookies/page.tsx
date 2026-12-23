import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { LegalDoc, PrivacyChannels } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Política de cookies | Innovai Soluções",
  description: "Quais cookies e tecnologias parecidas o site da Innovai usa.",
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Cookies" title="Política de cookies" text="Resumo: este site não usa cookies de rastreamento, de publicidade nem pixels de redes sociais." />
      <LegalDoc>
        <section>
          <h2>1. O que são cookies</h2>
          <p>Cookies são pequenos arquivos que um site grava no seu navegador. Tecnologias parecidas, como o armazenamento local do navegador, funcionam de forma semelhante. Seguimos o Guia Orientativo sobre Cookies da ANPD.</p>
        </section>
        <section>
          <h2>2. O que este site usa</h2>
          <ul>
            <li><strong>Cookies:</strong> nenhum. O site não grava cookies no seu navegador.</li>
            <li><strong>Armazenamento local (estritamente necessário):</strong>
              <ul>
                <li><code>innovai-aviso-cookies</code>: lembra que você já viu o aviso desta política, para não mostrá-lo de novo. Não identifica você e não é enviada para ninguém.</li>
                <li><code>mcb_user_data</code> e <code>mcb_ad_first_expand_seen_v1_…</code>: gravadas pelo chat da Nina (MyChatBot) para manter a sua conversa aberta entre uma página e outra e lembrar se a janela já foi aberta. Servem só para o chat funcionar; não são usadas para publicidade nem para rastrear você em outros sites.</li>
              </ul>
            </li>
            <li><strong>Publicidade, pixels e rastreadores de terceiros:</strong> nenhum.</li>
          </ul>
          <p>Por isso não pedimos consentimento: o que usamos é estritamente necessário para o funcionamento do site.</p>
        </section>
        <section>
          <h2>3. Sites e aplicativos externos</h2>
          <p>O chat da Nina é carregado do MyChatBot, que recebe o que você escrever nele (veja a <a href="/privacidade">política de privacidade</a>). Ao clicar em botões do WhatsApp, Instagram ou nos aplicativos Innovai Finance e Fila Virtual, você sai deste site. Esses serviços têm políticas de cookies próprias.</p>
        </section>
        <section>
          <h2>4. Se isso mudar</h2>
          <p>Se um dia adotarmos ferramentas de medição ou marketing que usem cookies, elas só serão ativadas depois do seu consentimento, com opção de recusar e de mudar de ideia a qualquer momento, e esta página será atualizada.</p>
        </section>
        <section>
          <h2>5. Como apagar</h2>
          <p>Você pode apagar o armazenamento local e os cookies a qualquer momento nas configurações do seu navegador.</p>
        </section>
        <section>
          <h2>6. Dúvidas</h2>
          <PrivacyChannels />
          <p>Veja também a <a href="/privacidade">política de privacidade</a>.</p>
        </section>
      </LegalDoc>
    </>
  );
}
