# Diretrizes de Escalabilidade Horizontal, Cache e Resiliência

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Escalabilidade Horizontal e Aplicações Stateless

Para suportar múltiplas instâncias atrás de um Load Balancer:

```text
               ┌─────────────────┐
               │  Load Balancer  │
               └────────┬────────┘
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
 ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
 │    API 1    │ │    API 2    │ │    API 3    │  (Stateless)
 └──────┬──────┘ └──────┬──────┘ └──────┬──────┘
        └───────────────┼───────────────┘
        ┌───────────────┴───────────────┐
        ▼                               ▼
 ┌─────────────┐                 ┌─────────────┐
 │ PostgreSQL  │                 │ Redis Cache │
 └─────────────┘                 └─────────────┘
```

### 1.1 O que NUNCA Armazenar em Memória Local
- ❌ Sessões de usuário (usar JWT ou Redis).
- ❌ Uploads de arquivos em disco local efêmero (usar S3/Blob Storage).
- ❌ Rate limits em memória única de processo (usar Redis Token Bucket).
- ❌ Agendamento de cron em memória que rodaria duplicado em todas as instâncias (usar BullMQ/filas com locking).

---

## 2. Estratégia de Cache (Cache-Aside)

1. **Padrão Cache-Aside**: A aplicação consulta o cache; se for *miss*, consulta o banco e popula o cache com TTL.
2. **TTL Explícito Mandatório**: NUNCA crie chaves de cache sem expiração (TTL padrão entre 5 minutos e 24 horas).
3. **Invalidação por Eventos de Mutação**: Ao editar ou excluir um registro, a chave de cache correspondente deve ser invalidada imediatamente.

---

## 3. Filas e Workers (Processamento Assíncrono)

Tarefas que demoram mais de **200ms** devem ser processadas em background:
- Envio de e-mails, relatórios em PDF, chamadas pesadas de IA, importações de planilhas.
- **Padrões de Fila**: Retry com Exponential Backoff, Dead-Letter Queue (DLQ), controle de concorrência por worker e métricas de lag.

---

## 4. Padrões de Resiliência

- **Timeout**: Limite máximo de tempo para qualquer chamada externa ou query.
- **Retry com Backoff e Jitter**: Adiciona aleatoriedade ao tempo de espera para impedir o efeito *Thundering Herd*.
- **Circuit Breaker**: Abre o circuito após 5 falhas consecutivas, impedindo que chamadas continuem atingindo um serviço indisponível.
- **Bulkhead**: Isola pools de threads e conexões para que a lentidão em um serviço de terceiros não esgote recursos do sistema inteiro.
