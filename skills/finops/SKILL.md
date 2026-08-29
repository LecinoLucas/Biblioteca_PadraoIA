---
name: finops
description: Monitoramento, rastreamento e otimização de custos de IA, cloud, armazenamento e terceiros.
---

# Objetivo
Estabelecer controle financeiro contínuo sobre o consumo de recursos de nuvem, APIs externas e modelos de IA.

# Quando Usar
- Ao implementar funcionalidades que consom LLMs ou APIs pagas por requisição/token.
- Na definição de políticas de expurgo de dados e armazenamento em nuvem.

# Regras Específicas
- Toda chamada a LLMs deve registrar tokens de prompt, tokens de resposta e custo estimado.
- Configurar limite máximo de custo por requisição e orçamentos mensais por cliente/tenant.
- Armazenamento em nuvem deve possuir políticas de ciclo de vida (ex: migrar arquivos para Cold Storage após 90 dias).

# Processo Passo a Passo
1. **Instrumentação de Chamadas**: Interceptar requisições a APIs pagas para coletar métricas de consumo.
2. **Cálculo de Custos**: Associar tabela de preços do fornecedor aos tokens/requisições consumidos.
3. **Emissão de Logs de FinOps**: Gravar eventos estruturados de custo vinculados ao `tenant_id`.
4. **Alertas de Orçamento**: Configurar alertas automáticos quando o consumo atingir 80% do limite mensal.

# Checklist de Verificação
- [ ] O consumo de tokens e custos de IA está sendo registrado nos logs?
- [ ] Existem limites máximos de gastos configurados para impedir estouro orçamentário?
- [ ] Arquivos pesados possuem regras de expiração ou arquivamento em cold storage?

# Critérios de Conclusão
Visibilidade financeira completa sobre o custo operacional da aplicação por recurso e tenant.
