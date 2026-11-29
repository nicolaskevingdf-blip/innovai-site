"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Um único ouvinte para todos os elementos com data-track (CTAs, WhatsApp, links de apps). */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track!, {
        label: el.dataset.trackLabel ?? el.textContent?.trim().slice(0, 60) ?? "",
        product: el.dataset.trackProduct ?? null,
        path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
