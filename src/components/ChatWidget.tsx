"use client";

import Script from "next/script";
import { avoidPageButtons, openChatDirectly, translateChatWidget } from "./chatWidgetPt";

/**
 * Janela de chat da Nina (assistente virtual da Innovai, hospedada no MyChatBot).
 * Só aparece quando NEXT_PUBLIC_CHAT_WIDGET_ID está definido.
 * O script grava apenas o estado da conversa no localStorage (sem cookies de rastreamento).
 */
const ACCOUNT = process.env.NEXT_PUBLIC_CHAT_ACCOUNT_ID;
const WIDGET = process.env.NEXT_PUBLIC_CHAT_WIDGET_ID;
const BASE = "https://storage.googleapis.com/mychatbot-widget-assets/v1";

type Mount = (sel: string, opts: Record<string, unknown>) => void;

export function ChatWidget() {
  if (!ACCOUNT || !WIDGET) return null;
  const mount = () => {
    const w = window as unknown as { MyChatBot?: { mount: Mount } };
    if (!w.MyChatBot || document.querySelector("#my-chat-widget-container > *")) return;
    translateChatWidget();
    openChatDirectly();
    avoidPageButtons();
    w.MyChatBot.mount("#my-chat-widget-container", {
      account_id: ACCOUNT,
      widget_id: WIDGET,
      api_url: "https://api.mychatbot.app",
      assistant_name: "Nina | Innovai",
      color: "#111111",
      lang: "en",
      ad_widget_title: "Fale com a Nina",
      ad_widget_description: "Assistente virtual da Innovai",
      ad_popup_messages: ["Posso ajudar? 😊"],
      disable_contact_form: true,
    });
  };
  return (
    <>
      <link rel="stylesheet" href={`${BASE}/style.css`} />
      <div id="my-chat-widget-container" />
      <Script src={`${BASE}/widget.js`} strategy="lazyOnload" onReady={mount} />
    </>
  );
}
