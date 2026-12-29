/**
 * Formulários comerciais da Innovai.
 * A mesma definição gera a interface (cliente) e a validação (servidor).
 * Para criar um formulário novo: adicione um `kind` e a lista de campos.
 */
import { z } from "zod";

export type LeadKind = "nfc" | "finance" | "fila" | "agenda" | "projeto" | "contato";

export type FieldType = "text" | "email" | "tel" | "textarea" | "select" | "number" | "url" | "file";

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  max?: number;
  hint?: string;
  /** Ocupa a linha inteira no desktop. */
  full?: boolean;
  autoComplete?: string;
}

const nome: FieldDef = { name: "nome", label: "Nome", type: "text", required: true, max: 80, autoComplete: "name" };
const empresa = (required = false): FieldDef => ({ name: "empresa", label: "Empresa", type: "text", required, max: 100, autoComplete: "organization" });
const whatsapp: FieldDef = { name: "whatsapp", label: "WhatsApp", type: "tel", required: true, placeholder: "(00) 00000-0000", max: 20, autoComplete: "tel" };
const email = (required = false): FieldDef => ({ name: "email", label: "E-mail", type: "email", required, max: 120, autoComplete: "email" });

export const leadForms: Record<LeadKind, { label: string; submit: string; fields: FieldDef[] }> = {
  nfc: {
    label: "Pedido de placa NFC",
    submit: "Solicitar orçamento da placa",
    fields: [
      nome,
      empresa(true),
      whatsapp,
      { name: "tipo", label: "Modelo", type: "select", required: true, options: ["Avaliação no Google", "Instagram", "WhatsApp", "Híbrida: Google + Instagram", "Tripadvisor", "Placa personalizada", "Placa de mesa: cardápio digital", "Bolinha NFC de mesa: cardápio digital", "Cartão de visita digital NFC", "Cartão de avaliação Google", "Chaveiro NFC", "Vários modelos", "Ainda não sei"] },
      { name: "quantidade", label: "Quantidade", type: "number", required: true, placeholder: "1", max: 5 },
      { name: "personalizacao", label: "Personalização", type: "select", options: ["Com minha logo e cores", "Modelo padrão Innovai", "Quero ajuda para definir"] },
      { name: "link", label: "Link de destino", type: "text", max: 300, placeholder: "Link do seu perfil no Google (se tiver)", hint: "Não tem o link? Sem problema, ajudamos a encontrar.", full: true },
      { name: "logo", label: "Logo (opcional)", type: "file", hint: "PNG, JPG, SVG, WEBP ou PDF até 4 MB.", full: true },
      { name: "observacoes", label: "Observações", type: "textarea", max: 1000, full: true },
    ],
  },
  finance: {
    label: "Interesse no Innovai Finance",
    submit: "Quero ser avisado",
    fields: [
      nome,
      email(true),
      { ...whatsapp, required: false, label: "WhatsApp (opcional)" },
      { name: "uso", label: "Uso principal", type: "select", required: true, options: ["Finanças pessoais", "Minha empresa", "Os dois"] },
    ],
  },
  fila: {
    label: "Demonstração da Fila Virtual",
    submit: "Solicitar demonstração",
    fields: [
      nome,
      empresa(true),
      whatsapp,
      { name: "segmento", label: "Segmento", type: "select", required: true, options: ["Restaurante", "Pizzaria ou bar", "Barbearia ou salão", "Clínica", "Evento", "Outro"] },
      { name: "movimento", label: "Atendimentos por dia (aprox.)", type: "select", options: ["Até 30", "30 a 100", "100 a 300", "Mais de 300"] },
      { name: "observacoes", label: "Como é a sua fila hoje?", type: "textarea", max: 1000, full: true },
    ],
  },
  agenda: {
    label: "Interesse no Innovai Agenda",
    submit: "Quero testar",
    fields: [
      nome,
      empresa(true),
      whatsapp,
      { name: "segmento", label: "Ramo", type: "select", required: true, options: ["Manicure ou nail designer", "Barbearia", "Salão de beleza", "Outro"] },
      { name: "equipe", label: "Quantas pessoas atendem", type: "select", options: ["Só eu", "2 a 4", "5 a 10", "Mais de 10"] },
      { name: "observacoes", label: "Como você marca os horários hoje?", type: "textarea", max: 1000, full: true },
    ],
  },
  projeto: {
    label: "Solicitação de projeto",
    submit: "Enviar solicitação",
    fields: [
      nome,
      empresa(),
      whatsapp,
      email(true),
      { name: "tipo", label: "Tipo de projeto", type: "select", required: true, options: ["Aplicativo", "Sistema interno / gestão", "Dashboard", "Automação de processos", "Inteligência artificial", "Integração entre sistemas", "Site", "Outro"] },
      { name: "descricao", label: "Descreva o problema", type: "textarea", required: true, max: 3000, placeholder: "O que acontece hoje, o que atrapalha e o que você gostaria que acontecesse.", full: true },
      { name: "orcamento", label: "Orçamento estimado (opcional)", type: "select", options: ["Ainda não sei", "Até R$ 3 mil", "R$ 3 mil a R$ 10 mil", "R$ 10 mil a R$ 30 mil", "Acima de R$ 30 mil"] },
      { name: "prazo", label: "Prazo desejado (opcional)", type: "select", options: ["Sem pressa", "Até 1 mês", "1 a 3 meses", "Mais de 3 meses"] },
    ],
  },
  contato: {
    label: "Contato pelo site",
    submit: "Enviar mensagem",
    fields: [
      nome,
      whatsapp,
      email(),
      { name: "assunto", label: "Assunto", type: "select", required: true, options: ["Placa NFC", "Innovai Finance", "Fila Virtual", "Projeto personalizado", "Privacidade e dados pessoais (LGPD)", "Outro assunto"] },
      { name: "mensagem", label: "Mensagem", type: "textarea", required: true, max: 2000, full: true },
    ],
  },
};

