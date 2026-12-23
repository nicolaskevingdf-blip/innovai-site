/**
 * Tradução da janela do chat (MyChatBot), que não tem português.
 * Troca só os textos fixos da interface dentro do widget; as mensagens da Nina não passam por aqui.
 */
const PT: Record<string, string> = {
  "You": "Você",
  "Recent messages": "Mensagens recentes",
  "Chat": "Conversa",
  "Send us a message": "Envie uma mensagem",
  "New conversation": "Nova conversa",
  "Continue conversation": "Continuar conversa",
  "You already have a conversation": "Você já tem uma conversa aberta",
  "Start new": "Começar nova",
  "Home": "Início",
  "Messages": "Mensagens",
  "Type your message here...": "Escreva sua mensagem...",
  "Enter — send, Shift+Enter — new line": "Enter envia, Shift+Enter pula linha",
  "Send": "Enviar",
  "No messages": "Nenhuma mensagem",
  "All messages will be shown here": "Suas conversas aparecem aqui",
  "just now": "agora",
  "Tell us a bit about you": "Conte um pouco sobre você",
  "Name": "Nome",
  "Email": "E-mail",
  "Phone": "Telefone",
  "Additional info": "Informação adicional",
  "Status": "Situação",
  "Select your status": "Selecione",
  "Start chat": "Começar conversa",
  "I agree to the processing of my personal data": "Concordo com o tratamento dos meus dados pessoais",
  "Close": "Fechar",
  "Resize": "Redimensionar",
  "Drag to move": "Arraste para mover",
  "In progress…": "Digitando…",
  "Add media": "Enviar imagem",
  "Remove": "Remover",
  "Uploading…": "Enviando…",
  "Attachment": "Anexo",
  "Name must be at least 3 characters": "O nome precisa ter pelo menos 3 letras",
  "Email or phone is required": "Informe e-mail ou telefone",
  "Invalid email format": "E-mail inválido",
  "Enter a phone number with at least 9 digits": "Informe um telefone com pelo menos 9 dígitos",
  "This field is required": "Campo obrigatório",
  "Please select a status": "Selecione uma opção",
};

const AGO: [RegExp, string][] = [
  [/^(\d+)\s*m ago$/, "há $1 min"],
  [/^(\d+)\s*h ago$/, "há $1 h"],
  [/^(\d+)\s*d ago$/, "há $1 d"],
  [/^(\d+)\s*w ago$/, "há $1 sem"],
];

export function translate(text: string): string | null {
  const t = text.trim();
  if (!t) return null;
  if (PT[t]) return text.replace(t, PT[t]);
  for (const [re, out] of AGO) if (re.test(t)) return text.replace(t, t.replace(re, out));
  const rate = t.match(/^Rate the conversation from (\d+) to (\d+)$/);
  if (rate) return `Avalie a conversa de ${rate[1]} a ${rate[2]}`;
  const thanks = t.match(/^Thank you! Your rating: (\d+) out of (\d+)$/);
  if (thanks) return `Obrigado! Sua nota: ${thanks[1]} de ${thanks[2]}`;
  const opt = t.match(/^(\d+) out of (\d+)$/);
  if (opt) return `${opt[1]} de ${opt[2]}`;
  return null;
}

const ATTRS = ["placeholder", "aria-label", "title"];
const inWidget = (n: Node | null) => !!(n && (n instanceof Element ? n : n.parentElement)?.closest(".mcb-root"));

function fixNode(node: Node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (!inWidget(node)) return;
    const pt = translate(node.nodeValue ?? "");
    if (pt !== null && pt !== node.nodeValue) node.nodeValue = pt;
    return;
  }
  if (!(node instanceof Element)) return;
  const scope = node.closest(".mcb-root") ? [node] : Array.from(node.querySelectorAll(".mcb-root"));
  for (const root of scope) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let t = walker.nextNode(); t; t = walker.nextNode()) {
      const pt = translate(t.nodeValue ?? "");
      if (pt !== null && pt !== t.nodeValue) t.nodeValue = pt;
    }
    for (const el of [root, ...Array.from(root.querySelectorAll("[placeholder],[aria-label],[title]"))]) {
      for (const a of ATTRS) {
        const v = el.getAttribute(a);
        const pt = v ? translate(v) : null;
        if (pt !== null && pt !== v) el.setAttribute(a, pt);
      }
    }
  }
}

/** Observa o widget e traduz o que ele desenhar. Devolve a função que para de observar. */
export function translateChatWidget(): () => void {
  fixNode(document.body);
  const obs = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === "childList") m.addedNodes.forEach(fixNode);
      else fixNode(m.target);
    }
  });
  obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  return () => obs.disconnect();
}

/**
 * Faz o botão flutuante abrir direto na conversa: depois de um toque do visitante no widget,
 * clica sozinho no cartão "Fale com a Nina" e em "Envie uma mensagem" (tela inicial).
 * Só age logo após um toque que não seja no botão de fechar, para não reabrir o chat.
 */
export function openChatDirectly(): () => void {
  let lastTap = 0;
  const onDown = (e: PointerEvent) => {
    const t = e.target as Element | null;
    if (!t?.closest(".mcb-root")) return;
    const label = (t.closest("[aria-label]")?.getAttribute("aria-label") ?? "").toLowerCase();
    lastTap = /fechar|close/.test(label) ? 0 : Date.now();
  };
  const leaf = (re: RegExp) =>
    Array.from(document.querySelectorAll<HTMLElement>(".mcb-root *")).find(
      (e) => e.offsetParent && e.children.length === 0 && re.test((e.textContent ?? "").trim()),
    );
  let pending = false;
  const step = () => {
    pending = false;
    if (Date.now() - lastTap > 4000) return;
    const home = leaf(/^(Envie uma mensagem|Send us a message)$/);
    if (home) { home.click(); lastTap = 0; return; }
    const card = leaf(/^Fale com a Nina$/);
    if (card && !leaf(/^(Escreva sua mensagem|Conversa|Chat)/)) card.click();
  };
  const obs = new MutationObserver(() => { if (!pending) { pending = true; setTimeout(step, 200); } });
  obs.observe(document.body, { subtree: true, childList: true });
  document.addEventListener("pointerdown", onDown, true);
  return () => { obs.disconnect(); document.removeEventListener("pointerdown", onDown, true); };
}
