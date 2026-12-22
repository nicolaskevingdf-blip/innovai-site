import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { Instagram } from "./BrandIcons";
import { site } from "@/config/site";
import { getPublishedProducts, productPath } from "@/config/products";
import { whatsappHref } from "@/lib/contact";
import { Logo } from "./Logo";
import { legal } from "@/config/legal";

export function Footer() {
  const products = getPublishedProducts();
  const wa = whatsappHref("Olá, Innovai! Vim pelo site.", "rodape");
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
            Um ecossistema. Várias soluções. Uma única marca.
          </p>
          <p className="mt-6 text-sm font-semibold text-white">{site.slogan.replace("facilitar.", "")}<span className="text-lime">facilitar.</span></p>
        </div>
        <FooterCol title="Soluções" links={products.map((p) => ({ label: p.name.replace("Innovai ", ""), href: productPath(p) }))} />
        <FooterCol
          title="Innovai"
          links={[
            { label: "Todas as soluções", href: "/solucoes" },
            { label: "Produtos", href: "/produtos" },
            { label: "Para empresas", href: "/para-empresas" },
            { label: "Sobre a Innovai", href: "/sobre" },
          ]}
        />
        <div>
          <p className="text-sm font-semibold text-white">Contato</p>
          <ul className="mt-4 space-y-3 text-sm">
            {wa && (
              <li><a href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="rodape" className="inline-flex items-center gap-2 text-mute hover:text-lime"><MessageCircle className="size-4" aria-hidden /> WhatsApp</a></li>
            )}
            <li><a href={site.contact.instagram.url} target="_blank" rel="noopener noreferrer" data-track="instagram_click" data-track-label="rodape" className="inline-flex items-center gap-2 text-mute hover:text-lime"><Instagram className="size-4" aria-hidden /> {site.contact.instagram.handle}</a></li>
            {site.contact.email && (
              <li><a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 text-mute hover:text-lime"><Mail className="size-4" aria-hidden /> {site.contact.email}</a></li>
            )}
            <li><Link href="/contato" className="inline-flex items-center gap-2 text-mute hover:text-lime">Central de contato →</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {legal.legalName || site.name}. Todos os direitos reservados.</p>
            {(legal.cnpj || legal.address) && <p>{[legal.cnpj && `CNPJ ${legal.cnpj}`, legal.address].filter(Boolean).join(" · ")}</p>}
          </div>
          <nav aria-label="Documentos legais" className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/privacidade" className="hover:text-white">Privacidade</Link>
            <Link href="/termos" className="hover:text-white">Termos de uso</Link>
            <Link href="/cookies" className="hover:text-white">Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="text-mute transition-colors hover:text-lime">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
