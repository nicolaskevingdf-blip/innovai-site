import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieNotice } from "@/components/CookieNotice";
import { ChatWidget } from "@/components/ChatWidget";
import { TrackClicks } from "@/components/TrackClicks";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Innovai Soluções | Tecnologia, produtos inteligentes e automação",
    template: "%s",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: "Innovai Soluções | Tecnologia, produtos inteligentes e automação",
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  // Código da verificação "Tag HTML" do Google Search Console (público, não é senha).
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: "Innovai",
    url: site.url,
    logo: `${site.url}/brand/icon-512.png`,
    slogan: site.slogan,
    description: site.description,
    sameAs: [site.contact.instagram.url],
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.whatsapp
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: `+${site.contact.whatsapp}`,
            url: `https://wa.me/${site.contact.whatsapp}`,
            availableLanguage: "Portuguese",
            areaServed: "BR",
          },
        }
      : {}),
  };
  return (
    <html lang="pt-BR">
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main id="conteudo" className="flex-1">{children}</main>
        <Footer />
        <CookieNotice />
        <ChatWidget />
        <TrackClicks />
        <JsonLd data={org} />
        {site.analytics.provider === "vercel" && <Analytics />}
      </body>
    </html>
  );
}
