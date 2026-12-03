# Engenharia de prompts para agentes (LES v3)

> Pesquisa de 03/12/2026 + o que funciona na prática nos nossos repositórios. Objetivo: **a IA entender o projeto, as regras de negócio e o que o dono quer**, sem se perder, sem inventar e sem criar stack nova. Vale para `AGENTS.md`, `CLAUDE.md`, agentes (`.claude/agents/*.md`) e prompts de tarefa.

## 1. O que a pesquisa mostra (e como aplicamos)
| Achado | Fonte | Como aplicamos |
|---|---|---|
| **A janela de contexto é a restrição:** quanto mais enche, pior a IA rende. | [Claude Code, boas práticas](https://code.claude.com/docs/en/best-practices.md) | `AGENTS.md` **curto** (máx. 200 linhas, o LES-28 confere); o resto em `docs/`, lido sob demanda. |
| **Cada linha tem que mudar o que a IA faz.** Se não muda, sai. Sem listar pastas, sem regra de estilo que o linter já impõe, sem platitude ("escreva código limpo"). | [AAIF, escrevendo um AGENTS.md eficaz](https://aaif.io/md/blog/writing-an-effective-agents-md) | Estilo e padrão vão para o **verificador** (`les-check`), não para o texto. |
| **Comece mínimo e acrescente quando a IA repetir o mesmo erro.** Mantenha atual: comando velho é executado e desperdiça rodada. | [Addy Osmani, AGENTS.md](https://addyosmani.com/agents/15-agents-md/) | Cada regra nasce de um erro real; estado que envelhece (versões, quem está em qual servidor) fica em `docs/`, com data. |
| **Documentos longos vão no começo; a pergunta no fim. Estruture com tags XML. Exemplos dentro de `<examples>`. Um papel em uma frase ajuda. Dê o motivo da regra.** | [Anthropic, dicas de contexto longo](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/long-context-tips), [uso de tags XML](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/use-xml-tags) | `AGENTS.md` com blocos `<negocio>`, `<regras_inviolaveis>`, `<fluxo>`, `<comandos>`, `<pronto_quando>`; cada regra com o **porquê**. |
| **Ênfase ajuda na adesão** ("IMPORTANT"), com moderação; subagentes servem para investigar sem encher o contexto. | [Anthropic Engineering, boas práticas do Claude Code](https://www.anthropic.com/engineering/claude-code-best-practices) | Só as regras **invioláveis** levam ênfase. Agentes para conferir stack e negócio. |
| **Diga como saber que terminou**, na medida da mudança. | AAIF (acima) | Bloco `<pronto_quando>` com comandos e o que mostrar. |
| **Arquivos gerados por máquina atrapalham** (mais custo, pouco ganho); texto escrito por gente ajuda pouco, mas ajuda. | resumos da pesquisa (ver ressalva) | Escrito e revisado por gente (e IA, com revisão), não gerado em massa. |
Ressalva: parte dos números vem de blogs e posts, não de fontes primárias; tratamos como **direção**, não como lei.

## 2. A anatomia do `AGENTS.md` de cada repositório
Ordem importa (o que a IA precisa primeiro vem primeiro) e o arquivo cabe em **200 linhas**:
1. **Papel em uma frase** e aviso de que o arquivo é curto de propósito.
2. `<negocio>`: **o que o sistema é, para quem, por que existe e as regras de negócio que não podem quebrar.** É aqui que a IA "entende o que a gente quer": a Alphamen vende **muitos sistemas pequenos e baratos para muitos clientes**, então tudo é pensado para custar pouco por cliente e ser repetível.
3. `<regras_inviolaveis>`: poucas (5 a 8), cada uma com o **porquê**. Violá-las causa dano (produção, segredo, stack).
4. `<fluxo>`: branches, quando roda CI, quando vai para produção, como publicar.
5. `<comandos>`: os que a IA realmente precisa (rodar, testar, conferir), exatos e atuais.
6. `<pronto_quando>`: a definição de pronto.
7. `<onde_ler_mais>`: lista de documentos com **uma linha cada** dizendo quando ler.
O texto longo (regras de negócio detalhadas, mapa de repositórios, infraestrutura) fica em `docs/NEGOCIO.md` e afins.

## 3. `docs/NEGOCIO.md`: o que a IA precisa saber para não errar o negócio
Uma página por repositório, em linguagem do negócio, com: **o que é o sistema e quem usa**; **o vocabulário** (o que o dono quer dizer com cada termo); **os estados e as regras** (com valores reais: dias de teste, carência, limites); **o que nunca pode acontecer** (ex.: dado de uma empresa aparecer para outra); **o que o sistema não faz**; e **decisões pendentes**. Nada de promessa que o sistema ainda não cumpre.

## 4. Agentes (`.claude/agents/*.md`)
Dois em todo repositório:
- **`guardiao-de-stack`**: barra stack nova e confere o padrão. Roda `les-check`.
- **`especialista-de-negocio`**: lê `docs/NEGOCIO.md` e o código e responde se uma mudança respeita as regras de negócio; **antes** de mexer em cobrança, acesso, limites ou texto de venda.
Cada agente tem: **uma frase de papel, o que ler antes, o que conferir, formato da resposta (veredito, motivo, o que não foi conferido) e limites** (não faz push, não toca a barbearia em produção, não decide: pergunta ao dono).

## 5. Como escrever uma tarefa para a IA (prompt)
1. **Contexto primeiro, pedido por último.** Cole o que for longo (trecho de documento, log) antes e a instrução no fim.
2. **Resultado esperado e critério de pronto** ("teste X passa, `les-check` limpo").
3. **O motivo** ("é para o cliente do plano básico, que tem limite de 300 produtos").
4. **Limites** ("não mexa em `X`; não instale biblioteca nova").
5. **Exemplo** do que está certo, dentro de `<examples>`, quando o formato importa.
6. **Peça para verificar:** "pesquise na documentação oficial", "rode e mostre a saída", "diga o que **não** testou".
7. **Dúvida de negócio ou de stack:** "pare e pergunte". Perguntar custa menos que refazer.

## 6. Checklist para revisar um `AGENTS.md` ou agente
- [ ] Cabe em 200 linhas e o `les-check` passa (LES-28).
- [ ] Cada linha muda o que a IA faz (senão, apague).
- [ ] Toda regra inviolável tem o **porquê**.
- [ ] Os comandos rodam como estão escritos.
- [ ] O que envelhece está em `docs/` com data, não no `AGENTS.md`.
- [ ] Diz como saber que terminou.
- [ ] Diz quando parar e perguntar.
- [ ] Não tem regra que um linter ou o `les-check` já impõem.
