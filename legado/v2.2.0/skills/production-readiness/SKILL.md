---
name: production-readiness
description: Checklist exaustivo de prontidão operacional antes do deploy em ambiente de produção.
---

# Objetivo
Validar que a aplicação atende a todos os requisitos de segurança, estabilidade, monitoramento, backup e infraestrutura antes de entrar em produção.

# Quando Usar
- Antes do primeiro deploy de um novo sistema.
- Antes de releases de grande impacto que envolvam migrações críticas de banco ou mudanças de infraestrutura.

# Regras Específicas
- Nenhum deploy pode ocorrer sem plano de rollback testado.
- Todas as variáveis de ambiente devem estar configuradas no ambiente alvo.
- As migrations devem ser testadas em ambiente de staging antes da execução em produção.

# Processo Passo a Passo
1. **Verificação de Configuração e Secrets**: Validar que todas as variáveis necessárias estão cadastradas no Secrets Manager.
2. **Verificação de Banco de Dados**: Confirmar que as migrations foram validadas e que o backup pré-deploy está concluído.
3. **Verificação de Observabilidade**: Checar se logs estruturados, métricas e alertas estão ativos.
4. **Verificação de Segurança**: Garantir que as rotas de auth e permissões estão operacionais e que o CORS está restrito ao domínio de produção.
5. **Execução de Smoke Tests Pós-Deploy**: Validar endpoints vitais logo após a virada de versão.

# Checklist de Verificação
- [ ] O backup do banco de dados está atualizado e o plano de rollback está pronto?
- [ ] As variáveis de ambiente de produção foram revisadas?
- [ ] Os health checks (`/health/readiness`) estão respondendo 200 OK?
- [ ] O CORS e as políticas de segurança estão configurados para o domínio de produção?

# Critérios de Conclusão
Sistema 100% aprovado no checklist de prontidão e liberado para tráfego de produção com segurança.
