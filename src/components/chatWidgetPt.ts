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
 * Enquanto isso o widget fica invisível, para o visitante não ver as telas trocando.
 * Só age logo após um toque que não seja no botão de fechar, para não reabrir o chat.
 */
export function openChatDirectly(): () => void {
  const style = document.createElement("style");
  style.textContent = "html.mcb-abrindo .mcb-root{opacity:0!important;pointer-events:none!important}";
  document.head.appendChild(style);
  /** Recolhido, o cartão continua no HTML, mas com largura e opacidade zero. */
  const visible = (e: HTMLElement) => {
    if (e.getBoundingClientRect().width < 20) return false;
    for (let n: HTMLElement | null = e; n && !n.classList.contains("mcb-root"); n = n.parentElement) if (getComputedStyle(n).opacity === "0") return false;
    return true;
  };
  const leaf = (re: RegExp) =>
    Array.from(document.querySelectorAll<HTMLElement>(".mcb-root *")).find(
      (e) => e.offsetParent && e.children.length === 0 && visible(e) && re.test((e.textContent ?? "").trim()),
    );
  const launcher = () => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".mcb-root *")).filter(
      (e) => e.offsetParent && getComputedStyle(e).cursor === "pointer",
    );
    return els[els.length - 1];
  };
  let lastAction = 0;
  const chatOpen = () => !!document.querySelector(".mcb-root textarea");
  let timer: ReturnType<typeof setInterval> | undefined;
  const finish = () => { if (timer) clearInterval(timer); timer = undefined; document.documentElement.classList.remove("mcb-abrindo"); };
  const onDown = (e: PointerEvent) => {
    const t = e.target as Element | null;
    if (!t?.closest(".mcb-root") || chatOpen() || timer) return;
    const label = (t.closest("[aria-label]")?.getAttribute("aria-label") ?? "").toLowerCase();
    if (/fechar|close/.test(label)) return;
    // Com o cartão aberto, o ícone redondo recolhe o cartão: deixa o widget agir sozinho.
    const l = launcher();
    if (leaf(/^Fale com a Nina$/) && l && (l === t || l.contains(t))) return;
    const started = Date.now();
    lastAction = Date.now();
    setTimeout(() => {
      if (chatOpen()) return;
      document.documentElement.classList.add("mcb-abrindo");
      timer = setInterval(() => {
        if (chatOpen() || Date.now() - started > 4000) return finish();
        if (Date.now() - lastAction < 350) return;
        lastAction = Date.now();
        const home = leaf(/^(Envie uma mensagem|Send us a message|Continuar conversa|Continue conversation)$/);
        if (home) return home.click();
        // Quem já conversou vê "Mensagens recentes": abre a última conversa.
        const recent = leaf(/^(Mensagens recentes|Recent messages)$/);
        if (recent) {
          const row = recent.nextElementSibling as HTMLElement | null;
          if (row) return row.click();
        }
        const card = leaf(/^Fale com a Nina$/);
        if (card) return card.click();

      }, 80);
    }, 30);
  };
  document.addEventListener("pointerdown", onDown, true);
  return () => { finish(); style.remove(); document.removeEventListener("pointerdown", onDown, true); };
}

/**
 * No celular, os botões principais ocupam a largura toda e o botão do chat ficava por cima.
 * Enquanto isso acontece, o botão do chat sobe e fica logo acima deles; volta ao lugar
 * quando a pessoa rola a tela. Com a conversa aberta, nada muda.
 */
export function avoidPageButtons(): () => void {
  let frame = 0;
  let box: HTMLElement | null = null;
  let shift = 0;
  const overlaps = (l: DOMRect, dy: number) => {
    const top = l.top - dy, bottom = l.bottom - dy, wide = innerWidth * 0.6;
    let highest = Infinity;
    for (const b of Array.from(document.querySelectorAll<HTMLElement>("main a, main button, footer a"))) {
      const r = b.getBoundingClientRect();
      if (r.width > wide && r.right > l.left && r.left < l.right && r.bottom > top && r.top < bottom) highest = Math.min(highest, r.top);
    }
    return highest;
  };
  const apply = (px: number) => {
    if (!box || px === shift) return;
    shift = px;
    box.style.transition = "transform .25s ease";
    box.style.transform = px ? `translateY(-${px}px)` : "";
  };
  const check = () => {
    frame = 0;
    const pointers = Array.from(document.querySelectorAll<HTMLElement>(".mcb-root *")).filter(
      (e) => e.offsetParent && getComputedStyle(e).cursor === "pointer",
    );
    const launcher = pointers[pointers.length - 1];
    if (!launcher) return;
    let n: HTMLElement | null = launcher;
    while (n && getComputedStyle(n).position !== "fixed") n = n.parentElement;
    if (n !== box) { if (box) box.style.transform = ""; box = n; shift = 0; }
    if (document.querySelector(".mcb-root textarea") || document.documentElement.classList.contains("mcb-abrindo")) return apply(0);
    // O quadrado visível é um elemento acima do ícone (o widget aumenta ele no celular).
    let r = launcher.getBoundingClientRect();
    for (let a = launcher.parentElement; a && a !== box; a = a.parentElement) {
      const ar = a.getBoundingClientRect();
      if (ar.width < 150 && ar.height < 150 && ar.width * ar.height > r.width * r.height) r = ar;
    }
    // Posição original, sem o deslocamento atual.
    const base = new DOMRect(r.x, r.y + shift, r.width, r.height);
    let dy = 0;
    for (let i = 0; i < 4; i++) {
      const top = overlaps(base, dy);
      if (top === Infinity) break;
      dy = Math.ceil(base.bottom - top + 10);
    }
    apply(dy > innerHeight * 0.45 ? 0 : dy);
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  document.addEventListener("pointerdown", schedule, true);
  const timer = setInterval(schedule, 500);
  schedule();
  return () => {
    removeEventListener("scroll", schedule);
    removeEventListener("resize", schedule);
    document.removeEventListener("pointerdown", schedule, true);
    clearInterval(timer);
    apply(0);
  };
}
