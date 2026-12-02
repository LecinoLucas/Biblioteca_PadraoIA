# LES v3 — Padrão de engenharia (Alphamen)

> **Leia antes de criar ou mudar código.** Este arquivo é curto de propósito: cada regra abaixo é **conferida por máquina** (`node les/les-check.mjs`). Quebrou a regra, o CI fica vermelho e o gancho do Claude Code devolve o erro na hora. Regra que ninguém confere não entra aqui.
> Versão: **LES v3.0.0**. A versão anterior (v2.2.0, em TypeScript/shadcn) está em `legado/v2.2.0/` só como referência; **não siga o legado**.

## As regras (R = regra, LES-xx = quem confere)

| # | Regra | Conferida por |
|---|---|---|
| R1 | **Arquivo pequeno:** meta < 300 linhas, máximo 500. Passou disso, divida por responsabilidade. | LES-01 |
| R2 | **Módulos independentes:** `modules/<nome>/` só usa outro módulo pelo `index.js` dele (ou pelo `shared/`). | LES-02 |
| R3 | **Camadas:** rota (só HTTP) → serviço (regra de negócio) → repositório (único que fala com o banco). Rota nunca importa repositório. | LES-03 |
| R4 | **Cor só por token:** nada de `#hex`, `rgb()`, `hsl()` nas telas; só `var(--token)` do `tokens.css` (claro e escuro). Faltou um token? Crie no `tokens.css`. | LES-04, LES-10 |
| R5 | **Erro da API num formato só:** `{ "success": false, "message": "texto em português" }` (500 leva `requestId`). Detalhes em `docs/CONTRATO_API.md`. | LES-05 |
| R6 | **Id novo é UUID v7** gerado pela aplicação (nada de `cuid()`/`uuid()` v4 no schema). | LES-06 |
| R7 | **Zero segredo no repositório.** Quem gera e cola o segredo é o dono, direto no servidor. | LES-07 |
| R8 | **Sem fila nem Redis antes da hora.** Só com ADR em `docs/decisoes/` citando o pacote e o gatilho medido. | LES-08 |
| R9 | **O projeto carrega o padrão:** `AGENTS.md` na raiz, `CLAUDE.md` com `@AGENTS.md`, decisões em `docs/decisoes/` (um ADR por decisão). | LES-09 |

Regras sem verificador ainda (valem do mesmo jeito, mas dependem de revisão): **R10** Node.js e JavaScript; **R11** back-end e front-end em serviços separados (`<sistema>-api`, `<sistema>-web`; a vitrine é exceção e fica simples); **R12** Prisma para dados (migrations versionadas, índices começando por `tenant_id` em tabela de empresa); **R13** React no front, componentes de base reutilizáveis (botão, janela, tabela, formulário, aviso) e estados de carregando/vazio/erro em toda tela; **R14** texto de interface, mensagens e comentários em português do Brasil.

## Como o padrão é imposto (nada de "lembrar")

1. **Na hora:** o gancho `les/gancho-claude.mjs` roda a cada arquivo que a IA grava e devolve o erro para ela corrigir.
2. **Antes de publicar:** `node les/les-check.mjs` (sai com código 1 se houver erro novo).
3. **No CI:** o mesmo comando, em todo push (`modelos/ci-les.yml`).
4. **Código antigo:** o que já existia fica registrado em `.les/base.json` e **não pode crescer**. Para zerar um item, corrija o arquivo e rode `node les/les-check.mjs --atualizar-base` (a base só diminui). Aumentar a base exige decisão do dono (`--permitir-aumento`).
5. **Exceção pontual:** comentário `// les-ok` na linha, com o motivo. Exceção estrutural: ADR.

## Antes de escrever código novo (para a IA)

1. Leia este arquivo e o `AGENTS.md` do projeto.
2. Procure o que já existe (componente, serviço, token) e **reuse**; só crie se não houver.
3. Siga a estrutura de camadas (R2/R3) desde o primeiro arquivo, não "arrume depois".
4. Rode `node les/les-check.mjs` e mostre o resultado ao terminar. Diga o que **não** foi testado.
5. Dúvida de padrão ou algo que o padrão não cobre: pare e pergunte ao dono; não invente.

## Instalar em um projeto
`node les/instalar.mjs <pasta-do-projeto>` copia o verificador, o gancho do Claude Code, o workflow do CI, o `tokens.css` e um `AGENTS.md`/`CLAUDE.md` iniciais (sem sobrescrever o que já existe), e grava a base do que já existe.

## Mapa
- `les/` verificador (`les-check.mjs`, `regras/`), gancho e instalador. Sem dependências, só Node 20+.
- `modelos/` o que é copiado para os projetos.
- `docs/` contrato de erro e paginação (`CONTRATO_API.md`) e tokens (`TOKENS.md`).
- `legado/v2.2.0/` o LES anterior, arquivado.
