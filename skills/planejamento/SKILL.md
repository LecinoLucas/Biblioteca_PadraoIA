---
name: planejamento
description: Planejamento de escopo, decomposição de tarefas e análise de impacto antes da implementação.
---

# Objetivo
Estruturar o planejamento técnico detalhado para novas demandas, identificando requisitos, entidades afetadas, integrações, riscos e a sequência de execução recomendada.

# Quando Usar
- Ao iniciar uma nova funcionalidade ou refatoração estrutural.
- Ao receber requisitos ambíguos ou de alta complexidade técnica.

# Regras Específicas
- Nunca iniciar a escrita de código de produção antes de concluir o plano.
- Identificar explicitamente todas as entidades de banco e tabelas impactadas.
- Mapear permissões de acesso (`modulo.recurso.acao`) necessárias.
- Estimar limites de tamanho dos novos arquivos (< 300 linhas).

# Processo Passo a Passo
1. **Análise de Requisitos**: Extrair regras de negócio e critérios de aceitação.
2. **Levantamento de Impacto**: Mapear arquivos de backend, frontend, migrations e testes afetados.
3. **Definição de Contratos**: Desenhar DTOs de entrada e contratos de resposta.
4. **Sequenciamento**: Organizar a execução lógica (Banco -> Backend -> Frontend -> Testes).
5. **Revisão com o Usuário**: Apresentar o plano estruturado antes de codificar.

# Checklist de Verificação
- [ ] O objetivo de negócio está claro e delimitado?
- [ ] As entidades e migrations necessárias foram listadas?
- [ ] As novas permissões e perfis foram definidos?
- [ ] O plano de testes (unitários, integração, E2E) foi incluído?
- [ ] Não há ambiguidades ou dependências bloqueantes não resolvidas?

# Critérios de Conclusão
O plano técnico está documentado e pronto para ser executado sem dúvidas operacionais.
