# Diretrizes para Banco de Dados e Zero-Downtime Migrations

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.1.0

---

## 1. Integridade Referencial e Modelagem Relacional

- Foreign keys explícitas com constraints obrigatórias.
- Campos canônicos: `criado_em`, `atualizado_em` em UTC.
- Soft delete padronizado com `deletado_em`, `deletado_por` e índices parciais `WHERE deletado_em IS NULL`.

---

## 2. Padrão Zero-Downtime Migrations (Expand & Contract)

Em sistemas de produção onde a aplicação não pode sair do ar durante o deploy, alterações estruturais no banco de dados devem seguir o ciclo de **Expand & Contract**:

```text
1. EXPAND    ──► Adiciona novas colunas/tabelas como opcionais (compatível com a versão antiga).
2. MIGRATE   ──► Executa backfill assíncrono de dados se necessário.
3. DEPLOY    ──► Sobe a nova versão da aplicação que passa a escrever no novo formato.
4. VALIDATE  ──► Valida a integridade dos dados e métricas em produção.
5. CONTRACT  ──► Remove colunas antigas ou aplica constraints NOT NULL em migration posterior.
```

### Exemplo: Renomear uma coluna sem downtime
- **Passo 1 (Expand)**: Adicionar a nova coluna `nome_completo`. Criar trigger para replicar escrita de `nome` para `nome_completo`.
- **Passo 2 (Deploy)**: Deploy da aplicação lendo de `nome_completo` e escrevendo em ambas.
- **Passo 3 (Contract)**: Remover a trigger e a coluna antiga `nome`.

---

## 3. Escalabilidade de Banco de Dados

1. **Planos de Execução**: Analisar queries complexas com `EXPLAIN ANALYZE`.
2. **Paginação por Keyset / Cursor**: Para tabelas com milhões de linhas, preferir paginação por cursor (`WHERE id > :ultimoId LIMIT 20`) em vez de `OFFSET` elevado.
3. **Connection Pooling**: Utilizar connection pooler (ex: PgBouncer) para suportar milhares de conexões concorrentes sem esgotar memória do PostgreSQL.
4. **Particionamento e Retenção**: Tabelas de log, auditoria e eventos com mais de 10 milhões de linhas devem ser particionadas por data (ex: mensal) com expurgo/arquivamento automatizado.
