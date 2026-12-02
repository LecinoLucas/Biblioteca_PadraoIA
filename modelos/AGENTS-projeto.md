# AGENTS.md — <NOME DO PROJETO>

> **LES v3.** Antes de criar ou mudar código, leia as regras do padrão em `les/` (`node les/les-check.mjs` confere tudo) e as regras abaixo, específicas deste projeto.

## Padrão (LES v3, resumo)
R1 arquivo ≤ 500 linhas · R2 módulos só pelo `index.js` · R3 rota → serviço → repositório · R4 cor só por `var(--token)` · R5 erro `{ success: false, message }` · R6 UUID v7 nos ids novos · R7 zero segredo no código · R8 sem fila/Redis sem ADR · R9 `AGENTS.md`, `CLAUDE.md` e ADRs em dia.
O texto completo está no repositório do LES (`AGENTS.md`). **Em conflito, vale o LES.**

## Este projeto
- O que é: <preencher>
- Branch de trabalho e produção: <preencher>
- Como testar antes de publicar: `node les/les-check.mjs` e <comandos de teste do projeto>
- O que não mexer sem pedir: <preencher>
