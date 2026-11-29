"use client";
/**
 * Métricas sem rastreamento invasivo.
 * - Vercel Web Analytics (sem cookies) quando NEXT_PUBLIC_ANALYTICS_PROVIDER=vercel.
 * - window.dataLayer recebe os mesmos eventos, pronto para um Google Tag Manager
 *   futuro (que só deve ser instalado com banner de consentimento — ver docs).
 *
 * Eventos: cta_click, whatsapp_click, external_app_click, lead_submit, lead_fallback.
 */
import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window { dataLayer?: unknown[] }
}

export function track(event: string, props: Props = {}) {
  try {
    if (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "vercel") vercelTrack(event, props);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...props });
    if (process.env.NODE_ENV === "development") console.debug("[track]", event, props);
  } catch {
    /* métricas nunca podem quebrar a navegação */
  }
}
