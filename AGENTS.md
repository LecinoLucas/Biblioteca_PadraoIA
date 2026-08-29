# AGENTS.md — Contrato Normativo para Agentes de Inteligência Artificial

> **Versão**: 1.1.0  
> **Status**: Ativo e Obrigatório  
> **Princípio Central**: *Design for evolution, not for imaginary scale* (Projetar para evolução, não para escala imaginária).  
> **Aplicabilidade**: Todos os agentes autônomos (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot) e desenvolvedores humanos.

Este documento estabelece as **regras inegociáveis** de engenharia, arquitetura modular, escalabilidade, segurança, performance e governança para qualquer código produzido sob o **Lucas Engineering Standard (LES)**.

---

## 1. Princípios Fundamentais e Horizontes de Arquitetura

### 1.1 Horizontes de Arquitetura (H1, H2, H3)
- **H1 (Agora)**: Implementar com simplicidade, alta coesão e rigor estrutural o que o sistema precisa hoje (Monólito Modular, banco relacional único).
- **H2 (Crescimento)**: Preparar as fronteiras de código para acomodar crescimento sem reescrita (cache Redis, filas de workers, réplicas de leitura).
- **H3 (Escala Massiva)**: Extração de microsserviços específicos ou particionamento de banco. **PROIBIDO implementar complexidade de H3 prematuramente no H1.**

### 1.2 Regra Anti-Overengineering
A arquitetura deve ser estritamente proporcional ao problema real.  
Antes de adicionar: **Microsserviços, Kafka, Kubernetes, Elasticsearch, Redis avançado ou Event Buses pesados**, a IA ou desenvolvedor DEVE responder:
1. Qual problema de negócio real é resolvido?
2. Qual custo financeiro e operacional é adicionado?
3. Qual complexidade de manutenção é introduzida?
4. Por que a abordagem simples (ex: PostgreSQL indexado, monólito modular, filas simples) não é suficiente?

---

## 2. Código e Linguagem

### 2.1 Idioma das Regras de Negócio
- **Código de negócio DEVE utilizar Português**:
  - Nomes de classes, métodos, funções, variáveis, interfaces, tipos, enums e tabelas de negócio devem ser escritos em português claro e idiomático (`CriarFaturaServico`, `obterPorIdentificador`, `statusPagamento`, `CalcularDesconto`).
- **Termos Tecnológicos Universais**:
  - Frameworks, bibliotecas, protocolos (`HTTP`, `JWT`, `REST`, `OAuth`) e palavras-chave da linguagem (`class`, `async`, `await`, `interface`) mantêm sua grafia original.

### 2.2 Limites de Tamanho e Coesão
- Cada arquivo deve ter responsabilidade única.
- *Recomendação*: Abaixo de **300 linhas**.
- *Limite Máximo*: **500 linhas**. Arquivos acima deste limite devem ser divididos em submódulos coesos antes de novas alterações.

---

## 3. Arquitetura Modular Monolith

**O Monólito Modular é a arquitetura padrão para novos sistemas.**

```text
backend/
├── modulos/
│   ├── faturamento/
│   │   ├── controlador/    # HTTP e DTOs
│   │   ├── aplicacao/      # Casos de uso e transações
│   │   ├── dominio/        # Entidades puras e regras
│   │   ├── repositorio/    # Acesso a banco isolado
│   │   ├── dto/            # Schemas tipados
│   │   ├── eventos/        # Produtores/Consumidores de eventos
│   │   └── index.ts        # Contrato público exportado
│   └── usuarios/
├── compartilhado/          # Utilitários puros e middlewares globais
├── infraestrutura/         # Conexões de banco, cache, mensageria
└── configuracao/           # Settings e variáveis tipadas
```

### 3.1 Regras Rígidas de Fronteiras entre Módulos
- ❌ **PROIBIDO**: Módulos acessarem tabelas, repositórios, entidades internas ou serviços privados de outros módulos.
- ❌ **PROIBIDO**: Fazer `JOIN` SQL direto entre tabelas de módulos distintos.
- ✅ **PERMITIDO**: Comunicação exclusiva via **Contratos Públicos** (`index.ts`), interfaces exportadas ou **Eventos de Integração**.

### 3.2 Caminho de Extração para Microservices
A extração de um módulo para serviço independente só é permitida mediante justificativa comprovada:
- Escala independente comprovada por métricas de CPU/memória.
- Isolamento de falhas críticas ou requisitos de tecnologia/deploy independentes.

---

## 4. Arquitetura Orientada a Eventos (EDA)

