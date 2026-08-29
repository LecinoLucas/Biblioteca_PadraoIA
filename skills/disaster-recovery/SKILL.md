---
name: disaster-recovery
description: Planejamento de recuperação de desastres, definição de RPO/RTO e automação de testes de restore.
---

# Objetivo
Garantir a continuidade de negócios e a capacidade de restaurar sistemas e dados em caso de falha catastrófica.

# Quando Usar
- Definição de políticas de infraestrutura, backup e continuidade operacional.
- Auditorias periódicas de resiliência e recuperação de desastres.

# Regras Específicas
- Definir formalmente os objetivos de **RPO** (perda tolerável de dados) e **RTO** (tempo de recuperação).
- Backups devem ser automatizados com replicação geográfica ou em provedor secundário.
- **Backup não testado não é backup**: É obrigatório automatizar testes periódicos de restauração (restore).
- Manter plano de contingência e runbooks de recuperação documentados.

# Processo Passo a Passo
1. **Definição de RPO e RTO**: Estabelecer os limites aceitáveis com os stakeholders do negócio.
2. **Configuração de Backup Contínuo**: Configurar snapshots diários e arquivamento de WAL (Point-In-Time Recovery).
3. **Pipeline de Teste de Restore**: Criar job automatizado que restaura o backup semanalmente em banco efêmero e roda validação de integridade.
4. **Documentação de Runbook**: Escrever o passo a passo exato para recuperação em caso de pane geral.

# Checklist de Verificação
- [ ] Os limites de RPO e RTO estão formalizados?
- [ ] O processo de restore é testado de forma automatizada e regular?
- [ ] Os backups estão armazenados em local seguro com isolamento de acesso?

# Critérios de Conclusão
Plano de Disaster Recovery validado com restauração comprovada dentro dos parâmetros de RPO e RTO.
