"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { mainNav } from "@/config/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-lime focus:px-3 focus:py-2 focus:text-black">
        Pular para o conteúdo
      </a>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.slice(1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-[0.84rem] font-medium transition-colors ${
                    isActive(item.href) ? "text-lime" : "text-white/75 hover:text-white"
                  }`}
                >
                  {item.short ?? item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/solucoes"
            data-track="cta_click"
            data-track-label="header_encontre_solucao"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-lime px-4 text-[0.82rem] font-semibold text-black transition-colors hover:bg-lime-soft sm:inline-flex"
          >
            Encontre a solução ideal <ArrowRight className="size-3.5" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-white lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

    </header>
      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-line bg-ink lg:hidden"
      >
        <nav aria-label="Menu" className="container-x flex min-h-full flex-col py-6">
          <ul className="flex flex-col">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-4 text-lg font-medium ${isActive(item.href) ? "text-lime" : "text-white"}`}
                >
                  {item.label}
                  <ArrowRight className="size-4 text-dim" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/solucoes"
            data-track="cta_click"
            data-track-label="menu_encontre_solucao"
            className="mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-lime font-semibold text-black"
          >
            Encontre a solução ideal <ArrowRight className="size-4" aria-hidden />
          </Link>
        </nav>
      </div>
    </>
  );
}
