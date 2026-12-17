# clone-tabnews-ia

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), construída com agentes de IA.

## Stack

- Next.js (App Router) com React
- JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: sobe o build de produção
- `npm run services:up`: sobe o Postgres local no Docker (credenciais em `.env.development`)
- `npm run services:stop` / `npm run services:down`: pausa / remove o container do banco
- `npm test`: faz o build e roda os testes (o banco precisa estar no ar)

## Convenções

- Idioma do projeto: português (pt-BR), tanto na interface quanto nas mensagens de commit

## Testes

- Toda rota (página ou API) precisa de um teste E2E em `tests/e2e/`, que faz requisições ao servidor de verdade (o build de produção que o `tests/global-setup.js` sobe) e usa o banco de verdade, sem mocks.
- Os testes leem as credenciais do `.env.development`, carregado no `vitest.config.mjs`.
