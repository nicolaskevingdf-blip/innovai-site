# Chat da Nina no site

O chat é o widget do MyChatBot (assistente 67134, widget `innovai-site`).

## Onde fica cada coisa

- `src/components/ChatWidget.tsx` carrega o widget. Se faltar a variável `NEXT_PUBLIC_CHAT_WIDGET_ID` na Vercel, o chat some do site.
- `src/components/chatWidgetPt.ts` faz três ajustes por cima do widget do MyChatBot:
  - traduz a janela para o português (o widget não tem português);
  - abre direto na conversa com um toque, sem mostrar o cartão nem a tela inicial;
  - no celular, sobe o botão do chat quando ele ficaria em cima de um botão grande da página.

Esses ajustes dependem dos textos e do jeito como o widget funciona hoje. Se o MyChatBot mudar o widget, eles podem quebrar.

## Teste automático

`scripts/chat-check.mjs` abre o site publicado como um iPhone, toca no botão, confere se a conversa abriu em português e se o botão de fechar funciona. Não manda mensagem para a Nina, então não gasta respostas do plano.

Roda todo dia às 10h17 (Brasília) pelo GitHub Actions (`.github/workflows/chat-check.yml`). Se falhar, o GitHub manda e-mail para o dono do repositório, e o print da tela fica salvo na execução.

Para rodar na hora: no GitHub, abra **Actions**, escolha **Chat da Nina funcionando** e clique em **Run workflow**.

## Se o teste falhar

1. Abra o site no celular e teste o chat.
2. Se o chat não abre ou aparece em inglês, o MyChatBot mudou o widget: os textos em `chatWidgetPt.ts` precisam ser atualizados.
3. Para tirar o chat do site enquanto isso, apague a variável `NEXT_PUBLIC_CHAT_WIDGET_ID` na Vercel e faça um novo deploy.
