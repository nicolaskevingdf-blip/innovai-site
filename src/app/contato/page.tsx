import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { getPublishedProducts } from "@/config/products";
import { whatsappHref } from "@/lib/contact";
import { Instagram } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { LeadForm } from "@/components/LeadForm";
import { ContactButton } from "@/components/ContactButton";
import { PageHero, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contato | Fale com a Innovai Soluções",
  description: "Fale com a Innovai pelo WhatsApp, Instagram ou formulário. Orçamentos de placas NFC, demonstrações, planos e projetos personalizados.",
  alternates: { canonical: "/contato" },
};

export default function Page() {
  const wa = whatsappHref("Olá, Innovai! Vim pelo site e gostaria de conversar.", "contato");
  const products = getPublishedProducts();
  const channels = [
    wa && { icon: MessageCircle, title: "WhatsApp", text: "Canal comercial principal. Resposta em horário comercial.", href: wa, cta: "Conversar no WhatsApp", track: "whatsapp_click" },
    { icon: Instagram, title: "Instagram", text: `Acompanhe novidades e envie uma mensagem em ${site.contact.instagram.handle}.`, href: site.contact.instagram.url, cta: "Abrir Instagram", track: "instagram_click" },
    site.contact.email && { icon: Mail, title: "E-mail", text: site.contact.email, href: `mailto:${site.contact.email}`, cta: "Enviar e-mail", track: "email_click" },
  ].filter(Boolean) as { icon: typeof Mail; title: string; text: string; href: string; cta: string; track: string }[];

  return (
    <>
      <PageHero
        eyebrow="Central de contato"
        title={<>Vamos conversar sobre <span className="text-lime">o que você precisa.</span></>}
        text="Escolha o canal que preferir. Se o assunto for um produto específico, use o atalho — a mensagem já chega identificada."
      />

      <section className="container-x py-16 sm:py-20" aria-labelledby="canais">
        <h2 id="canais" className="sr-only">Canais de atendimento</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {channels.map(({ icon: I, title, text, href, cta, track }) => (
            <li key={title} className="card flex flex-col p-6">
              <I className="size-6 text-lime" aria-hidden />
              <p className="mt-5 text-lg font-semibold text-white">{title}</p>
              <p className="mt-1.5 flex-1 break-words text-sm leading-relaxed text-mute">{text}</p>
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" data-track={track} data-track-label="contato" className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-line-strong text-sm font-semibold text-white transition-colors hover:border-lime hover:text-lime">
                {cta}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <p className="eyebrow">Atalhos por assunto</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {products.map((p) => (
              <ContactButton key={p.slug} label={p.whatsapp.label} message={p.whatsapp.message} origin={`contato_${p.slug}`} assunto={p.name} />
            ))}
          </div>
        </div>
      </section>

      <section id="formulario" className="border-t border-line bg-ink-2" aria-labelledby="form-titulo">
        <div className="container-x grid grid-cols-1 gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <SectionHeader id="form-titulo" eyebrow="Formulário" title="Envie uma mensagem" text="Responderemos pelo WhatsApp ou e-mail informado." />
          <Suspense fallback={<LeadForm kind="contato" origin="contato" />}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
