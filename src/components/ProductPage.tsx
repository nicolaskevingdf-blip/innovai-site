import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";
import { getPublishedProducts, productPath, type Product } from "@/config/products";
import { site } from "@/config/site";
import { Button } from "./Button";
import { ContactButton } from "./ContactButton";
import { IconTile } from "./Icon";
import { JsonLd } from "./JsonLd";
import { LeadForm } from "./LeadForm";
import { CategoryTag, Faq, ProductCard, SectionHeader, StatusBadge, Steps } from "./ui";
import { ProductVisual } from "./visuals/ProductVisuals";
import { BrowserShot, PhoneShot, TabletShot } from "./visuals/PhoneShot";
import { NfcModels } from "./nfc/NfcModels";
import { TapDemo } from "./nfc/TapDemo";

/** Página padrão de produto — tudo vem de src/config/products.ts. */
export function ProductPage({ p }: { p: Product }) {
  const others = getPublishedProducts().filter((x) => x.slug !== p.slug);
  const url = `${site.url}${productPath(p)}`;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="streak absolute -right-48 -top-16 h-[480px] w-[860px] opacity-50" aria-hidden />
        <div className="container-x relative grid grid-cols-1 items-center gap-12 pb-16 pt-8 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:pb-20">
          <div>
            <nav aria-label="Trilha" className="text-xs text-dim">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" className="hover:text-white">Início</Link></li>
                <li aria-hidden><ChevronRight className="size-3" /></li>
                <li><Link href="/solucoes" className="hover:text-white">Soluções</Link></li>
                <li aria-hidden><ChevronRight className="size-3" /></li>
                <li className="text-mute" aria-current="page">{p.name}</li>
              </ol>
            </nav>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CategoryTag product={p} />
              <StatusBadge status={p.status} />
            </div>
            <h1 className="mt-4 text-balance text-[2.3rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">{p.name}</h1>
            <p className="mt-4 text-balance text-xl font-medium leading-snug text-lime sm:text-2xl">{p.tagline}</p>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-mute sm:text-lg">{p.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={p.ctas.primary.href} external={p.ctas.primary.external} size="lg" trackLabel={p.ctas.primary.id} product={p.slug} track={p.ctas.primary.external ? "external_app_click" : "cta_click"}>
                {p.ctas.primary.label}
              </Button>
              {p.ctas.secondary && (
                <Button href={p.ctas.secondary.href} external={p.ctas.secondary.external} variant="secondary" size="lg" trackLabel={p.ctas.secondary.id} product={p.slug} track={p.ctas.secondary.external ? "external_app_click" : "cta_click"}>
                  {p.ctas.secondary.label}
                </Button>
              )}
            </div>
            <div className="mt-4">
              <ContactButton label={p.whatsapp.label} message={p.whatsapp.message} origin={p.slug} assunto={p.name} variant="link" />
            </div>
          </div>
          <ProductVisual visual={p.visual} image={p.image} alt={`${p.name} — demonstração`} />
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="container-x py-20 sm:py-24" aria-labelledby="problema">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeader id="problema" eyebrow="O problema" title={p.problem} />
          <ul className="space-y-3">
            {p.pains.map((pain) => (
              <li key={pain} className="flex gap-4 rounded-2xl border border-line bg-white/[0.02] p-4 sm:p-5">
                <span className="mt-1.5 size-2 shrink-0 rounded-full bg-lime" aria-hidden />
                <span className="leading-relaxed text-white/85">{pain}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      {p.steps && (
        <section id="como-funciona" className="border-y border-line bg-ink-2" aria-labelledby="como">
          <div className="container-x py-20 sm:py-24">
            {p.visual === "nfc" ? (
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
                <div>
                  <SectionHeader id="como" eyebrow="Demonstração" title="Veja a aproximação acontecer" text="Em segundos, sem aplicativo: o cliente encosta o celular na placa e já está na tela de avaliação do seu negócio." />
                  <ol className="mt-8 space-y-4">
                    {p.steps.map((st, i) => (
                      <li key={st.title} className="flex gap-4">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-sm font-bold text-black">{i + 1}</span>
                        <div><p className="font-semibold text-white">{st.title}</p><p className="text-sm text-mute">{st.text}</p></div>
                      </li>
                    ))}
                  </ol>
                </div>
                <TapDemo />
              </div>
            ) : (
              <>
                <SectionHeader id="como" eyebrow="Demonstração" title={p.stepsTitle ?? "Como funciona"} />
                <div className="mt-12"><Steps steps={p.steps} /></div>
              </>
            )}
            {p.demoNote && (
              <p className="mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-line bg-black/30 p-4 text-sm leading-relaxed text-mute">
                <Info className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
                {p.demoNote}
              </p>
            )}
          </div>
        </section>
      )}

      {/* MODELOS */}
      {p.models && (
        <section id="modelos" className="container-x py-20 sm:py-24" aria-labelledby="modelos-titulo">
          <SectionHeader id="modelos-titulo" eyebrow="Modelos" title={p.models.title} text={p.models.text} />
          <div className="mt-12"><NfcModels models={p.models.items} origin={p.slug} /></div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#pedido" product={p.slug} trackLabel="modelos_pedir_orcamento">Pedir orçamento de vários modelos</Button>
          </div>
        </section>
      )}

      {p.screens && (
        <section id="telas" className="container-x py-20 sm:py-24" aria-labelledby="telas-titulo">
          <SectionHeader id="telas-titulo" eyebrow="Telas reais" title={p.screens.title} text={p.screens.text} />
          {p.screens.items.every((s) => !s.frame || s.frame === "phone") ? (
            <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {p.screens.items.map((s) => (
                <li key={s.src} className="w-[64vw] max-w-[260px] shrink-0 snap-center sm:w-auto sm:max-w-none">
                  <PhoneShot src={s.src} alt={s.alt} w={s.w} h={s.h} sizes="(max-width: 640px) 64vw, (max-width: 1024px) 45vw, 280px" />
                  <p className="mt-4 text-sm leading-relaxed text-mute">{s.caption}</p>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <ul className="mt-12 grid items-start gap-8 lg:grid-cols-[1.75fr_1fr]">
                {p.screens.items.filter((s) => s.frame === "browser" || s.frame === "tablet").map((s) => (
                  <li key={s.src} className={s.frame === "tablet" ? "mx-auto w-full max-w-[280px] sm:max-w-[380px]" : ""}>
                    {s.frame === "browser"
                      ? <BrowserShot src={s.src} alt={s.alt} w={s.w ?? 16} h={s.h ?? 10} sizes="(max-width: 1024px) 92vw, 760px" />
                      : <TabletShot src={s.src} alt={s.alt} w={s.w ?? 3} h={s.h ?? 4} sizes="(max-width: 1024px) 80vw, 380px" />}
                    <p className="mt-4 text-sm leading-relaxed text-mute">{s.caption}</p>
                  </li>
                ))}
              </ul>
              <ul className="mt-12 grid grid-cols-2 items-start gap-4 sm:mx-auto sm:max-w-[600px] sm:gap-8">
                {p.screens.items.filter((s) => !s.frame || s.frame === "phone").map((s) => (
                  <li key={s.src}>
                    <PhoneShot src={s.src} alt={s.alt} w={s.w} h={s.h} sizes="(max-width: 640px) 45vw, 280px" />
                    <p className="mt-4 text-sm leading-relaxed text-mute">{s.caption}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {/* RECURSOS */}
      <section className="container-x py-20 sm:py-24" aria-labelledby="recursos">
        <SectionHeader id="recursos" eyebrow="Recursos" title={p.category === "servico" ? "O que desenvolvemos" : "O que você encontra"} />
        <ul id={p.category === "servico" ? "servicos" : undefined} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f) => (
            <li key={f.title} className="card p-6">
              <IconTile name={f.icon} />
              <h3 className="mt-5 font-semibold text-white">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mute">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* BENEFÍCIOS + PÚBLICO */}
      <section className="border-y border-line bg-ink-2" aria-labelledby="beneficios">
        <div className="container-x grid grid-cols-1 gap-14 py-20 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeader id="beneficios" eyebrow="Benefícios" title="O que muda na prática" />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {p.benefits.map((b) => (
                <li key={b.title} className="flex gap-4">
                  <IconTile name={b.icon} />
                  <span>
                    <span className="block font-semibold text-white">{b.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-mute">{b.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Para quem é</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.audience.map((a) => (
                <li key={a} className="rounded-full border border-line-strong bg-white/[0.03] px-4 py-2 text-sm text-white/85">{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* APLICAÇÕES */}
      {p.useCases && (
        <section className="container-x py-20 sm:py-24" aria-labelledby="aplicacoes">
          <SectionHeader id="aplicacoes" eyebrow="Aplicações" title="Onde usar" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.useCases.map((u) => (
              <li key={u.title} className="rounded-2xl border border-line p-5">
                <p className="font-semibold text-white">{u.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-mute">{u.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* PLANOS */}
      {p.plans && (
        <section id="planos" className="border-t border-line" aria-labelledby="planos-titulo">
          <div className="container-x py-20 sm:py-24">
            <SectionHeader id="planos-titulo" eyebrow={p.plans.title} title={p.plans.heading ?? "Um plano para cada momento"} text={p.plans.note} />
            <ul className={`mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 ${p.plans.items.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
              {p.plans.items.map((plan) => (
                <li key={plan.name} className={`relative flex flex-col rounded-[1.25rem] border p-6 ${plan.featured ? "border-lime/50 bg-lime/[0.04]" : "border-line bg-white/[0.02]"}`}>
                  <div className="flex items-center justify-between gap-2">
                    {plan.group && <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-dim">{plan.group}</span>}
                    {plan.featured && <span className="rounded-full bg-lime/15 px-2.5 py-0.5 text-[0.68rem] font-semibold text-lime">Recomendado</span>}
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">{plan.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{plan.audience}</p>
                  <div className="mt-5">
                    {plan.price ? (
                      <p className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-3xl font-semibold tracking-tight text-white">{plan.price}</span>
                        {plan.period && <span className="text-sm text-mute">{plan.period}</span>}
                        {plan.oldPrice && <span className="text-sm text-dim line-through">{plan.oldPrice}</span>}
                      </p>
                    ) : (
                      <p className="text-base font-medium text-white/60">Valores em definição</p>
                    )}
                    {plan.priceNote && <p className="mt-1 text-xs text-mute">{plan.priceNote}</p>}
                  </div>
                  {plan.highlights.length > 0 && (
                    <ul className="mt-5 flex-1 space-y-2 text-sm text-white/80">
                      {plan.highlights.map((h) => <li key={h} className="flex gap-2"><span className="text-lime" aria-hidden>✓</span>{h}</li>)}
                    </ul>
                  )}
                  {plan.cta && (
                    <Button href={plan.cta.href} external={plan.cta.external} variant={plan.featured ? "primary" : "secondary"} className="mt-6 w-full" product={p.slug} trackLabel={plan.cta.id} track={plan.cta.external ? "external_app_click" : "cta_click"}>
                      {plan.cta.label}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {p.plans.link && (
                <Button href={p.plans.link.href} external={p.plans.link.external} variant="ghost" product={p.slug} trackLabel={p.plans.link.id} track="external_app_click">{p.plans.link.label}</Button>
              )}
              <ContactButton label={p.whatsapp.label} message={p.whatsapp.message} origin={`${p.slug}_planos`} assunto={p.name} variant="link" />
            </div>
          </div>
        </section>
      )}

      {/* PROCESSO DE COMPRA */}
      {p.purchaseSteps && (
        <section className="border-t border-line bg-ink-2" aria-labelledby="compra">
          <div className="container-x py-20 sm:py-24">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeader id="compra" eyebrow="Processo de compra" title="Do pedido à placa pronta" />
              <div className="rounded-2xl border border-line bg-black/30 px-5 py-4">
                <p className="text-xs uppercase tracking-[0.16em] text-dim">Investimento</p>
                <p className="mt-1 text-lg font-semibold text-white">{p.price?.label ?? "Solicite seu orçamento"}</p>
                {p.price?.note && <p className="text-xs text-mute">{p.price.note}</p>}
              </div>
            </div>
            <div className="mt-12"><Steps steps={p.purchaseSteps} /></div>
          </div>
        </section>
      )}

      {/* FORMULÁRIO */}
      {p.form && (
        <section id="pedido" className="container-x py-20 sm:py-24" aria-labelledby="pedido-titulo">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <SectionHeader id="pedido-titulo" eyebrow="Solicitação" title={p.form.title} text={p.form.text} />
              <div className="mt-8">
                <p className="text-sm text-mute">Prefere conversar direto?</p>
                <div className="mt-3"><ContactButton label={p.whatsapp.label} message={p.whatsapp.message} origin={`${p.slug}_form`} assunto={p.name} /></div>
              </div>
            </div>
            <LeadForm kind={p.form.kind} origin={p.slug} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="border-t border-line" aria-labelledby="faq">
        <div className="container-x grid grid-cols-1 gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeader id="faq" eyebrow="Perguntas frequentes" title="Dúvidas comuns" />
          <Faq items={p.faq} />
        </div>
      </section>

      {/* OUTRAS SOLUÇÕES */}
      {others.length > 0 && (
        <section className="border-t border-line bg-ink-2" aria-labelledby="outras">
          <div className="container-x py-20 sm:py-24">
            <SectionHeader id="outras" eyebrow="Ecossistema Innovai" title="Conheça outras soluções" />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {others.slice(0, 3).map((o) => <ProductCard key={o.slug} product={o} />)}
            </div>
          </div>
        </section>
      )}

      <JsonLd data={productSchema(p, url)} />
    </>
  );
}

function productSchema(p: Product, url: string) {
  const brand = { "@type": "Brand", name: "Innovai" };
  const main =
    p.category === "aplicativo"
      ? { "@type": "SoftwareApplication", name: p.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: p.description, url: p.externalUrl ?? url, publisher: { "@type": "Organization", name: site.name } }
      : p.category === "servico"
        ? { "@type": "Service", name: p.name, description: p.description, url, provider: { "@type": "Organization", name: site.name, url: site.url }, areaServed: "BR" }
        : { "@type": "Product", name: p.name, description: p.description, url, brand, category: "Placas NFC e QR Code" };
  return [
    { "@context": "https://schema.org", ...main },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: site.url },
        { "@type": "ListItem", position: 2, name: "Soluções", item: `${site.url}/solucoes` },
        { "@type": "ListItem", position: 3, name: p.name, item: url },
      ],
    },
  ];
}
