"use client";
import { useSearchParams } from "next/navigation";
import { leadForms } from "@/lib/leads";
import { LeadForm } from "./LeadForm";

/** Formulário de contato que pré-seleciona o assunto vindo do link (?assunto=). */
export function ContactForm() {
  const sp = useSearchParams();
  const raw = (sp.get("assunto") ?? "").toLowerCase();
  const options = leadForms.contato.fields.find((f) => f.name === "assunto")?.options ?? [];
  const match =
    options.find((o) => o.toLowerCase() === raw) ??
    (raw.includes("nfc") || raw.includes("placa") ? "Placa NFC" : raw.includes("finance") ? "Innovai Finance" : raw.includes("fila") ? "Fila Virtual" : raw.includes("agenda") ? "Innovai Agenda" : raw.includes("projet") || raw.includes("automa") ? "Projeto personalizado" : undefined);
  return <LeadForm kind="contato" origin={`contato${raw ? `_${raw.replace(/\W+/g, "-")}` : ""}`} defaults={match ? { assunto: match } : {}} />;
}
