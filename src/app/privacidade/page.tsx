import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { CompanyId, LegalDoc, PrivacyChannels } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Política de privacidade | Innovai Soluções",
  description: "Como a Innovai trata dados pessoais neste site, conforme a LGPD (Lei 13.709/2018).",
  alternates: { canonical: "/privacidade" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Privacidade" title="Política de privacidade" text="Quais dados este site recebe, para que servem, com quem são compartilhados e como você controla tudo isso, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018)." />
      <LegalDoc>
        <section>
          <h2>1. Quem é o responsável pelos seus dados</h2>
          <p>O controlador dos dados pessoais tratados neste site é:</p>
          <CompanyId />
          <p>Esta política vale para o site da Innovai Soluções. O Innovai Finance e a Fila Virtual são aplicativos com políticas próprias, disponíveis dentro de cada um deles.</p>
        </section>

        <section>
          <h2>2. Quais dados recebemos</h2>
          <ul>
            <li><strong>O que você digita nos formulários:</strong> nome, WhatsApp, e-mail, empresa, segmento, cidade ou detalhes do pedido (modelo, quantidade, link de destino, prazo, orçamento estimado, mensagem) e, se você enviar, o arquivo da sua logo.</li>
            <li><strong>Dados técnicos de acesso:</strong> endereço IP, data e hora, página acessada e tipo de navegador, registrados pelo provedor de hospedagem para funcionamento e segurança do site.</li>
            <li><strong>Conversas no WhatsApp ou Instagram:</strong> quando você clica nesses botões, a conversa acontece nesses aplicativos, sob as políticas da Meta, e recebemos o que você nos escrever.</li>
            <li><strong>Conversas com a Nina, nossa assistente virtual:</strong> o que você escrever no chat do site (e os dados que decidir informar, como nome, cidade ou detalhes do pedido) é respondido por inteligência artificial e fica registrado para que a equipe Innovai possa continuar o atendimento.</li>
          </ul>
          <p>O site <strong>não usa cookies de rastreamento ou de publicidade</strong> e não tem pixels de redes sociais. Veja a <a href="/cookies">política de cookies</a>.</p>
        </section>

        <section>
          <h2>3. Para que usamos e com qual base legal</h2>
          <ul>
            <li><strong>Responder ao seu contato (inclusive pelo chat da Nina), preparar orçamento, arte e pedido:</strong> procedimentos preliminares e execução de contrato a seu pedido (art. 7º, V, da LGPD).</li>
            <li><strong>Segurança do site e prevenção de abuso</strong> (por exemplo, limitar envios repetidos do mesmo IP): legítimo interesse (art. 7º, IX).</li>
            <li><strong>Guardar registros de acesso:</strong> cumprimento de obrigação legal do Marco Civil da Internet (art. 7º, II, da LGPD e art. 15 da Lei 12.965/2014).</li>
            <li><strong>Guardar dados de quem virou cliente</strong> pelo prazo exigido em lei (fiscal e consumidor): obrigação legal e exercício regular de direitos (art. 7º, II e VI).</li>
          </ul>
          <p>A Nina responde dúvidas e coleta dados para orçamento, mas não toma decisões que afetem seus direitos: preço final, pedidos e qualquer exceção são sempre tratados por uma pessoa da Innovai. Não usamos seus dados para decisões automatizadas, não vendemos e não repassamos para marketing de terceiros. Só enviamos mensagens sobre o assunto que você pediu.</p>
        </section>

        <section>
          <h2>4. Com quem compartilhamos</h2>
          <p>Apenas com fornecedores que operam o site em nosso nome (operadores), na medida do necessário:</p>
          <ul>
            <li><strong>Vercel Inc.</strong>: hospedagem do site e registros técnicos de acesso.</li>
            <li><strong>Resend</strong>: envio, para a nossa caixa de e-mail, do que você preenche nos formulários.</li>
            <li><strong>Google (Gmail)</strong>: caixa de e-mail onde recebemos e respondemos os pedidos.</li>
            <li><strong>Meta (WhatsApp e Instagram)</strong>: somente se você escolher falar conosco por esses canais.</li>
            <li><strong>MyChatBot</strong> e seus fornecedores de inteligência artificial: funcionamento do chat da Nina no site, somente se você usar o chat.</li>
          </ul>
          <p>Também podemos fornecer dados a autoridades quando houver ordem judicial ou obrigação legal.</p>
        </section>

        <section>
          <h2>5. Transferência para fora do Brasil</h2>
          <p>Os fornecedores acima mantêm servidores fora do Brasil, principalmente nos Estados Unidos. A transferência acontece porque é necessária para atender ao seu pedido (art. 33, IX, da LGPD), e escolhemos fornecedores que adotam medidas de segurança e compromissos contratuais de proteção de dados.</p>
        </section>

        <section>
          <h2>6. Por quanto tempo guardamos</h2>
          <ul>
            <li><strong>Contatos e orçamentos que não viraram pedido:</strong> até 12 meses depois do último contato, e então são apagados.</li>
            <li><strong>Dados de clientes:</strong> pelo tempo do relacionamento e, depois, pelos prazos legais (por exemplo, 5 anos para fins fiscais e de defesa do consumidor).</li>
            <li><strong>Conversas no chat da Nina:</strong> pelo mesmo prazo dos contatos (até 12 meses sem pedido) ou dos dados de clientes, conforme o caso.</li>
            <li><strong>Registros de acesso ao site:</strong> pelo prazo do provedor de hospedagem, respeitado o mínimo de 6 meses do Marco Civil da Internet quando aplicável.</li>
          </ul>
        </section>

        <section>
          <h2>7. Seus direitos</h2>
          <p>A qualquer momento, e sem custo, você pode pedir (art. 18 da LGPD):</p>
          <ul>
            <li>confirmação de que tratamos seus dados e acesso a eles;</li>
            <li>correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;</li>
            <li>portabilidade a outro fornecedor;</li>
            <li>eliminação dos dados tratados com o seu consentimento e informação sobre a possibilidade de não consentir;</li>
            <li>informação sobre com quem compartilhamos;</li>
            <li>revogação do consentimento, quando ele for a base legal;</li>
            <li>oposição a tratamento feito com base no legítimo interesse.</li>
          </ul>
          <p>Respondemos em até 15 dias. Se não ficar satisfeito, você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD), em <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">gov.br/anpd</a>.</p>
        </section>

        <section>
          <h2>8. Como falar conosco sobre privacidade</h2>
          <p>Os pedidos sobre dados pessoais são atendidos diretamente pela Innovai, pelos canais abaixo. Como agente de tratamento de pequeno porte, a Innovai está dispensada de indicar um encarregado (Resolução CD/ANPD nº 2/2022), mas mantém este canal para atender você:</p>
          <PrivacyChannels />
        </section>

        <section>
          <h2>9. Segurança</h2>
          <p>O site usa conexão criptografada (HTTPS), cabeçalhos de segurança, validação dos formulários, proteção contra envios automáticos e acesso restrito às caixas de e-mail que recebem os pedidos. Se acontecer um incidente de segurança que possa trazer risco ou dano relevante, comunicaremos você e a ANPD, como manda a lei.</p>
        </section>

        <section>
          <h2>10. Crianças e adolescentes</h2>
          <p>O site é voltado a empresas e adultos. Não coletamos de propósito dados de menores de 18 anos. Se você souber de algum envio feito por menor, fale conosco para apagarmos.</p>
        </section>

        <section>
          <h2>11. Mudanças nesta política</h2>
          <p>Podemos atualizar esta política para refletir mudanças no site ou na lei. A data da última atualização fica no fim da página. Mudanças importantes serão destacadas no site.</p>
        </section>
      </LegalDoc>
    </>
  );
}
