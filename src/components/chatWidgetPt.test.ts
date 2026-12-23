import { describe, expect, it } from "vitest";
import { translate } from "./chatWidgetPt";

describe("tradução do chat", () => {
  it("traduz textos fixos e tempos", () => {
    expect(translate("Send us a message")).toBe("Envie uma mensagem");
    expect(translate("  Home ")).toBe("  Início ");
    expect(translate("5m ago")).toBe("há 5 min");
    expect(translate("Rate the conversation from 1 to 5")).toBe("Avalie a conversa de 1 a 5");
  });
  it("não mexe em mensagens da Nina nem em texto já traduzido", () => {
    expect(translate("Oi! Eu sou a Nina")).toBeNull();
    expect(translate("Envie uma mensagem")).toBeNull();
    expect(translate("")).toBeNull();
  });
});
