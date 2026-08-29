---
name: observabilidade
description: Setup de logs estruturados JSON, correlationId, métricas Prometheus e health checks.
---

# Objetivo
Instrumentar aplicações para garantir visibilidade total sobre o comportamento em tempo de execução, latência, erros e integridade dos serviços.

# Quando Usar
- Instrumentação de novos módulos e serviços.
- Padronização de logs e configuração de dashboards no Grafana.

# Regras Específicas
- Emitir 100% dos logs em JSON estruturado para `stdout`.
- Propagar `correlationId` em todas as requisições HTTP e logs associados.
- Implementar endpoints obrigatórios `/health/liveness` e `/health/readiness`.
- Nunca registrar credenciais ou dados pessoais sensíveis nos logs.

# Processo Passo a Passo
1. **Configuração do Logger Estruturado**: Utilizar bibliotecas como Winston, Pino ou structlog configuradas para saída JSON.
2. **Middleware de CorrelationId**: Gerar UUIDv4 caso o cliente não envie `X-Correlation-Id` e anexá-lo ao contexto da requisição.
3. **Endpoints de Health Check**: Criar rotas de liveness e readiness verificando conexões ativas.
4. **Métricas HTTP**: Coletar métricas RED (Requisições, Erros, Duração) e expor em `/metrics`.

# Checklist de Verificação
- [ ] Os logs são formatados em JSON e contêm correlationId e timestamp ISO?
- [ ] Os endpoints de liveness e readiness estão funcionando corretamente?
- [ ] Dados sensíveis (senhas, tokens) são mascarados antes da emissão do log?

# Critérios de Conclusão
Aplicação completamente instrumentada e observável por sistemas centralizados de monitoramento.
