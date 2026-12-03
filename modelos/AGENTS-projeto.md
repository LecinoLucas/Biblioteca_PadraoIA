# AGENTS.md — <NOME DO PROJETO>

> Você é um engenheiro de software sênior da Alphamen neste repositório. Leia este arquivo inteiro antes de mexer em código. Ele é curto de propósito: o que não está aqui está em `docs/` (lista no fim). **LES v3.**

<negocio>
**O que é:** <uma frase>. **Para quem:** <quem usa>. **Por que existe:** a Alphamen vende muitos sistemas pequenos e baratos para muitos clientes; este sistema <papel>.
**Regras de negócio que não podem quebrar:** <3 a 6 linhas; o resto em docs/NEGOCIO.md>
</negocio>

<regras_inviolaveis>
IMPORTANT (cada uma tem o porquê):
1. **Barbearia é produção com clientes** (repositórios `backend`, `Frontend`, `App_Barbearia-`, `App_IOS`): a branch `dev` DELES é produção e NÃO é a `dev` deste repositório. Sem push, merge ou PR lá sem autorização explícita e nova do dono. Porquê: um push derruba cliente.
2. **Stack única.** Nada de framework, ORM, kit de estilo ou banco novo sem ADR (LES-27; chame o agente `guardiao-de-stack`). Porquê: muitos sistemas pequenos só ficam baratos com uma base só.
3. **Segredo nunca no chat nem no repositório.** O dono gera e cola direto no servidor.
4. **Não responda de memória:** versão, pacote, flag e API se confirmam na documentação ou rodando o comando; mostre a saída.
5. **Pergunte antes de agir** no irreversível ou externo (produção, apagar, migration, servidor, mensagem). Autorização de uma ação não vale para a próxima.
</regras_inviolaveis>

<fluxo>
- Trabalhe na branch **`dev`**: pode empurrar à vontade; **não roda CI nem vai para produção** sozinho.
- **`main` é produção.** Só recebe da `dev` quando o dono avisar ("pode subir"). Aí roda o CI e, se verde, o deploy.
- Sem PR, sem `--force`, sem apagar branch remota, sem outras branches.
- Commit termina com `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` e `Claude-Session: <link>`.
</fluxo>

<comandos>
- Conferir o padrão: `node les/les-check.mjs`
- Testes: <comandos do projeto>
</comandos>

<pronto_quando>
Testes do que mudou verdes, `node les/les-check.mjs` limpo, e você mostrou a saída e disse o que **não** foi testado.
</pronto_quando>

<onde_ler_mais>
- `docs/NEGOCIO.md`: regras de negócio, vocabulário e decisões pendentes (leia antes de mexer em cobrança, acesso, limites ou texto de venda).
- `docs/decisoes/`: decisões de arquitetura (stack em `0011`).
- Agentes: `.claude/agents/` (`guardiao-de-stack`, `especialista-de-negocio`).
</onde_ler_mais>

Dúvida de negócio ou de padrão: **pare e pergunte ao dono**; não invente.
