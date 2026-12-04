# Perfis de linguagem (LES v3)

O LES **não obriga uma linguagem**. A regra é: **a escolha é do dono, fica registrada** (`.les/projeto.json` → `"api": "node"` ou `"python"`, mais um ADR com o motivo) e **cada linguagem segue o seu perfil**, com as melhores práticas dela. As regras universais (R1 a R9) valem para as duas.

## Regras que valem em qualquer linguagem
Arquivo pequeno · módulos pelo `__init__`/`index` · rota → serviço → repositório · erro `{ success: false, message }` (+ `requestId` no 500) · `X-Request-Id` em toda resposta · UUID v7 nos ids · zero segredo · sem fila antes da hora · `AGENTS.md`/ADRs. O verificador lê **JavaScript e Python**.

## Perfil Node.js (`novo.mjs sistema <nome>`)
| Tema | Escolha | Por quê |
|---|---|---|
| Módulos | ESM (`"type": "module"`), Node 22 | padrão atual da plataforma |
| HTTP | Fastify 5 + `@fastify/helmet` | rápido, validação e logs embutidos (ADR 0013 do control-plane); cabeçalhos de segurança de fábrica |
| Log | `pino` (JSON estruturado, com `requestId`) | rápido e fácil de ler em produção |
| Validação de entrada | `zod` nas bordas (quando a rota recebe dados) | erro de campo em português no formato do contrato |
| Dados | Prisma (migrations versionadas; o que o Prisma não expressa vai à mão na migration) | um jeito só de acessar e versionar o banco |
| Testes | `node:test` + `fetch` + `fast-check` (propriedade) + Stryker (mutação); Playwright + axe no site | ver `docs/TESTES.md` |
| Qualidade | ESLint (flat config), CI roda lint + teste | |
No modelo já vêm: ESM, Fastify, `@fastify/helmet`, `pino`, ESLint, testes de contrato. `zod` e Prisma entram quando a primeira rota com dados e o banco aparecem.

## Perfil Python (`novo.mjs sistema <nome> --api python`)
| Tema | Escolha | Por quê |
|---|---|---|
| Versão | Python 3.13 (mínimo 3.11) | |
| HTTP | FastAPI + Uvicorn | validação e documentação automáticas, assíncrono |
| Validação | Pydantic v2 (já vem com o FastAPI) | |
| Dados | SQLAlchemy 2 + Alembic (migrations versionadas) | equivalente ao Prisma no mundo Python |
| Testes | `pytest` + `TestClient` + `pytest-cov` (mínimo 90%) + Schemathesis (contrato) + `hypothesis` | ver `docs/TESTES.md` |
| Qualidade | `ruff` (lint e formato), CI roda `ruff` + `pytest` | |
| Erros | handlers que convertem `HTTPException`, validação e exceção interna para o contrato | o padrão do FastAPI (`{"detail": ...}`) **não** é o nosso |
No modelo já vêm: FastAPI, handlers de erro no contrato, `X-Request-Id`, módulo exemplo (`routes → service → repository`), `pytest` e `ruff`. SQLAlchemy/Alembic entram com o primeiro banco.

## Site (as duas linguagens)
React + Vite + React Router + `tokens.css` + **kit de componentes** em `src/ui/` + **PWA** (`vite-plugin-pwa`). O modelo (`novo.mjs`) já entrega:
- **Estrutura de tela** (`Casca`): menu lateral no computador, gaveta no celular, botão de tema claro/escuro, botão "Instalar app", aviso quando fica sem internet.
- **Kit:** botão (4 variantes, carregando), campo e interruptor (rótulo, ajuda e erro ligados à acessibilidade), janela e confirmação (sobre o `<dialog>`), avisos rápidos, tabela que vira cartões no celular, paginação, busca com atraso, esqueleto, estado vazio, insígnia.
- **Tela de exemplo completa** (`paginas/Itens.jsx`): listar, buscar e paginar (na URL), criar e editar na janela, apagar com confirmação, os três estados (carregando, vazio, erro) e mensagens de erro da API em português. **Copie o jeito dela.**
- **PWA:** manifest, ícones 192/512/maskable e `apple-touch-icon` (placeholders: troque pelos do sistema), service worker com atualização automática, casca em cache e dados da API com "rede primeiro, cópia em cache sem internet".
- **Regras:** telas só com o kit (LES-12), cor só por token (LES-04), sistema sempre PWA (LES-13). Mudou o visual? Muda o `tokens.css` e o kit, **uma vez**.

## Adicionar uma linguagem nova
1. Modelo em `modelos/api-<linguagem>/` (estrutura de módulos, handlers de erro no contrato, testes, `_ci.yml`).
2. Ensinar o verificador a ler: extensão em `les/nucleo.mjs`, camadas em `regras/camadas.mjs`, erro em `regras/erros.mjs`, dependências de fila em `regras/filas.mjs`.
3. Entrada neste arquivo e teste em `les/les.test.mjs`.
