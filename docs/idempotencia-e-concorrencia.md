# Diretrizes de Idempotência e Controle de Concorrência

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Idempotência em Operações Sensíveis

Idempotência garante que uma operação executada múltiplas vezes produza o mesmo resultado sem efeitos colaterais duplicados.

### 1.1 Operações com Idempotência Obrigatória
- Processamento de pagamentos (PIX, cartão, boletos).
- Emissão de notas fiscais eletrônicas (NF-e).
- Webhooks recebidos de parceiros externos.
- Conciliação bancária e liquidação financeira.
- Execução de jobs agendados e filas assíncronas.

### 1.2 Mecanismo de Chave de Idempotência (`idempotencyKey`)
1. O cliente ou produtor envia o cabeçalho `Idempotency-Key: <UUIDv4>`.
2. O backend verifica na tabela de idempotência:
   - Se a chave **não existe**: Inicia transação, processa a operação, salva o payload de resposta e status `CONCLUIDO`.
   - Se a chave **está em processamento**: Retorna `409 Conflict` ou aguarda a conclusão.
   - Se a chave **já foi concluída**: Retorna imediatamente a resposta cacheada salva, sem reprocessar.

```sql
CREATE TABLE chaves_idempotencia (
    chave VARCHAR(255) PRIMARY KEY,
    recurso VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL, -- EM_PROCESSAMENTO, CONCLUIDO, ERRO
    resposta_status INT,
    resposta_body JSONB,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    expira_em TIMESTAMP WITH TIME ZONE NOT NULL
);
CREATE INDEX idx_chaves_idempotencia_expira ON chaves_idempotencia (expira_em);
```

---

## 2. Controle de Concorrência e Race Conditions

Para evitar conflitos quando múltiplos usuários ou processos tentam alterar o mesmo recurso simultaneamente:

### 2.1 Bloqueio Otimista (Optimistic Locking) — Padrão Recomendado
Ideal para sistemas com baixa disputa de escrita. Utiliza uma coluna `versao` ou `atualizado_em`:

```sql
UPDATE faturas
SET status = 'PAGO', valor = 1500, versao = versao + 1, atualizado_em = NOW()
WHERE id = :id AND versao = :versaoEsperada;
```
*Se zero linhas forem afetadas, lança `CONFLITO_ESTADO` (409) informando que o registro foi modificado por outro usuário.*

### 2.2 Bloqueio Pessimista (Pessimistic Locking)
Ideal para transações de alta criticidade com risco imediato de saldo negativo ou double-booking:

```sql
BEGIN;
SELECT * FROM contas_bancarias WHERE id = :id FOR UPDATE;
-- Executa débito e validação de saldo
UPDATE contas_bancarias SET saldo = saldo - :valor WHERE id = :id;
COMMIT;
```

### 2.3 Locks Distribuídos (Redis / Redlock)
Utilizados para orquestrar concorrência entre múltiplas instâncias de workers que consom jobs com a mesma chave de negócio.
