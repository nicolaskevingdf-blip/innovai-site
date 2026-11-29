import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-lime text-black hover:bg-lime-soft shadow-[0_8px_30px_-8px_rgb(166_255_0/0.55)]",
  secondary:
    "border border-line-strong bg-white/[0.03] text-white hover:border-lime/50 hover:bg-white/[0.06]",
  ghost: "text-white hover:text-lime px-0",
};

export interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  /** Nome do evento de métrica (data-track). */
  track?: string;
  trackLabel?: string;
  product?: string;
  className?: string;
  icon?: "arrow" | "external" | "none";
  size?: "md" | "lg";
}

export function Button({
  href, children, variant = "primary", external, track = "cta_click", trackLabel, product, className = "", icon, size = "md",
}: ButtonProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const ic = icon ?? (isExternal ? "external" : "arrow");
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 ${
    size === "lg" ? "h-13 px-7 text-[0.95rem]" : "h-11 px-5 text-sm"
  } ${variant === "ghost" ? "h-auto" : ""} ${styles[variant]} ${className}`;
  const data = { "data-track": track, "data-track-label": trackLabel ?? (typeof children === "string" ? children : undefined), "data-track-product": product };
  const inner = (
    <>
      <span>{children}</span>
      {ic === "arrow" && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />}
      {ic === "external" && <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}
    </>
  );
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...data}>
        {inner}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...data}>
      {inner}
    </Link>
  );
}
