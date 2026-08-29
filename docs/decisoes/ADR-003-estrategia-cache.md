# ADR-003: Estratégia de Cache-Aside com TTL Obrigatório e Invalidação por Eventos

- **Status**: Aceito
- **Data**: 2026-08-29
- **Autores**: Lucas Engineering Standard Contributors
- **Módulo**: Infraestrutura / Cache

---

## 1. Contexto
Acesso desordenado a cache sem política de expiração gera dados obsoletos (stale data), bugs sutis de negócio e risco de saturação de memória no Redis.

## 2. Alternativas Avaliadas
- **Cache sem TTL (Invalidação Manual Exclusiva)**: Risco crítico de dados fantasmas em caso de falha de invalidação.
- **Cache-Aside com TTL Obrigatório + Invalidação por Mutação**: O sistema sempre define tempo máximo de vida e invalida proativamente na escrita.

## 3. Decisão
Adotamos **Cache-Aside** com TTL obrigatório em todas as chaves e invalidação síncrona/reativa em mutações.

## 4. Consequências
- **Positivas**: Proteção contra saturação de memória, previsibilidade de consistência eventual e redução drástica de carga no banco relacional.
- **Negativas**: Leve complexidade adicional na camada de aplicação para orquestrar leitura e escrita de cache.
