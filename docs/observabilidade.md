# Diretrizes de Observabilidade, Telemetria e Confiabilidade

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Arquitetura de Observabilidade

```text
 ┌────────────────────────────────────────────────────────────────────────┐
 │                      TELEMETRIA UNIFICADA                              │
 ├───────────────────┬────────────────────────────┬───────────────────────┤
 │ 1. LOGS (Loki)    │ 2. MÉTRICAS (Prometheus)   │ 3. TRACES (OTel)      │
 │ JSON Estruturado  │ RED (Rate, Errors, Dur.)   │ Spans distribuídos    │
 │ CorrelationId     │ USE (Util., Sat., Errors)  │ Rastreamento de I/O   │
 └───────────────────┴────────────────────────────┴───────────────────────┘
```

---

## 2. Rastreabilidade com `correlationId` e `requestId`

- `requestId`: Identificador exclusivo daquela requisição HTTP individual.
- `correlationId`: Identificador que acompanha o fluxo de ponta a ponta entre múltiplos módulos, filas e integrações.
- Ambos devem ser injetados nos logs e cabeçalhos de resposta HTTP (`X-Correlation-Id`, `X-Request-Id`).

---

## 3. Níveis de Serviço: SLI, SLO e SLA

| Conceito | Definição | Exemplo Prático |
| :--- | :--- | :--- |
| **SLI (Indicador)** | A métrica real medida pelo sistema. | % de requisições respondidas em < 300ms. |
| **SLO (Objetivo Interno)** | A meta de engenharia para manter a qualidade. | 99,5% das requisições com status 2xx/3xx e latência p95 < 300ms. |
| **SLA (Acordo Contratual)** | O compromisso legal e financeiro com o cliente. | 99,0% de disponibilidade mensal da API. |

---

## 4. Health Checks Granulares

- `GET /health/liveness`: Verifica se o runtime da aplicação está ativo.
- `GET /health/readiness`: Verifica conexões ativas com PostgreSQL, Redis e mensageria.
