"use client";

import { useEffect, useState } from "react";

const KEY = "innovai-aviso-cookies";

/** Aviso informativo (o site não usa cookies). Some depois de "Entendi". */
export function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setShow(true); } catch { /* navegação privada: não mostra */ }
  }, []);
  if (!show) return null;
  const close = () => { try { localStorage.setItem(KEY, "1"); } catch { /* ignora */ } setShow(false); };
  return (
    <div role="region" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-line-strong bg-[#121212]/95 p-3.5 text-xs leading-relaxed text-white/75 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.8)] backdrop-blur sm:bottom-5 sm:p-4 sm:text-sm">
      <p className="flex-1">Este site não usa cookies de rastreamento nem de publicidade. <a href="/cookies" className="text-white underline underline-offset-2 hover:text-lime">Saiba mais</a></p>
      <button type="button" onClick={close} className="shrink-0 rounded-full border border-white/15 px-4 py-2 font-semibold text-white transition-colors hover:border-lime/60">Entendi</button>
    </div>
  );
}
