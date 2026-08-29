# Diretrizes para Banco de Dados

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Princípios Fundamentais

- **Integridade Referencial Rigorosa**: Todo relacionamento entre tabelas deve ser garantido através de Foreign Keys no nível do banco de dados.
- **Migrations Versionadas e Reversíveis**: Nenhuma alteração estrutural pode ser executada manualmente em qualquer ambiente. Toda mudança é rastreada via migration (`up` e `down`).
- **Idempotência**: Scripts de migração devem ser seguros para reexecuções em caso de retry planejado.

---

## 2. Padrão de Nomenclatura e Campos Canônicos

### 2.1 Tabelas e Colunas
- Nomes de tabelas de negócio no plural e em português (ex: `usuarios`, `faturas`, `itens_fatura`).
- Nomes de colunas em snake_case e português (ex: `nome_completo`, `data_vencimento`, `valor_total`).
- Chaves primárias: `id` (UUIDv7 ou BIGINT autoincrement dependendo do caso de uso; preferência por UUIDv7 para sistemas distribuídos).

### 2.2 Colunas de Auditoria Obrigatórias
Toda tabela de negócio deve conter:
- `criado_em` / `created_at`: `TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL`
- `atualizado_em` / `updated_at`: `TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL`

---

## 3. Padrão de Soft Delete

Quando uma entidade de negócio requerer soft delete:
1. **Colunas Necessárias**:
   - `deletado_em` / `deleted_at`: `TIMESTAMP WITH TIME ZONE NULL`
   - `deletado_por` / `deleted_by`: `VARCHAR/UUID NULL` (FK para o usuário)
2. **Índices Parciais**:
   Para manter a performance nas consultas que buscam apenas registros ativos, crie índices parciais:
   ```sql
   CREATE INDEX idx_usuarios_ativos ON usuarios (empresa_id) WHERE deletado_em IS NULL;
   ```
3. **Restrições Únicas com Soft Delete**:
   Se uma coluna tiver restrição de unicidade (ex: `email`), o índice único deve considerar apenas registros ativos:
   ```sql
   CREATE UNIQUE INDEX unq_usuarios_email_ativo ON usuarios (email) WHERE deletado_em IS NULL;
   ```

---

## 4. Otimização, Índices e Queries

- **Índices em Foreign Keys**: Toda coluna de Foreign Key DEVE possuir índice explícito.
- **Consultas Parametrizadas**: Proibida qualquer concatenação de strings em SQL. Use queries parametrizadas (`$1`, `?` ou bindings do ORM).
- **Transações ACID**: Operações que afetam múltiplas tabelas interdependentes devem ser executadas em transação explícita com rollback automático em caso de erro.
- **Connection Pooling**: Configurar limites de conexões mínimas e máximas ajustados à capacidade do servidor.
