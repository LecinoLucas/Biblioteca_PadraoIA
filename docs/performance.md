# Diretrizes de Performance e Eficiência

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 1.0.0

---

## 1. Princípio Fundamental: Medir Antes de Otimizar

- Não realize otimizações baseadas em intuição. Colete métricas, profiles de CPU/memória e tempos de query antes e depois de qualquer alteração.

---

## 2. Diretrizes para Backend e Banco de Dados

1. **Paginação Obrigatória**:
   - Todo endpoint de listagem DEVE ser paginado.
   - Parâmetros: `pagina` (ou cursor), `limite` (padrão 20, máximo 100).
2. **Eliminação do Problema N+1**:
   - Sempre carregar relacionamentos usando `JOIN` ou estratégias de batch loading (ex: DataLoader).
3. **Seleção Cirúrgica de Campos**:
   - Evite `SELECT *` em tabelas com colunas pesadas (`TEXT`, `JSONB`, `BYTEA`). Selecione apenas os campos necessários para a visão.
4. **Estratégias de Cache**:
   - Cachear dados com alta leitura e baixa mutabilidade via Redis.
   - Definir sempre TTL (Time-To-Live) explícito e mecanismo de invalidação no momento da mutação.
5. **Filas e Processamento Assíncrono**:
   - Requisições HTTP síncronas devem responder em menos de 200ms. Tarefas pesadas (e-mail, PDFs, relatórios) devem ser enviadas para filas (ex: RabbitMQ, Redis BullMQ, SQS).

---

## 3. Diretrizes para Frontend

1. **Code Splitting & Lazy Loading**: Dividir bundles de rotas e carregar componentes pesados sob demanda (`React.lazy`).
2. **Debounce e Throttle**: Aplicar debounce (ex: 300ms) em campos de busca com autocompletar e throttle em eventos de scroll/resize.
3. **Otimização de Imagens**: Utilizar formatos modernos (WebP/AVIF), lazy loading nativo (`loading="lazy"`) e dimensões explícitas.
