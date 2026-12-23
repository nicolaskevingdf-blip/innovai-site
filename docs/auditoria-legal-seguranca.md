# Auditoria legal e de segurança do site (22/12/2026)

Base: LGPD (Lei 13.709/2018), Guia de Cookies da ANPD, Resolução CD/ANPD 2/2022, Marco Civil da Internet (Lei 12.965/2014), CDC (Lei 8.078/1990), Decreto 7.962/2013 (comércio eletrônico), Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63).

## Situação encontrada e o que foi feito

| Item | Antes | Agora |
|---|---|---|
| Política de privacidade | Resumo de 5 itens, sem bases legais, operadores, transferência internacional, prazos ou canal claro | Completa: controlador, dados, bases legais (art. 7º), operadores (Vercel, Resend, Google, Meta), transferência (art. 33, IX), prazos, direitos (art. 18), ANPD, segurança, menores, alterações |
| Política de cookies | Não existia | Página /cookies. O site não grava cookies; usa só 1 marcação local estritamente necessária |
| Aviso de cookies | Não existia | Aviso informativo com "Entendi" e link (consentimento não é exigido porque não há cookies não essenciais) |
| Termos de uso | Não existiam | Página /termos: preços, imagens, personalizados, arrependimento (art. 49 CDC), garantia (art. 26), propriedade intelectual, foro do consumidor |
| Rodapé | Só "Privacidade" | Links Privacidade, Termos, Cookies + espaço para razão social, CNPJ e endereço |
| Formulários | Aviso com link para privacidade | Aviso com termos + privacidade; assunto "Privacidade e dados pessoais (LGPD)" no contato |
| Rastreadores de terceiros | Nenhum (verificado) | Nenhum |
| Cabeçalhos de segurança | HSTS, nosniff, X-Frame-Options, Referrer, Permissions | + Content-Security-Policy e Cross-Origin-Opener-Policy |
| Formulário (API) | Validação, honeypot, limite por IP, escape de HTML | Mantido (adequado) |
| Acessibilidade (WCAG AA, axe) | 10 falhas de contraste em ilustrações | 0 falhas em 12 páginas |
| Página interna /previa-placas | noindex | noindex + bloqueada no robots.txt |
| Travessões nos textos | 25 | 0 |

## Pendências que dependem do dono do site

1. **Razão social, CNPJ e endereço** (Decreto 7.962/2013, art. 2º): obrigatórios em site que oferta produtos. Preencher na Vercel: `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_CNPJ`, `NEXT_PUBLIC_ADDRESS`.
2. **E-mail de privacidade** (opcional, recomendado): `NEXT_PUBLIC_PRIVACY_EMAIL`. Hoje o canal é WhatsApp + formulário.
3. **Confirmar porte**: a política diz que a Innovai é agente de pequeno porte (dispensada de encarregado). Se não for (ex.: faturamento acima do limite de EPP), indicar um encarregado.
4. **Confirmar prazo de 12 meses** para apagar contatos que não viraram pedido, e cumprir na caixa de e-mail.
5. **Registros de acesso por 6 meses** (Marco Civil, art. 15): o plano atual da Vercel guarda logs por pouco tempo. Para cumprir à risca, é preciso um "log drain" (serviço pago) ou plano com retenção maior.
6. **Revisão por advogado**: textos escritos com base na legislação, mas não substituem parecer jurídico.

## Riscos técnicos baixos, registrados

- `npm audit`: PostCSS (só no build, não roda no site) e Zod 3 (esgotamento de memória com coleções enormes; os formulários só têm textos com limite). Atualizar para Next 16 e Zod 4 numa próxima manutenção.
- CSP usa `'unsafe-inline'` em scripts (necessário para o Next.js estático). Endurecer com nonce exigiria renderização dinâmica.

## Atualização: chat da Nina (23/12/2026)

- O site passou a carregar a janela de chat da Nina (MyChatBot), controlada pelas variáveis `NEXT_PUBLIC_CHAT_ACCOUNT_ID` e `NEXT_PUBLIC_CHAT_WIDGET_ID` na Vercel. Apagar a segunda tira o chat do site.
- O script grava só no armazenamento local (`mcb_user_data`, `mcb_ad_first_expand_seen_v1_…`) para manter a conversa; nenhum cookie e nenhum rastreador de publicidade. Verificado no navegador.
- A CSP libera apenas `storage.googleapis.com` (script e estilo do widget) e `api.mychatbot.app` (mensagens).
- Política de privacidade e de cookies atualizadas: MyChatBot como operador, conversas com IA, retenção e transferência internacional.
