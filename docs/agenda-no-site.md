# Innovai Agenda no site

A página do Innovai Agenda já está pronta no código, mas fica **escondida**:
não aparece no menu, na lista de soluções, no sitemap nem no Google.

Tudo depende de uma variável na Vercel:

- Sem `NEXT_PUBLIC_SHOW_AGENDA`: escondida (situação atual).
- `NEXT_PUBLIC_SHOW_AGENDA=1`: aparece em `/solucoes/innovai-agenda`, na lista de soluções,
  na página Para empresas (barbearias e salões) e no sitemap.

## Onde está cada coisa

- Textos, recursos, planos e perguntas: bloco `AGENDA` em `src/config/products.ts`.
- Prints: `public/prints/agenda/`, tirados da demonstração do próprio app
  (`prototipo/demo.html` no projeto innovai-agenda), com um negócio de exemplo.
- Formulário "Quero usar no meu negócio": tipo `agenda` em `src/lib/leads.ts`.
  Os pedidos chegam pelo mesmo e-mail dos outros formulários.

## Antes de ligar: conferir no app de verdade

O site só pode anunciar o que já existe na versão no ar.

1. **O app tem link público funcionando** (hoje depende de contratar Supabase Pro e Vercel Pro).
2. **Avisos automáticos pelo WhatsApp ligados de verdade.** A página promete confirmação e
   lembrete pelo WhatsApp. Se ainda não estiverem ligados, tire essa promessa dos benefícios,
   dos recursos e das perguntas.
3. **Preços e limites iguais aos do app** (Solo R$ 29,90, Equipe R$ 59,90, Pro R$ 119,90,
   anual, avisos por mês, 14 dias de teste, oferta de fundador com 20 vagas). Se as vagas de
   fundador acabaram, tire a frase da observação dos planos.
4. **Termos e política do Agenda publicados.** Acrescente o link deles em `src/app/termos/page.tsx`,
   junto dos termos do Finance e da Fila Virtual.

## Ao ligar

1. Em `src/config/products.ts`, no bloco do Agenda:
   - preencha `externalUrl` com o endereço do app;
   - troque o botão principal para a tela de cadastro do app
     (ex.: `{ label: "Testar 14 dias grátis", href: "<endereço>/cadastro", id: "agenda_cadastro", external: true }`);
   - se quiser, troque `status` de `"lancamento"` para `"disponivel"`.
2. Na Vercel, crie `NEXT_PUBLIC_SHOW_AGENDA=1` (Production e Preview) e publique de novo.
3. Confira `/solucoes/innovai-agenda` e o `sitemap.xml`, e peça a indexação no Search Console.
4. Ensine a Nina sobre o Agenda (o que é, planos e link).
5. Opcional: acrescente "Agenda" em `src/app/opengraph-image.tsx` (imagem de compartilhamento).

## Para ver antes de ligar

No computador do projeto, monte o site com a variável ligada:

```bash
NEXT_PUBLIC_SHOW_AGENDA=1 npx next build && npx next start
```

e abra `http://localhost:3000/solucoes/innovai-agenda`.
