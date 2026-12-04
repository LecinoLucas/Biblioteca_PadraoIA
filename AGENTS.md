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

**Linguagem não é imposta, é decidida e registrada.** Node.js ou Python (declare em `.les/projeto.json` → `"api"`, com ADR). Qualquer que seja, **siga o perfil dela** em `docs/PERFIS.md` (melhores bibliotecas e práticas). O verificador lê JavaScript e Python.

Regras com verificador parcial ou por revisão (valem do mesmo jeito): **R10** tipo do projeto declarado em `.les/projeto.json`: `sistema` (API + site separados), `site-estatico` (exceção com ADR) ou `biblioteca`; **a IA não escolhe o tipo: se não estiver claro, pergunta antes de criar arquivo** (LES-11 confere a forma); **R11** telas só com o kit de componentes `src/ui/` (LES-12); **R16** padrões de código: nada de erro engolido (LES-14), `process.env`/`os.environ` só no arquivo de configuração (LES-15), rota valida a entrada (LES-16), lista com paginação (LES-17), SQL nunca montado por texto (LES-18), módulo com teste (LES-19), função pequena (LES-20) e log estruturado em vez de `console.log`/`print` (LES-21); **R17** testes de verdade (`docs/TESTES.md`): sem espera fixa (LES-22), sem `.only`/`skip` mudo (LES-23), todo teste confere algo (LES-24), locators por papel/rótulo (LES-25), todo sistema com teste de ponta a ponta (LES-26); cobertura não basta: mutação nos serviços; **R18** **não criar stacks diferentes:** framework, ORM, kit de estilo ou banco fora da stack de referência (Node + Fastify + Prisma + Zod + PostgreSQL; React + Vite + Tailwind + React Query; FastAPI + SQLAlchemy) só com ADR que cite o pacote (LES-27); **R15** todo sistema é **PWA** (instalável, abre sem internet, aviso de offline): manifest, ícones 192/512/maskable e service worker (LES-13); **R12** dados com ORM e migrations versionadas (Prisma no Node, SQLAlchemy + Alembic no Python), índices começando por `tenant_id` em tabela de empresa; **R13** toda tela trata carregando, vazio e erro; **R14** texto de interface, mensagens e comentários em português do Brasil.

## Como o padrão é imposto (nada de "lembrar")

1. **Na hora:** o gancho `les/gancho-claude.mjs` roda a cada arquivo que a IA grava e devolve o erro para ela corrigir.
2. **Antes de publicar:** `node les/les-check.mjs` (sai com código 1 se houver erro novo).
3. **No CI:** o mesmo comando, em todo push (`modelos/ci-les.yml`).
4. **Código antigo:** o que já existia fica registrado em `.les/base.json` e **não pode crescer**. Para zerar um item, corrija o arquivo e rode `node les/les-check.mjs --atualizar-base` (a base só diminui). Aumentar a base exige decisão do dono (`--permitir-aumento`).
5. **Exceção pontual:** comentário `// les-ok` na linha, com o motivo. Exceção estrutural: ADR.

## Antes de escrever código novo (para a IA)

1. Leia este arquivo e o `AGENTS.md` do projeto.
2. Procure o que já existe (componente, serviço, token) e **reuse**; só crie se não houver. **Antes de adicionar framework, biblioteca grande ou sistema novo, chame o agente `guardiao-de-stack`** (`.claude/agents/guardiao-de-stack.md`).
3. Siga a estrutura de camadas (R2/R3) desde o primeiro arquivo, não "arrume depois".
4. **Não responda de memória:** versão de biblioteca, nome de pacote, flag de comando e API se confirmam na documentação oficial ou rodando o comando (mostre a saída). Inventar é pior que dizer "não sei".
5. Rode `node les/les-check.mjs` e os testes e mostre o resultado ao terminar. Diga o que **não** foi testado.
6. Dúvida de padrão ou algo que o padrão não cobre: pare e pergunte ao dono; não invente.

## Começar um projeto novo (sempre assim)
`node les/novo.mjs sistema <nome> [--api node|python]` cria `<nome>-api` + `<nome>-web` **já na forma certa** (módulos, contrato de erro, tokens, kit, testes, CI, AGENTS.md, gancho) e passando no LES. **A IA nunca monta a estrutura do zero.**

## Instalar em um projeto que já existe
`node les/instalar.mjs <pasta-do-projeto> [--tipo sistema]` copia o verificador, o gancho do Claude Code, o workflow do CI, o `tokens.css` e um `AGENTS.md`/`CLAUDE.md` iniciais (sem sobrescrever o que já existe), e grava a base do que já existe.

## Mapa
- `les/` verificador (`les-check.mjs`, `regras/`), gerador (`novo.mjs`), instalador e gancho. Sem dependências, só Node 20+.
- `modelos/` o que é copiado para os projetos.
- `docs/` contrato de erro e paginação (`CONTRATO_API.md`), tokens (`TOKENS.md`) e perfis de linguagem (`PERFIS.md`).
- `legado/v2.2.0/` o LES anterior, arquivado.
