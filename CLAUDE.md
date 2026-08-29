# Lucas Engineering Standard — Instruções para Claude Code

Este repositório define o **Lucas Engineering Standard (LES) — v1.1.0**, o padrão corporativo de arquitetura modular, escalabilidade, código em português, segurança e governança para sistemas e agentes de IA.

---

## Contrato Mestre Obrigatório

> **ATENÇÃO CLAUDE CODE**: Antes de propor ou implementar qualquer solução, você DEVE ler e seguir rigorosamente as diretrizes estabelecidas em [`AGENTS.md`](./AGENTS.md).

---

## Princípio Central de Engenharia
> **"Design for evolution, not for imaginary scale."**  
> Implemente com clareza o Horizonte H1 (Agora) em Monólito Modular, prepare as fronteiras para H2 (Crescimento) e nunca implemente complexidades prematuras de H3.

---

## Catálogo de Recursos

### 1. Documentação Técnica (`docs/`)
- **Arquitetura & Módulos**: [`docs/arquitetura.md`](./docs/arquitetura.md) | [`docs/backend.md`](./docs/backend.md) | [`docs/frontend.md`](./docs/frontend.md)
- **Eventos & Comunicação**: [`docs/eventos.md`](./docs/eventos.md)
- **Idempotência & Concorrência**: [`docs/idempotencia-e-concorrencia.md`](./docs/idempotencia-e-concorrencia.md)
- **Multi-Tenant & Multiempresa**: [`docs/multi-tenant-e-multiempresa.md`](./docs/multi-tenant-e-multiempresa.md)
- **Arquitetura de IA**: [`docs/arquitetura-de-ia.md`](./docs/arquitetura-de-ia.md)
- **Escala & Resiliência**: [`docs/escalabilidade-e-resiliencia.md`](./docs/escalabilidade-e-resiliencia.md)
- **Banco & Zero-Downtime**: [`docs/banco-de-dados.md`](./docs/banco-de-dados.md)
- **Observabilidade & SLI/SLO**: [`docs/observabilidade.md`](./docs/observabilidade.md)
- **Governança & FinOps**: [`docs/governanca.md`](./docs/governanca.md) | [`docs/decisoes/`](./docs/decisoes/)

### 2. Skills Operacionais (`skills/`)
- `arquitetura-modular`, `escalabilidade`, `eventos`, `concorrencia`, `resiliencia`, `multi-tenant`, `finops`, `disaster-recovery`, `arquitetura-de-ia`, `adr`, `backend`, `frontend`, `testes`, `code-review`, `production-readiness`.

### 3. Prompts Especializados (`prompts/`)
- `architecture-review.md`, `scalability-review.md`, `architecture-decision.md`, `resilience-review.md`, `production-readiness.md`, `novo-projeto.md`, `nova-feature.md`, `code-review.md`.
