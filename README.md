# Lucas Engineering Standard (LES) — v1.2.0

[![Versão](https://img.shields.io/badge/vers%C3%A3o-1.2.0-blue.svg)](./CHANGELOG.md)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](./LICENSE)
[![Bootstrap Skill](https://img.shields.io/badge/Skill-les--bootstrap-purple.svg)](./skills/les-bootstrap/SKILL.md)
[![Padrão de Agentes](https://img.shields.io/badge/AI--Ready-AGENTS.md-orange.svg)](./AGENTS.md)

O **Lucas Engineering Standard (LES)** é um padrão corporativo de engenharia de software e uma **Bootstrap Skill** reutilizável, projetada para capacitar desenvolvedores e **agentes de Inteligência Artificial (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot)** a conceber, inicializar e governar projetos de software modernos com alto rigor técnico.

> **Princípio Central**:  
> *"Design for evolution, not for imaginary scale."*  
> Projetar para evolução contínua, não para uma escala imaginária.

---

## ⚡ Como Funciona o Modelo Bootstrap Skill

O LES funciona como uma **fonte de conhecimento central** e uma **Bootstrap Skill**. Ao inicializar um projeto, a IA lê o padrão LES, analisa o contexto e gera os arquivos de governança específicos para o projeto alvo:

```text
                ┌───────────────────────────────────┐
                │   Repositório Base LES (v1.2.0)   │ (Fonte de Conhecimento)
                └─────────────────┬─────────────────┘
                                  │
                                  ▼
                ┌───────────────────────────────────┐
                │     Skill: les-bootstrap          │ (Executada na inicialização)
                └─────────────────┬─────────────────┘
                                  │
                                  ▼
                ┌───────────────────────────────────┐
                │   Análise do Projeto Alvo         │ (Novo ou Existente)
                └─────────────────┬─────────────────┘
                                  │
         ┌────────────────────────┼────────────────────────┐
         ▼                        ▼                        ▼
  ┌──────────────┐         ┌──────────────┐         ┌──────────────┐
  │  AGENTS.md   │         │  CLAUDE.md   │         │ docs/        │
  │ (Contrato    │         │ (Ponto de    │         │ arquitetura  │
  │  do Projeto) │         │  Entrada)    │         │ .md (Real)   │
  └──────────────┘         └──────────────┘         └──────────────┘
                                  │
                                  ▼
               O Projeto passa a seguir suas próprias regras!
```

> [!TIP]
> Após a inicialização, a IA **não precisa consultar todo o repositório LES a cada tarefa**. O `AGENTS.md` gerado no projeto passa a ser a fonte primária de verdade.

---

## 🚀 Como Inicializar um Projeto com a Skill `les-bootstrap`

### Passo a Passo Geral
1. Forneça a skill [`skills/les-bootstrap/SKILL.md`](./skills/les-bootstrap/SKILL.md) ao seu agente de IA (Claude Code, Codex, Antigravity).
2. Peça para a IA inicializar o projeto:
   ```bash
   claude "Execute a skill les-bootstrap para inicializar este projeto."
   ```
3. A IA analisa se o projeto é **Novo** ou **Existente**.
4. A IA gera `AGENTS.md`, `CLAUDE.md` e `docs/arquitetura.md` customizados para a realidade da aplicação.
5. O projeto está pronto para desenvolvimento ágil e padronizado.

---

## 🛠️ Exemplos de Inicialização

### Exemplo 1: Novo Projeto Node.js / TypeScript + React
```text
Comando: "Inicialize um novo projeto SaaS de Faturamento com Node.js, Fastify, PostgreSQL e Next.js."

Resultado gerado pela skill:
- Arquitetura: Modular Monolith (H1) com módulos: usuarios, autenticacao, faturamento, clientes.
- AGENTS.md: Regras de código em português, DTOs Zod, contrato de erro canônico, migrations Prisma/Kysely.
- CLAUDE.md: Comandos npm run dev, npm test, lint e fluxo de 10 passos.
- docs/arquitetura.md: Mapeamento do fluxo de faturamento, emissão de eventos e isolamento de banco.
```

### Exemplo 2: Novo Projeto Python (FastAPI) + React
```text
Comando: "Inicialize um novo sistema empresarial com FastAPI, SQLAlchemy, PostgreSQL e React."

Resultado gerado pela skill:
- Arquitetura: Monólito Modular com routers desacoplados e serviços de domínio em português.
- AGENTS.md: Schemas Pydantic, sessões assíncronas do SQLAlchemy, Pytest e Playwright.
- CLAUDE.md: Comandos pytest, uvicorn e fluxo de DoD.
- docs/arquitetura.md: Camadas de aplicação, integrações e estrutura de banco relacional.
```

### Exemplo 3: Projeto Existente (Adaptação Não-Destrutiva)
```text
Comando: "Analise nosso projeto legado/em andamento e aplique o LES adaptativo."

Resultado gerado pela skill:
- A IA NÃO altera pastas ou renomeia código existente.
- Mapeia os módulos reais existentes e identifica débitos técnicos.
- Gera AGENTS.md e docs/arquitetura.md refletindo a stack real, estabelecendo que novos módulos e refatorações sigam os padrões do LES.
```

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

## 📂 Estrutura Completa do Repositório (Base de Conhecimento)

```text
lucas-engineering-standard/
├── README.md                          # Visão geral, princípios e guia de utilização
├── LICENSE                            # Licença MIT
├── CONTRIBUTING.md                    # Diretrizes de contribuição e SemVer
├── CHANGELOG.md                       # Histórico de versões
├── AGENTS.md                          # Contrato normativo de referência
├── CLAUDE.md                          # Ponto de entrada e atalhos para Claude Code
│
├── skills/                            # Catálogo de Skills Especializadas
│   ├── les-bootstrap/                 # ⭐ BOOTSTRAP SKILL MESTRE DE INICIALIZAÇÃO
│   ├── arquitetura-modular/           # Isolamento de módulos e contratos públicos
│   ├── escalabilidade/                # Arquitetura stateless e balanceamento de carga
│   ├── eventos/                       # Arquitetura orientada a eventos e DLQs
│   ├── concorrencia/                  # Race conditions, bloqueio otimista e pessimista
│   ├── resiliencia/                   # Timeouts, retries com jitter e circuit breakers
│   ├── multi-tenant/                  # Isolamento de dados para SaaS e empresas
│   ├── finops/                        # Controle financeiro de IA e recursos de nuvem
│   ├── disaster-recovery/             # Continuidade, RPO/RTO e automação de restore
│   ├── arquitetura-de-ia/             # Providers de IA, adapters e fallbacks
│   ├── adr/                           # Redação e governança de ADRs
│   ├── planejamento/                  # Decomposição de escopo e análise de impacto
│   ├── backend/                       # Implementação de APIs, services e repositórios
│   ├── frontend/                      # Componentização, layout e acessibilidade
│   ├── banco-de-dados/                # Migrations, índices e zero-downtime
│   ├── testes/                        # Testes unitários e de integração
│   ├── code-review/                   # Revisão de código
│   └── production-readiness/          # Prontidão operacional de release
│
├── docs/                              # Manuais Técnicos e Guias de Referência
│   ├── arquitetura.md                 # Modular Monolith e Horizontes H1/H2/H3
│   ├── eventos.md                     # Event-driven architecture e envelopes
│   ├── idempotencia-e-concorrencia.md # Chaves de idempotência e locks
│   ├── multi-tenant-e-multiempresa.md # SaaS multi-tenant e contexto hierárquico
│   ├── arquitetura-de-ia.md           # IA agnóstica a provedor e FinOps
│   ├── escalabilidade-e-resiliencia.md# Cache-Aside, Filas e Circuit Breaker
│   ├── decisoes/                      # ADRs de referência (ADR-001, 002, 003)
│   └── ...                            # Manuais de segurança, auth, testes, etc.
│
├── prompts/                           # Prompts padronizados para automação
└── templates/                         # Modelos prontos de infraestrutura e código
```

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](./LICENSE) para mais informações.
