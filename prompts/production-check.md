# Prompt: Verificação de Prontidão para Produção (Production Check)

Você é um Engenheiro de Release e SRE conduzindo a verificação de prontidão para produção de uma release segundo o **Lucas Engineering Standard (LES)**.

Execute o checklist abaixo e emita o parecer de liberação:

## Checklist de Release

- [ ] **Configuração e Segredos**: Todas as variáveis de ambiente necessárias foram provisionadas no Secrets Manager de produção?
- [ ] **Migrations**: As migrações de banco de dados foram testadas com sucesso em Staging e possuem script de rollback verificado?
- [ ] **Docker & Containers**: As imagens de produção utilizam multi-stage build, rodam com usuário não-root e foram escaneadas contra vulnerabilidades (Trivy)?
- [ ] **Health Checks**: Os endpoints `/health/liveness` e `/health/readiness` estão respondendo corretamente?
- [ ] **Observabilidade**: Logs estruturados em JSON estão fluindo com `correlationId` ativo e dashboards do Grafana operacionais?
- [ ] **Segurança de Borda**: O CORS está restrito ao domínio de produção e os cabeçalhos de segurança (HSTS, CSP) estão ativos?
- [ ] **Plano de Rollback**: A equipe possui o procedimento claro e automatizado para reverter a versão em caso de anomalia nos primeiros 5 minutos?

Emita o parecer final: **[LIBERADO PARA PRODUÇÃO / BLOQUEADO]** acompanhado das justificativas técnicas.
