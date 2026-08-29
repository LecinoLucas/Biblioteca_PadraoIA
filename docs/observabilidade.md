# Diretrizes de Observabilidade

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Os Três Pilares da Observabilidade

```text
 ┌────────────────────────────────────────────────────────┐
 │                    OBSERVABILIDADE                     │
 ├───────────────────┬────────────────────┬───────────────┤
 │ 1. LOGS           │ 2. MÉTRICAS        │ 3. TRACES     │
 │ JSON Estruturado  │ Prometheus (RED)   │ OpenTelemetry │
 │ CorrelationId     │ Grafana Dashboards │ Jaeger / APM  │
 └───────────────────┴────────────────────┴───────────────┘
```

---

## 2. Padrão de Logs Estruturados

Todos os logs da aplicação DEVEM ser emitidos no formato JSON com os campos:

```json
{
  "timestamp": "2026-08-29T15:35:00.123Z",
  "level": "INFO",
  "servico": "servico-faturamento",
  "ambiente": "producao",
  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "mensagem": "Fatura processada com sucesso.",
  "contexto": {
    "faturaId": "fat_789012",
    "valor": 1500.00,
    "tempoProcessamentoMs": 45
  }
}
```

---

## 3. Endpoints de Health Check

Toda aplicação backend DEVE expor:
- `GET /health/liveness`: Retorna `200 OK` se o processo estiver rodando (usado pelo orquestrador para saber se precisa reiniciar o container).
- `GET /health/readiness`: Retorna `200 OK` apenas se o banco de dados, cache e filas estiverem conectados e prontos para receber tráfego.

---

## 4. Métricas RED (Rate, Errors, Duration)

Monitorar para todos os endpoints HTTP:
- **Rate**: Quantidade de requisições por segundo.
- **Errors**: Quantidade de requisições retornando status 5xx e 4xx por segundo.
- **Duration**: Tempo de resposta em percentis (p50, p95, p99).
