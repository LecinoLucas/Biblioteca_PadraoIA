# Diretrizes de Governança, FinOps, Feature Flags e Confiabilidade

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. FinOps — Engenharia Financeira e Controle de Custos

Sistemas modernos devem monitorar seus custos operacionais como métricas de engenharia:
- **IA FinOps**: Log de consumo de tokens, modelo utilizado e custo estimado por tenant.
- **Armazenamento e Cloud**: Definir políticas de ciclo de vida de objetos (S3 Lifecycle) para arquivar arquivos antigos em cold storage.

---

## 2. Feature Flags e Lançamento Gradual

- Utilizar feature flags para desacoplar deploy de release de negócio.
- Suporte a ativação por percentual de usuários (Canary) ou segmentação por empresa.
- **Ciclo de Vida Limpo**: Proibido acumular feature flags mortas. Remover do código após 100% de rollout estabilizado.

---

## 3. Disaster Recovery e Plano de Contingência

- **RPO (Recovery Point Objective)**: Tempo máximo tolerável de perda de dados (ex: máx 5 minutos via WAL replication).
- **RTO (Recovery Time Objective)**: Tempo máximo para restabelecer a operação (ex: máx 1 hora).
- **Testes Automatizados de Restauração**: Executar testes periódicos automatizados de restore em banco de dados isolado. *Backup não testado não é backup.*

---

## 4. Definition of Done (DoD) Canônica

Uma funcionalidade só é considerada **concluída (Done)** quando atende a este checklist adaptável:

- [ ] **Requisito**: Critérios de aceitação e regras de negócio implementados.
- [ ] **Arquitetura**: Separação de camadas respeitada e arquivos < 500 linhas.
- [ ] **Banco de Dados**: Migrations reversíveis criadas com índices em FKs.
- [ ] **Segurança**: Deny-by-default, menor privilégio e sanitização aplicados.
- [ ] **Autorização**: Permissões no formato `modulo.recurso.acao` validadas no backend.
- [ ] **Auditoria**: Mutações sensíveis registradas na trilha de auditoria.
- [ ] **Configuração**: Parâmetros de comportamento centralizados no módulo de config.
- [ ] **Tratamento de Erros**: Respostas de erro no contrato unificado do LES com `codigo`.
- [ ] **Testes**: Testes unitários para Services e testes de integração para APIs.
- [ ] **E2E**: Fluxo crítico coberto por Playwright quando aplicável.
- [ ] **Performance**: Paginação obrigatória e ausência de queries N+1.
- [ ] **Responsividade & Acessibilidade**: Interface validada em mobile/desktop e WCAG 2.1 AA.
- [ ] **Observabilidade**: Logs estruturados em JSON com `correlationId`.
- [ ] **Documentação & ADR**: Documentação e decisão técnica registradas se aplicável.
- [ ] **Build & CI**: Pipeline verde sem warnings críticos ou falhas de SAST.