export const LOGO_MAX_BYTES = 4 * 1024 * 1024;
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/svg+xml", "image/webp", "application/pdf"];

/** Monta o validador Zod de um formulário (campos de texto; arquivos são validados à parte). */
export function schemaFor(kind: LeadKind) {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const f of leadForms[kind].fields) {
    if (f.type === "file") continue;
    let s: z.ZodTypeAny;
    const base = z.string().trim().max(f.max ?? 300, `${f.label}: texto muito longo`);
    switch (f.type) {
      case "email":
        s = base.email("Informe um e-mail válido");
        break;
      case "tel":
        s = base.refine((v) => v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 13, "Informe o WhatsApp com DDD");
        break;
      case "number":
        s = base.regex(/^\d{1,5}$/, "Informe uma quantidade válida").refine((v) => Number(v) >= 1, "Mínimo de 1 unidade");
        break;
      case "select":
        s = base.refine((v) => (f.options ?? []).includes(v), `Escolha uma opção em ${f.label}`);
        break;
      default:
        s = f.required ? base.min(2, `Preencha ${f.label}`) : base;
    }
    if (!f.required) s = z.union([z.literal(""), s]).optional();
    shape[f.name] = s;
  }
  return z.object(shape);
}

/** Texto legível do pedido (usado no e-mail e na mensagem de WhatsApp de contingência). */
export function leadSummary(kind: LeadKind, data: Record<string, string>, origin?: string): string {
  const lines = [`*${leadForms[kind].label}*`];
  for (const f of leadForms[kind].fields) {
    if (f.type === "file") continue;
    const v = (data[f.name] ?? "").trim();
    if (v) lines.push(`${f.label.replace(/ \(opcional\)/, "")}: ${v}`);
  }
  if (origin) lines.push(`Origem: ${origin}`);
  return lines.join("\n");
}
