# Lucas Engineering Standard (LES) — v1.1.0

[![Versão](https://img.shields.io/badge/vers%C3%A3o-1.1.0-blue.svg)](./CHANGELOG.md)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](./LICENSE)
[![Padrão de Agentes](https://img.shields.io/badge/AI--Ready-AGENTS.md-orange.svg)](./AGENTS.md)
[![Arquitetura](https://img.shields.io/badge/Arquitetura-Modular%20Monolith-purple.svg)](./docs/arquitetura.md)

O **Lucas Engineering Standard (LES)** é um padrão corporativo de engenharia de software orientado à **evolução arquitetural, resiliência, segurança por padrão, alta performance, governança contínua e desenvolvimento assistido por agentes de Inteligência Artificial (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot)**.

> **Princípio Central**:  
> *"Design for evolution, not for imaginary scale."*  
> Projetar para evolução contínua, não para uma escala imaginária.

---

## 🏛️ Diagrama Conceitual da Arquitetura LES

```mermaid
flowchart TD
    subgraph CLIENTES ["Borda & Clientes"]
        WEB["Frontend React / Next.js"]
        MOBILE["Mobile App"]
        EXT["APIs Externas / Webhooks"]
    end

    LB["Load Balancer / Ingress (HTTPS)"]

    subgraph BACKEND ["Modular Monolith Backend (Stateless)"]
        direction TB
        MW["Middlewares Globais (Auth, CorrelationId, RateLimit, Audit)"]
        
        subgraph MOD_AUTH ["Módulo Autenticação"]
            AUTH_C["Controlador"] --> AUTH_S["Serviço"] --> AUTH_R["Repositório"]
        end

        subgraph MOD_FIN ["Módulo Financeiro"]
            FIN_C["Controlador"] --> FIN_S["Serviço"] --> FIN_R["Repositório"]
            FIN_S -->|Idempotency-Key| IDEMP["Tabela Idempotência"]
        end

        subgraph MOD_IA ["Módulo IA (Provider-Agnostic)"]
            IA_S["Serviço de Negócio"] --> PROV["Interface ProvedorIA"]
            PROV -->|Fallback| ADAPT["Adapters (Gemini / Claude / OpenAI)"]
        end

        MW --> AUTH_C
        MW --> FIN_C
        MW --> IA_S
        
        FIN_S -.->|Evento: PagamentoCriado| BUS["Event Bus / Fila Interna"]
    end

    subgraph INFRA ["Infraestrutura & Serviços Anexados"]
        PG[("PostgreSQL
(Schemas / Tenants)")]
        REDIS[("Redis Cache
(Cache-Aside & Locks)")]
        WORKERS["Workers Assíncronos
(Processamento & DLQ)"]
        OTEL["Observabilidade
(OTel / Prometheus / Loki)"]
    end

    CLIENTES --> LB
    LB --> MW
    AUTH_R --> PG
    FIN_R --> PG
    FIN_S --> REDIS
    BUS --> WORKERS
    BACKEND -.-> OTEL
```

---

## 🎯 Por que o LES?

1. **Modular Monolith First**: Evita a complexidade prematura de dezenas de microsserviços sem abrir mão do isolamento de código e fronteiras limpas.
2. **Horizontes de Arquitetura (H1, H2, H3)**: Foco no que é essencial hoje (H1), preparando o terreno para crescimento (H2) e extração de serviços (H3) apenas sob justificativa real.
3. **Código de Negócio em Português**: Domínio expresso de forma clara, natural e sem traduções artificiais (`ProcessarFaturaServico`, `CalcularImposto`).
4. **Idempotência e Concorrência Nativas**: Chaves de idempotência em rotas críticas e controle de concorrência otimista/pessimista.
5. **IA como Provider Desacoplado**: Conectores para Gemini, Claude e OpenAI com fallback automático, parametrização dinâmica e FinOps.
6. **Zero-Downtime Migrations**: Alterações de banco em produção através do ciclo seguro *Expand & Contract*.
7. **Definition of Done (DoD) Completa**: 15 critérios rigorosos para garantir que nenhuma feature entre em produção sem qualidade comprovada.

---

## 📂 Estrutura Completa do Repositório

```text
lucas-engineering-standard/
├── README.md                          # Visão geral, princípios e guia de utilização
├── LICENSE                            # Licença MIT
├── CONTRIBUTING.md                    # Diretrizes de contribuição e SemVer
├── CHANGELOG.md                       # Histórico de versões
├── AGENTS.md                          # Contrato mestre normativo para agentes de IA
├── CLAUDE.md                          # Ponto de entrada e atalhos para Claude Code
│
├── docs/                              # Manuais e Guias de Referência Técnica
│   ├── arquitetura.md                 # Modular Monolith, fronteiras e horizontes H1/H2/H3
│   ├── backend.md                     # Camadas modulares, contratos públicos e REST
│   ├── frontend.md                    # React, Tailwind, shadcn/ui, a11y e 6 estados visuais
│   ├── banco-de-dados.md              # Migrations, índices e Zero-Downtime (Expand & Contract)
│   ├── eventos.md                     # Eventos de domínio/integração, produtores, consumidores, DLQs
│   ├── idempotencia-e-concorrencia.md # IdempotencyKey, bloqueio otimista/pessimista e locks
│   ├── multi-tenant-e-multiempresa.md # SaaS multi-tenant e hierarquia Usuário->Empresa->Filial
│   ├── arquitetura-de-ia.md           # IA como Provider agnóstico, fallbacks e FinOps
│   ├── escalabilidade-e-resiliencia.md# Stateless, Cache-Aside com TTL, Filas e Circuit Breakers
│   ├── seguranca.md                   # OWASP Top 10, sanitização, secrets e uploads seguros
│   ├── autenticacao.md                # Tokens de curta duração, refresh rotativo em HttpOnly e MFA
│   ├── autorizacao.md                 # RBAC/PBAC granular no padrão modulo.recurso.acao
│   ├── governanca.md                  # FinOps, Feature Flags, Disaster Recovery e Definition of Done
│   ├── auditoria.md                   # Schema de auditoria estruturado e proteção de dados
│   ├── configuracao.md                # Módulo central de configurações em abas
│   ├── tratamento-de-erros.md         # Contrato unificado de erro com correlationId
│   ├── testes.md                      # Pirâmide de testes (Vitest/Pytest, Playwright, k6)
│   ├── performance.md                 # Medir antes de otimizar, paginação e eliminação de N+1
│   ├── observabilidade.md             # OpenTelemetry, logs JSON, métricas RED/USE e SLI/SLO/SLA
│   ├── integracoes.md                 # Resiliência de APIs externas e webhooks assinados
│   ├── producao.md                    # 12-Factor, multi-stage Docker e planos de rollback
│   ├── ci-cd.md                       # Pipelines de integração e entrega contínua
│   ├── inteligencia-artificial.md     # Protocolo de atuação de 7 etapas para agentes
│   └── decisoes/                      # Architecture Decision Records (ADRs)
│       ├── TEMPLATE.md
│       ├── ADR-001-modular-monolith.md
│       ├── ADR-002-provedor-ia.md
│       └── ADR-003-estrategia-cache.md
│
├── skills/                            # 27 Skills especializadas para agentes de IA
│   ├── arquitetura-modular/           # Isolamento de módulos e contratos públicos
│   ├── escalabilidade/                # Arquitetura stateless e balanceamento de carga
│   ├── eventos/                       # Arquitetura orientada a eventos e DLQs
│   ├── concorrencia/                  # Race conditions, bloqueio otimista e pessimista
│   ├── resiliencia/                   # Timeouts, retries com jitter e circuit breakers
│   ├── multi-tenant/                  # Isolamento de dados para SaaS e empresas
│   ├── finops/                        # Controle financeiro de IA e recursos de nuvem
│   ├── disaster-recovery/             # Continuidade, RPO/RTO e automação de restore
│   ├── arquitetura-de-ia/             # Providers de IA, adapters e fallbacks
│   ├── adr/                           # Redação e governança de Architecture Decision Records
│   ├── planejamento/                  # Decomposição de escopo e análise de impacto
│   ├── arquitetura/                   # Desenho de módulos, camadas e contratos
│   ├── backend/                       # Implementação de APIs, services e repositórios
│   ├── frontend/                      # Componentização, layout responsivo e acessibilidade
│   ├── banco-de-dados/                # Migrations versionadas, índices e constraints
│   ├── autenticacao/                  # Login, refresh token rotativo e sessões
│   ├── seguranca/                     # Auditoria OWASP, sanitização e proteção de borda
│   ├── governanca/                    # Permissões e conformidade regulatória
│   ├── testes/                        # Testes unitários e de integração
│   ├── e2e/                           # Testes de ponta a ponta com Playwright
│   ├── performance/                   # Otimização de queries, profiling e k6
│   ├── integracoes/                   # Clientes HTTP resilientes e webhooks
│   ├── docker/                        # Multi-stage Dockerfiles e compose
│   ├── ci-cd/                         # Pipelines GitHub Actions para CI e CD
│   ├── observabilidade/               # Instrumentação de logs, métricas e health checks
│   ├── code-review/                   # Revisão rigorosa de código baseada no LES
│   └── production-readiness/          # Validação final antes de releases de produção
│
├── prompts/                           # 12 Prompts padronizados para automação
│   ├── architecture-review.md         # Revisão de arquitetura modular e fronteiras
│   ├── scalability-review.md          # Avaliação de escalabilidade e arquitetura stateless
│   ├── architecture-decision.md       # Condução e redação de ADRs
│   ├── resilience-review.md           # Auditoria de resiliência e tolerância a falhas
│   ├── production-readiness.md        # Verificação operacional de release
│   ├── novo-projeto.md                # Bootstrap de novo repositório
│   ├── nova-feature.md                # Análise de impacto e implementação de feature
│   ├── code-review.md                 # Revisão de código multidimensional
│   ├── security-review.md             # Auditoria de vulnerabilidades e secrets
│   ├── performance-review.md          # Identificação de gargalos e N+1
│   ├── e2e-testing.md                 # Escrita de suítes de testes E2E
│   └── production-check.md            # Checklist rápido de produção
│
└── templates/                         # Modelos prontos de infraestrutura e código
    ├── projeto/                       # .editorconfig, .gitignore, README, env.example
    ├── backend/                       # DTOs, Repositórios, Services e Contrato de Erro
    ├── frontend/                      # Componentes base, estados visuais e layout
    ├── docker/                        # Dockerfiles multi-stage (Node/Python) e compose
    └── ci/                            # Pipelines de CI/CD para GitHub Actions
```

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](./LICENSE) para mais informações.
