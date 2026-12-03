# LES v3 — o padrão que se impõe sozinho

O LES (Lecino Lucas Engineering Standard) existe para um problema: **a cada código novo, a IA (ou a gente) perde o padrão**. A versão anterior era um livro de regras que a IA "lembrava" ou não. A v3 inverte: **poucas regras, todas conferidas por máquina**.

| | v2.2.0 (arquivada em `legado/`) | v3 |
|---|---|---|
| Regras | ~1.700 linhas em 40 skills | 9 regras conferidas + 5 de revisão, em um `AGENTS.md` curto |
| Quem confere | ninguém (o `check` só via se os arquivos existiam) | `les/les-check.mjs` lê o código; CI e gancho do Claude Code barram |
| Padrão | TypeScript, shadcn, `src/modulos/`, erro `{sucesso, codigo}` | Node **ou** Python (cada um com seu perfil), tokens CSS, `modules/`, erro `{success, message}` |
| Código antigo | sem tratamento | `.les/base.json`: o que já existe não cresce |

## Projeto novo: já nasce certo
```bash
node les/novo.mjs sistema minha-loja --api node     # ou --api python
```
Cria `minha-loja-api` + `minha-loja-web` (módulos, contrato de erro, **menu lateral, kit de componentes, tela de exemplo completa com CRUD, tema claro/escuro, PWA instalável que abre sem internet**, testes (por HTTP, de propriedade, de contrato, de mutação e de ponta a ponta com acessibilidade), CI, AGENTS.md, gancho). Node ou Python: a escolha é sua, cada uma com o seu perfil ([`docs/PERFIS.md`](./docs/PERFIS.md)).

## Usar em um projeto que já existe
```bash
node les/instalar.mjs /caminho/do/projeto   # copia verificador, gancho, CI, tokens, AGENTS.md; grava a base
cd /caminho/do/projeto && node les/les-check.mjs
```
Só precisa de Node 20+. Sem dependências.

## O que é conferido
| Id | Regra |
|---|---|
| LES-01 | arquivo com no máximo 500 linhas (aviso a partir de 300) |
| LES-02 | módulo só usa outro módulo pelo `index.js` |
| LES-03 | rota não importa repositório |
| LES-04 / 10 | cor só por token; existe `tokens.css` |
| LES-05 | erro da API como `{ success: false, message }` |
| LES-06 | id novo UUID v7 (sem `cuid()`/`uuid()` no schema) |
| LES-07 | nenhum segredo no código |
| LES-08 | fila/Redis só com ADR |
| LES-09 | `AGENTS.md`, `CLAUDE.md` com `@AGENTS.md`, `docs/decisoes/` |
| LES-11 | forma do projeto = tipo declarado (`sistema` = API + site separados; não vira página estática solta) |
| LES-12 | telas só com o kit de componentes (sem `<button>` cru nem `style={{}}`) |
| LES-13 | todo sistema é PWA (manifest + service worker) |
| LES-27 | stack de referência: framework, ORM, kit de estilo ou banco novo só com ADR (e o agente `guardiao-de-stack` para conferir antes) |
| LES-22 a 26 | testes de verdade: sem espera fixa, sem `.only`/skip mudo, todo teste confere algo, locators por papel, sistema com e2e ([`docs/TESTES.md`](./docs/TESTES.md)) |
| LES-14 a 21 | padrões de código: erro engolido, `process.env` só na config, rota valida a entrada, lista paginada, SQL seguro, módulo com teste, função pequena, log estruturado |

Cada erro vem com **por quê, errado, certo, onde copiar e como conferir**.

Cada erro mostra arquivo, linha e **como corrigir**. Texto completo das regras: [`AGENTS.md`](./AGENTS.md).

## Testes
`node --test les/les.test.mjs` (cada regra tem caso que falha e caso que passa, mais a base e o instalador de ponta a ponta no CI do projeto).

## Histórico
A v2.2.0 completa (skills, prompts, CLI `@lecinolucas/les`, templates) está em [`legado/v2.2.0/`](./legado/v2.2.0/). Não é mais mantida.
