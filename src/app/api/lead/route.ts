/**
 * POST /api/lead — recebe os formulários do site.
 *
 * Entrega: e-mail via Resend (RESEND_API_KEY + LEADS_TO_EMAIL + LEADS_FROM_EMAIL)
 * e/ou webhook (LEADS_WEBHOOK_URL). Se nenhum estiver configurado, responde 503
 * com `fallback: true` e o resumo do pedido — a interface então oferece enviar
 * pelo WhatsApp/Instagram, sem perder o que o visitante digitou.
 */
import { NextResponse } from "next/server";
import { leadForms, leadSummary, LOGO_MAX_BYTES, LOGO_TYPES, schemaFor, type LeadKind } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KINDS = Object.keys(leadForms) as LeadKind[];
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // limite simples por instância (proteção básica contra abuso)

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Envio inválido." }, { status: 400 });
  }

  // Honeypot: robôs preenchem campos invisíveis. Fingimos sucesso.
  if (String(form.get("website") ?? "").trim()) return NextResponse.json({ ok: true });

  const kind = String(form.get("kind") ?? "") as LeadKind;
  if (!KINDS.includes(kind)) return NextResponse.json({ ok: false, error: "Formulário desconhecido." }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "anon";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Muitos envios em pouco tempo. Tente novamente em alguns minutos." }, { status: 429 });
  }

  const raw: Record<string, string> = {};
  for (const f of leadForms[kind].fields) if (f.type !== "file") raw[f.name] = String(form.get(f.name) ?? "");
  const parsed = schemaFor(kind).safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return NextResponse.json({ ok: false, error: "Confira os campos destacados.", fieldErrors }, { status: 422 });
  }
  const data = Object.fromEntries(Object.entries(parsed.data).map(([k, v]) => [k, String(v ?? "")]));

  // Arquivo (logo), quando o formulário tiver.
  let attachment: { filename: string; content: string } | null = null;
  const file = form.get("logo");
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > LOGO_MAX_BYTES) return NextResponse.json({ ok: false, fieldErrors: { logo: "Arquivo maior que 4 MB." }, error: "Confira os campos destacados." }, { status: 422 });
    if (!LOGO_TYPES.includes(file.type)) return NextResponse.json({ ok: false, fieldErrors: { logo: "Formato não aceito." }, error: "Confira os campos destacados." }, { status: 422 });
    const safeName = file.name.replace(/[^\w.\-]+/g, "_").slice(0, 80) || "logo";
    attachment = { filename: safeName, content: Buffer.from(await file.arrayBuffer()).toString("base64") };
  }

  const origin = String(form.get("origin") ?? "").slice(0, 80);
  const summary = leadSummary(kind, data, origin ? `site/${origin}` : "site");
  const receivedAt = new Date().toISOString();

  const { RESEND_API_KEY, LEADS_TO_EMAIL, LEADS_FROM_EMAIL, LEADS_WEBHOOK_URL } = process.env;
  const deliveries: Promise<boolean>[] = [];

  if (RESEND_API_KEY && LEADS_TO_EMAIL && LEADS_FROM_EMAIL) {
    const html = `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6"><h2 style="margin:0 0 12px">${escapeHtml(leadForms[kind].label)}</h2>${summary
      .split("\n")
      .slice(1)
      .map((l) => `<div>${escapeHtml(l)}</div>`)
      .join("")}<p style="color:#888;font-size:12px;margin-top:16px">Recebido em ${receivedAt}${attachment ? " · logo anexada" : ""}</p></div>`;
    deliveries.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: LEADS_FROM_EMAIL,
          to: LEADS_TO_EMAIL.split(",").map((s) => s.trim()),
          subject: `[Site] ${leadForms[kind].label} — ${data.nome}${data.empresa ? ` (${data.empresa})` : ""}`,
          html,
          text: summary.replace(/\*/g, ""),
          ...(data.email ? { reply_to: data.email } : {}),
          ...(attachment ? { attachments: [attachment] } : {}),
        }),
      })
        .then(async (r) => {
          if (!r.ok) console.error("[lead] Resend falhou", r.status, (await r.text()).slice(0, 300));
          return r.ok;
        })
        .catch((e) => (console.error("[lead] Resend erro", e), false)),
    );
  }

  if (LEADS_WEBHOOK_URL) {
    deliveries.push(
      fetch(LEADS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, form: leadForms[kind].label, data, origin, receivedAt, hasLogo: Boolean(attachment) }),
      })
        .then((r) => r.ok)
        .catch((e) => (console.error("[lead] webhook erro", e), false)),
    );
  }

  if (deliveries.length === 0) {
    return NextResponse.json({ ok: false, fallback: true, summary, error: "Recebimento automático ainda não configurado." }, { status: 503 });
  }

  const results = await Promise.all(deliveries);
  if (!results.some(Boolean)) {
    return NextResponse.json({ ok: false, fallback: true, summary, error: "Não foi possível registrar agora." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
