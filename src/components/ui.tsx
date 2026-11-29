import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { categoryLabel, productPath, statusLabel, type Product, type ProductStatus } from "@/config/products";
import { IconTile } from "./Icon";

export function SectionHeader({
  eyebrow, title, text, align = "left", id,
}: { eyebrow?: string; title: ReactNode; text?: ReactNode; align?: "left" | "center"; id?: string }) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-3 text-balance text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-pretty text-base leading-relaxed text-mute sm:text-lg">{text}</p>}
    </div>
  );
}

const statusTone: Record<ProductStatus, string> = {
  disponivel: "border-lime/40 text-lime",
  lancamento: "border-lime/40 text-lime",
  beta: "border-amber-300/40 text-amber-200",
  desenvolvimento: "border-white/20 text-white/70",
  "em-breve": "border-white/20 text-white/70",
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold ${statusTone[status]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {statusLabel[status]}
    </span>
  );
}

export function CategoryTag({ product }: { product: Product }) {
  return <span className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-dim">{categoryLabel[product.category]}</span>;
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const href = productPath(product);
  return (
    <article className="group relative flex flex-col card p-6 transition-colors duration-300 hover:border-lime/35 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <CategoryTag product={product} />
        <StatusBadge status={product.status} />
      </div>
      <div className="mt-6 flex items-center gap-3">
        <IconTile name={product.icon ?? product.features[0].icon} />
        <h3 className="text-xl font-semibold tracking-tight text-white">
          <Link href={href} className="after:absolute after:inset-0" data-track="product_card_click" data-track-product={product.slug} aria-label={`Conhecer ${product.name}`}>
            {product.name}
          </Link>
        </h3>
      </div>
      <p className="mt-4 text-[0.95rem] font-medium leading-snug text-white">{product.tagline}</p>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{product.summary}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm">
        <span className="font-semibold text-lime">Conhecer {product.shortName}</span>
        <span className="inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-white transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-black" aria-hidden>
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      {priority && <span className="sr-only">Destaque</span>}
    </article>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it) => (
        <details key={it.q} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base font-medium text-white">
            {it.q}
            <Plus className="size-5 shrink-0 text-lime transition-transform duration-200 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="pb-5 pr-10 text-[0.95rem] leading-relaxed text-mute">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative card p-5">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-lime text-sm font-bold text-black">{i + 1}</span>
          <h3 className="mt-4 text-[0.98rem] font-semibold leading-snug text-white">{s.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-mute">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: ReactNode; text?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="streak absolute -right-40 -top-24 h-[420px] w-[720px] opacity-50" aria-hidden />
      <div className="container-x relative py-16 sm:py-20 lg:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-balance text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-mute sm:text-lg">{text}</p>}
        {children}
      </div>
    </section>
  );
}