- **Eventos de Domínio**: Fatos internos ao módulo (`ItemAdicionado`).
- **Eventos de Integração**: Fatos compartilhados entre módulos (`PagamentoCriado`, `UsuarioCriado`, `CurriculoAnalisado`).
- **Consumidores Idempotentes**: Todo consumidor de evento DEVE ser idempotente (suporte a entrega at-least-once).
- **Resiliência em Filas**: Retry com Exponential Backoff e Dead-Letter Queue (DLQ) para mensagens com falha persistente.

---

## 5. Idempotência e Controle de Concorrência

- **Idempotência Obrigatória**: Operações financeiras, pagamentos, emissão de NF-e, webhooks recebidos e jobs de fila DEVEM exigir o cabeçalho `Idempotency-Key` e persistir a chave com TTL.
- **Bloqueio Otimista (Optimistic Locking)**: Padrão recomendado usando coluna `versao` ou `atualizado_em` para prevenir race conditions.
- **Bloqueio Pessimista (Pessimistic Locking)**: Usar `SELECT FOR UPDATE` apenas para operações financeiras críticas com risco imediato de inconsistência.

---

## 6. Multi-Tenant, Multiempresa e Multifilial

- **SaaS Multi-Tenant**: Shared DB / Shared Schema com coluna `tenant_id` como padrão H1/H2. Todas as queries devem conter o filtro de tenant extraído do token autenticado.
- **Hierarquia Empresarial**: Suporte conceitual a `Usuário -> Empresa -> Filial -> Módulo -> Recurso -> Ação`.
- **Validação no Backend**: O backend é a autoridade exclusiva para validar o escopo da organização/empresa ativa.

---

## 7. IA como Provider Agnóstico

- **Proibição de Acoplamento**: NUNCA instancie SDKs de IA diretamente dentro de regras de negócio.
- **Interface Provider**: Utilizar interface `ProvedorIA` desacoplada com adapters para Gemini, Claude e OpenAI.
- **Fallback e FinOps**: Fallback automático em erros 5xx/timeouts e rastreamento de tokens/custos por requisição.
- **Parâmetros Configuráveis**: Modelo principal, fallback, temperatura, max tokens, timeout e custo máximo devem ser parametrizáveis.

---

## 8. Escalabilidade Horizontal e Resiliência

- **Aplicações Stateless**: Proibido manter sessões, arquivos temporários de upload ou locks em memória local do processo.
- **Cache-Aside com TTL Obrigatório**: Toda chave de cache deve possuir expiração e ser invalidada no momento da mutação.
- **Resiliência**:
  - Timeouts rígidos em 100% das chamadas externas (conexão <= 2s, leitura <= 5s).
  - Retry com **Exponential Backoff e Jitter** (máx 3 tentativas).
  - **Circuit Breaker** após 5 falhas consecutivas.
  - **Bulkhead** para isolamento de recursos.

---

## 9. Banco de Dados e Zero-Downtime Migrations

- Migrations versionadas obrigatórias (up e down).
- Padrão **Expand & Contract** para mudanças estruturais em produção sem downtime.
- Paginação obrigatória por cursor ou offset limitado; proibição de N+1 queries.
- Soft delete padronizado com `deletado_em`, `deletado_por` e índices parciais `WHERE deletado_em IS NULL`.

---

## 10. Frontend, Estados e Acessibilidade

- Stack: React + TypeScript (`strict: true`) + Tailwind CSS + shadcn/ui.
- Tratamento obrigatório dos **6 Estados**: Loading, Error, Empty, Success, Disabled, Default.
- Decisões de erro no frontend tomadas pelo `codigo` canônico da API, nunca comparando strings de mensagem.
- Acessibilidade WCAG 2.1 AA e responsividade completa (Mobile, Tablet, Desktop).

---

## 11. Observabilidade e Níveis de Serviço

- Logs estruturados em JSON com `correlationId` e `requestId`.
- Endpoints de saúde: `/health/liveness` e `/health/readiness`.
- Métricas RED e USE compatíveis com Prometheus e Grafana.
- Rastreamento distribuído via OpenTelemetry (spans).
- Definição de SLI, SLO e SLA monitorados.

---

## 12. Governança, FinOps e Definition of Done (DoD)

- **FinOps**: Métricas e rastreabilidade de custos de IA, cloud e APIs.
- **Feature Flags**: Rollout gradual (Canary) e remoção periódica de flags obsoletas.
- **Disaster Recovery**: RPO, RTO e testes regulares automatizados de restore.
- **Architecture Decision Records (ADRs)**: Mudanças arquiteturais registradas em `docs/decisoes/`.
- **Definition of Done (DoD)**: Avaliação obrigatória de requisitos, arquitetura, banco, segurança, autorização, auditoria, configurações, erros, testes, performance, a11y, observabilidade e CI antes de considerar qualquer feature concluída.
