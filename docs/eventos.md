# Diretrizes de Arquitetura Orientada a Eventos (EDA)

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Princípios de Eventos no LES

Eventos desacoplam processos no tempo e no espaço, permitindo que efeitos colaterais ocorram de forma assíncrona sem bloquear a resposta ao usuário.

> **Importante**: Não use eventos para tudo. Se uma operação exige consistência estrita imediata ou o cliente precisa do retorno síncrono, use chamadas diretas de serviço dentro do módulo.

---

## 2. Tipos de Eventos

### 2.1 Eventos de Domínio (Internos ao Módulo)
Representam fatos ocorridos dentro do limite do módulo.
- *Exemplos*: `ItemAdicionadoAoCarrinho`, `SenhaAlterada`.

### 2.2 Eventos de Integração (Cross-Módulos)
Representam fatos de relevância global transmitidos entre diferentes módulos ou serviços.
- *Exemplos*: `PagamentoCriado`, `PagamentoCancelado`, `UsuarioCriado`, `CurriculoAnalisado`, `DocumentoProcessado`.

---

## 3. Estrutura Canônica do Envelope de Evento

Todo evento deve conter metadados de rastreabilidade:

```json
{
  "id": "evt_01J6G7H8J9KLMN0123456789",
  "nome": "PagamentoCriado",
  "versao": "1.0",
  "timestamp": "2026-08-29T15:40:00.000Z",
  "origem": "modulo-financeiro",
  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "dados": {
    "pagamentoId": "pag_123456",
    "faturaId": "fat_789012",
    "valor": 250.00,
    "metodo": "PIX"
  }
}
```

---

## 4. Padrões Obrigatórios para Consumidores

1. **Idempotência no Consumidor**: O consumidor pode receber o mesmo evento mais de uma vez (garantia at-least-once). Toda ação disparada pelo evento DEVE ser idempotente.
2. **Retry com Backoff e Dead-Letter Queue (DLQ)**:
   - Falhas transitórias no processamento sofrem até 3 tentativas com backoff exponencial.
   - Após esgotar tentativas, a mensagem é movida para uma DLQ com alerta para investigação operacional.
3. **Ordenação de Eventos**: Quando a sequência for crítica (ex: `PedidoCriado` antes de `PedidoCancelado`), garanta chave de partição/ordenação consistente (ex: `pedidoId`).
