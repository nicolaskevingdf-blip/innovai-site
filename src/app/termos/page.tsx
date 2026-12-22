import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { CompanyId, LegalDoc, PrivacyChannels } from "@/components/LegalDoc";

export const metadata: Metadata = {
  title: "Termos de uso | Innovai Soluções",
  description: "Regras de uso do site da Innovai Soluções, orçamentos, produtos personalizados e direitos do consumidor.",
  alternates: { canonical: "/termos" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Termos" title="Termos de uso" text="As regras deste site, explicadas de forma direta. Nada aqui reduz os seus direitos de consumidor." />
      <LegalDoc>
        <section>
          <h2>1. Quem somos</h2>
          <CompanyId />
          <p>Ao usar este site, você concorda com estes termos e com a <a href="/privacidade">política de privacidade</a>.</p>
        </section>

        <section>
          <h2>2. O que é este site</h2>
          <p>O site apresenta as soluções da Innovai: placas, cartões, adesivos e chaveiros NFC, os aplicativos Innovai Finance e Fila Virtual, automações e projetos sob medida. A compra de produtos físicos e projetos é combinada pelo WhatsApp ou pelos formulários, com orçamento por escrito.</p>
          <p>O Innovai Finance e a Fila Virtual têm termos de uso próprios, que valem quando você cria uma conta: <a href="https://innovaifinance.com.br/termos" target="_blank" rel="noopener noreferrer">termos do Innovai Finance</a> e <a href="https://fila-virtual-innovai.vercel.app/termos" target="_blank" rel="noopener noreferrer">termos da Fila Virtual</a>.</p>
        </section>

        <section>
          <h2>3. Preços, imagens e medidas</h2>
          <ul>
            <li>Os preços mostrados no site valem na data em que aparecem e podem mudar. O valor final de produtos físicos e projetos é o do orçamento enviado a você por escrito, com prazo de validade.</li>
            <li>Telas de aplicativos marcadas como “dados de demonstração” são telas reais com dados fictícios. Imagens marcadas como “ilustrativas” representam o produto, que pode ter pequenas diferenças de cor e acabamento.</li>
            <li>As medidas das peças são de referência e são confirmadas no orçamento.</li>
          </ul>
        </section>

        <section>
          <h2>4. Produtos personalizados</h2>
          <ul>
            <li>Você envia a logo e o link de destino. A Innovai prepara a arte e só produz depois da sua aprovação.</li>
            <li>Você garante que tem o direito de usar as marcas, logos e conteúdos que enviar. Não produzimos peças com conteúdo ilegal, ofensivo ou que viole direitos de terceiros.</li>
            <li>O link gravado na peça é testado antes da entrega. Se o destino for uma página sua (perfil, cardápio, site), mantê-la no ar é responsabilidade sua.</li>
          </ul>
        </section>

        <section>
          <h2>5. Direito de arrependimento, troca e garantia</h2>
          <ul>
            <li>Em compras feitas fora de loja física, como pelo WhatsApp ou pelo site, você pode desistir em até 7 dias a contar do recebimento, com devolução dos valores pagos (art. 49 do Código de Defesa do Consumidor).</li>
            <li>Produtos com defeito têm garantia legal de 90 dias para reclamação (art. 26 do CDC), além de qualquer garantia extra informada no orçamento.</li>
            <li>Para exercer esses direitos, fale conosco pelos canais do item 9.</li>
          </ul>
        </section>

        <section>
          <h2>6. Uso permitido</h2>
          <p>Você pode navegar, pedir orçamentos e compartilhar links do site. Não é permitido:</p>
          <ul>
            <li>enviar informações falsas ou de outra pessoa sem autorização;</li>
            <li>tentar invadir, sobrecarregar ou burlar a segurança do site, inclusive com robôs de envio de formulários;</li>
            <li>copiar textos, artes, a marca ou o layout do site para fins comerciais sem autorização.</li>
          </ul>
        </section>

        <section>
          <h2>7. Propriedade intelectual</h2>
          <p>A marca Innovai, a logo, os textos, as artes dos modelos e o código do site pertencem à Innovai e são protegidos pelas Leis 9.279/1996 e 9.610/1998. As marcas de terceiros citadas (Google, Instagram, WhatsApp, Tripadvisor) pertencem aos seus donos e aparecem só para indicar a função de cada peça.</p>
        </section>

        <section>
          <h2>8. Links e serviços de terceiros</h2>
          <p>O site tem links para WhatsApp, Instagram e outros serviços. Eles seguem regras próprias, e a Innovai não controla o seu funcionamento.</p>
        </section>

        <section>
          <h2>9. Contato e reclamações</h2>
          <PrivacyChannels />
        </section>

        <section>
          <h2>10. Lei e foro</h2>
          <p>Estes termos seguem a lei brasileira, em especial o Código de Defesa do Consumidor, o Marco Civil da Internet e a LGPD. Se você for consumidor, pode propor qualquer ação no foro do seu domicílio (art. 101, I, do CDC).</p>
        </section>
      </LegalDoc>
    </>
  );
}
