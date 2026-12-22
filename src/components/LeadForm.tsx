"use client";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Copy, Loader2, MessageCircle, Paperclip } from "lucide-react";
import { Instagram } from "./BrandIcons";
import { leadForms, LOGO_MAX_BYTES, LOGO_TYPES, schemaFor, type FieldDef, type LeadKind } from "@/lib/leads";
import { whatsappHref } from "@/lib/contact";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";

type State =
  | { s: "idle" }
  | { s: "sending" }
  | { s: "ok" }
  | { s: "fallback"; summary: string }
  | { s: "error"; message: string };

const inputCls =
  "w-full rounded-xl border border-line-strong bg-white/[0.03] px-4 py-3 text-[0.95rem] text-white placeholder:text-white/30 transition-colors focus:border-lime focus:bg-white/[0.05] focus:outline-none aria-[invalid=true]:border-red-400/70";

export function LeadForm({
  kind, origin, defaults = {}, className = "",
}: { kind: LeadKind; origin: string; defaults?: Record<string, string>; className?: string }) {
  const def = leadForms[kind];
  const [state, setState] = useState<State>({ s: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const values: Record<string, string> = {};
    for (const f of def.fields) if (f.type !== "file") values[f.name] = String(fd.get(f.name) ?? "");

    const parsed = schemaFor(kind).safeParse(values);
    const errs: Record<string, string> = {};
    if (!parsed.success) for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
    const file = fd.get("logo");
    if (file && typeof file !== "string" && file.size > 0) {
      if (file.size > LOGO_MAX_BYTES) errs.logo = "Arquivo maior que 4 MB.";
      else if (!LOGO_TYPES.includes(file.type)) errs.logo = "Formato não aceito.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = def.fields.find((f) => errs[f.name]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    fd.set("kind", kind);
    fd.set("origin", origin);
    setState({ s: "sending" });
    try {
      const res = await fetch("/api/lead", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        track("lead_submit", { kind, origin });
        setState({ s: "ok" });
        formRef.current?.reset();
        setFileName("");
        return;
      }
      if (json.fieldErrors) {
        setErrors(json.fieldErrors);
        setState({ s: "error", message: json.error ?? "Confira os campos destacados." });
        return;
      }
      if (json.fallback && json.summary) {
        track("lead_fallback", { kind, origin });
        setState({ s: "fallback", summary: json.summary });
        return;
      }
      setState({ s: "error", message: json.error ?? "Não foi possível enviar agora. Tente novamente." });
    } catch {
      setState({ s: "error", message: "Sem conexão. Verifique a internet e tente novamente." });
    }
  }

  if (state.s === "ok") {
    return (
      <div className={`card flex flex-col items-start gap-4 p-8 ${className}`} role="status">
        <CheckCircle2 className="size-10 text-lime" aria-hidden />
        <h3 className="text-xl font-semibold text-white">Recebemos sua solicitação.</h3>
        <p className="text-mute">A Innovai vai analisar e entrar em contato pelo canal informado.</p>
        <button type="button" onClick={() => setState({ s: "idle" })} className="text-sm font-semibold text-lime underline-offset-4 hover:underline">
          Enviar outra solicitação
        </button>
      </div>
    );
  }

  if (state.s === "fallback") return <Fallback summary={state.summary} origin={origin} className={className} onBack={() => setState({ s: "idle" })} />;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={`card p-5 sm:p-8 ${className}`} aria-describedby={`${kind}-legal`}>
      <div className="grid gap-5 sm:grid-cols-2">
        {def.fields.map((f) => (
          <Field key={f.name} f={f} kind={kind} error={errors[f.name]} defaultValue={defaults[f.name]} fileName={fileName} onFile={setFileName} />
        ))}
      </div>
      {/* Honeypot anti-spam: invisível para pessoas */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Não preencha<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {state.s === "error" && (
        <p role="alert" className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">{state.message}</p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${kind}-legal`} className="text-xs leading-relaxed text-dim sm:max-w-sm">
          Usamos seus dados apenas para responder a esta solicitação. Ao enviar, você concorda com os <a href="/termos" className="text-mute underline underline-offset-2 hover:text-white">termos de uso</a> e declara ter lido a <a href="/privacidade" className="text-mute underline underline-offset-2 hover:text-white">política de privacidade</a>.
        </p>
        <button
          type="submit"
          disabled={state.s === "sending"}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-6 text-sm font-semibold text-black transition-colors hover:bg-lime-soft disabled:opacity-60"
        >
          {state.s === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {state.s === "sending" ? "Enviando…" : def.submit}
        </button>
      </div>
    </form>
  );
}

function Field({
  f, kind, error, defaultValue, fileName, onFile,
}: { f: FieldDef; kind: LeadKind; error?: string; defaultValue?: string; fileName: string; onFile: (n: string) => void }) {
  const id = `${kind}-${f.name}`;
  const common = {
    id,
    name: f.name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-err` : f.hint ? `${id}-hint` : undefined,
    required: f.required,
  } as const;
  return (
    <div className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white/85">
        {f.label}
        {f.required && <span className="text-lime" aria-hidden> *</span>}
      </label>
      {f.type === "textarea" ? (
        <textarea {...common} rows={4} maxLength={f.max} placeholder={f.placeholder} defaultValue={defaultValue} className={`${inputCls} resize-y`} />
      ) : f.type === "select" ? (
        <select {...common} defaultValue={defaultValue ?? ""} className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%23a6ff00%22><path d=%22M5.5 7.5l4.5 4.5 4.5-4.5%22 stroke=%22%23a6ff00%22 stroke-width=%221.6%22 fill=%22none%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10 [&>option]:bg-ink`}>
          <option value="" disabled>Selecione…</option>
          {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : f.type === "file" ? (
        <label htmlFor={id} className={`${inputCls} flex cursor-pointer items-center gap-3 border-dashed text-white/60 hover:border-lime/60`}>
          <Paperclip className="size-4 text-lime" aria-hidden />
          <span className="truncate">{fileName || "Escolher arquivo"}</span>
          <input {...common} type="file" accept={LOGO_TYPES.join(",")} className="sr-only" onChange={(e) => onFile(e.target.files?.[0]?.name ?? "")} />
        </label>
      ) : (
        <input
          {...common}
          type={f.type === "number" ? "text" : f.type}
          inputMode={f.type === "number" ? "numeric" : f.type === "tel" ? "tel" : undefined}
          autoComplete={f.autoComplete}
          maxLength={f.max}
          placeholder={f.placeholder}
          defaultValue={defaultValue}
          className={inputCls}
        />
      )}
      {f.hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-dim">{f.hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 text-xs text-red-300">{error}</p>}
    </div>
  );
}

function Fallback({ summary, origin, className, onBack }: { summary: string; origin: string; className: string; onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const wa = whatsappHref(summary, origin);
  const copy = async () => {
    try { await navigator.clipboard.writeText(summary.replace(/\*/g, "")); setCopied(true); } catch { /* sem permissão */ }
  };
  return (
    <div className={`card p-6 sm:p-8 ${className}`} role="status">
      <h3 className="text-lg font-semibold text-white">Falta só um passo para enviar</h3>
      <p className="mt-2 text-sm leading-relaxed text-mute">
        Seu pedido está pronto. Envie a mensagem abaixo por um dos canais da Innovai para concluir o atendimento.
      </p>
      <pre className="mt-5 max-h-60 overflow-auto whitespace-pre-wrap rounded-xl border border-line bg-black/40 p-4 font-sans text-[0.82rem] leading-relaxed text-white/80">{summary.replace(/\*/g, "")}</pre>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label={`fallback_${origin}`} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-semibold text-black">
            <MessageCircle className="size-4" aria-hidden /> Enviar pelo WhatsApp
          </a>
        )}
        <button type="button" onClick={copy} className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold text-white hover:border-lime/50">
          <Copy className="size-4" aria-hidden /> {copied ? "Mensagem copiada" : "Copiar mensagem"}
        </button>
        <a href={site.contact.instagram.url} target="_blank" rel="noopener noreferrer" data-track="instagram_click" data-track-label={`fallback_${origin}`} className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold text-white hover:border-lime/50">
          <Instagram className="size-4" aria-hidden /> Enviar no Instagram
        </a>
      </div>
      <button type="button" onClick={onBack} className="mt-5 text-xs text-dim underline underline-offset-2 hover:text-white">Voltar e editar</button>
    </div>
  );
}
