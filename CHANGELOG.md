# Changelog

Todas as alterações notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning (SemVer)](https://semver.org/lang/pt-BR/).

## [1.1.0] - 2026-08-29

### Adicionado
- **Arquitetura Modular Monolith como Padrão**: Definição do monólito modular como arquitetura padrão com regras estritas de fronteiras entre módulos e contratos públicos.
- **Princípio Central de Evolução**: Introdução do lema *Design for evolution, not for imaginary scale* e do modelo de **Horizontes de Arquitetura (H1, H2, H3)**.
- **Regra Anti-Overengineering**: Exigência de justificativa explícita antes da adoção de tecnologias complexas (microserviços, Kafka, Redis avançado, Kubernetes).
- **Caminho de Extração para Microservices**: Critérios objetivos baseados em métricas reais para desmembramento futuro de módulos.
- **Arquitetura Orientada a Eventos (EDA)**: Diretrizes completas em `docs/eventos.md` cobrindo eventos de domínio, eventos de integração, produtores, consumidores, ordenação, idempotência e DLQs.
- **Idempotência e Concorrência**: Especificação em `docs/idempotencia-e-concorrencia.md` com padrão `idempotencyKey`, Optimistic/Pessimistic Locking e Locks Distribuídos.
- **Multi-Tenant e Multiempresa**: Especificação em `docs/multi-tenant-e-multiempresa.md` cobrindo Shared DB / Shared Schema, Separate Schema e Separate DB, além da hierarquia `Usuário -> Empresa -> Filial -> Módulo -> Recurso -> Ação`.
- **IA como Provider Agnóstico**: Especificação em `docs/arquitetura-de-ia.md` desacoplando regras de negócio de SDKs proprietários, com interface `ProvedorIA`, fallback automático, parametrização dinâmica e FinOps de tokens.
- **Escalabilidade Horizontal e Resiliência**: Especificação em `docs/escalabilidade-e-resiliencia.md` com arquitetura stateless, Cache-Aside com TTL obrigatório, Filas/Workers e padrões de resiliência (Timeout, Backoff + Jitter, Circuit Breaker, Bulkhead).
- **Zero-Downtime Migrations**: Padrão *Expand & Contract* em `docs/banco-de-dados.md` para alterações estruturais seguras sem indisponibilidade.
- **Observabilidade Expandida**: Inclusão de OpenTelemetry, métricas RED/USE, rastreabilidade ponta a ponta com `correlationId`/`requestId` e definições de SLI, SLO e SLA em `docs/observabilidade.md`.
- **Governança, FinOps e Confiabilidade**: Seções sobre FinOps, Feature Flags, Disaster Recovery (RPO/RTO e testes de restore) e Definition of Done (DoD) em `docs/governanca.md`.
- **Sistema de ADRs (Architecture Decision Records)**: Criação de `docs/decisoes/` com `TEMPLATE.md`, `ADR-001-modular-monolith.md`, `ADR-002-provedor-ia.md` e `ADR-003-estrategia-cache.md`.
- **10 Novas Skills Especializadas**:
  - `skills/arquitetura-modular/SKILL.md`
  - `skills/escalabilidade/SKILL.md`
  - `skills/eventos/SKILL.md`
  - `skills/concorrencia/SKILL.md`
  - `skills/resiliencia/SKILL.md`
  - `skills/multi-tenant/SKILL.md`
  - `skills/finops/SKILL.md`
  - `skills/disaster-recovery/SKILL.md`
  - `skills/arquitetura-de-ia/SKILL.md`
  - `skills/adr/SKILL.md`
- **5 Novos Prompts Especializados**:
  - `prompts/architecture-review.md`
  - `prompts/scalability-review.md`
  - `prompts/architecture-decision.md`
  - `prompts/resilience-review.md`
  - `prompts/production-readiness.md`

### Alterado
- `AGENTS.md` e `CLAUDE.md` atualizados para incorporar o contrato de Monólito Modular, Horizontes H1/H2/H3, regras anti-overengineering, resiliência, idempotência e governança de v1.1.0.
- `README.md` reformulado com o novo posicionamento arquitetural, diagrama conceitual em Mermaid e índice completo.

---

## [1.0.0] - 2026-08-29

### Adicionado
- Criação oficial do padrão **Lucas Engineering Standard (LES)**.
- Documento mestre de governança para agentes de inteligência artificial (`AGENTS.md`).
- 18 Manuais técnicos em `docs/`.
- 17 Skills operacionais em `skills/`.
- 7 Prompts padronizados em `prompts/`.
- Templates base em `templates/` (projeto, backend, frontend, docker, ci).
- Licença pública MIT e `CONTRIBUTING.md`.
