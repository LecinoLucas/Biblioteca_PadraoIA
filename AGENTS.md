# AGENTS.md — Contrato Normativo para Agentes de Inteligência Artificial

> **Versão**: 1.0.0  
> **Status**: Ativo e Obrigatório  
> **Aplicabilidade**: Todos os agentes autônomos (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot) e desenvolvedores humanos.

Este documento estabelece as **regras inegociáveis** de engenharia, arquitetura, segurança, performance e governança para qualquer código produzido sob o **Lucas Engineering Standard (LES)**.

---

## 1. Código e Linguagem

### 1.1 Idioma das Regras de Negócio
- **Código de negócio DEVE utilizar Português**:
  - Nomes de classes, métodos, funções, variáveis, interfaces, tipos, enums e tabelas de negócio devem ser escritos em português claro e idiomático.
  - *Exemplos corretos*: `CriarFaturaServico`, `obterPorIdentificador`, `statusPagamento`, `usuarioAutenticado`, `CalcularDesconto`.
  - *Exemplos incorretos*: `InvoiceService`, `getById`, `paymentStatus`, `authenticatedUser`.
- **Termos Tecnológicos Universais**:
  - Nomes de frameworks, bibliotecas externas, APIs públicas de terceiros, termos canônicos de protocolos (`HTTP`, `JWT`, `OAuth`, `REST`, `GraphQL`) e palavras-chave da linguagem (`class`, `async`, `await`, `interface`, `public`) permanecem em seus termos originais.

### 1.2 Simplicidade e Anti-Overengineering
- Escreva código legível, simples e direto.
- **Proibido criar abstrações prematuras** (camadas genéricas, factories de factories, wrappers sem comportamento real).
- Cada arquivo deve ter uma **única responsabilidade bem definida**.
- **Tamanho dos Arquivos**:
  - *Recomendação*: Manter arquivos abaixo de **300 linhas**.
  - *Limite Máximo*: **500 linhas**.
  - Se um arquivo ultrapassar 500 linhas, ele DEVE ser refatorado e dividido em submódulos coesos antes da adição de novos recursos.

---

## 2. Arquitetura

### 2.1 Separação Backend e Frontend
- O Backend e o Frontend devem ser completamente desacoplados, comunicando-se exclusivamente via APIs RESTful ou eventos estruturados com contratos fortemente tipados.

### 2.2 Camadas do Backend
O backend deve implementar separação estrita de responsabilidades:

1. **Controllers / Handlers**:
   - Responsabilidade exclusiva: Receber requisições HTTP, delegar validação para DTOs/Validators, chamar o Service correspondente e mapear a resposta para o contrato padrão.
   - **Regra de Ouro**: Controllers NÃO DEVEM conter regras de negócio, cálculos ou queries diretas a bancos de dados.
2. **Services / Casos de Uso**:
   - Concentram toda a lógica de negócio, orquestração de operações, regras de domínio e controle transacional.
3. **Repositories / Acesso a Dados**:
   - Concentram todo o acesso ao banco de dados e persistência. Nenhuma query SQL ou chamada de ORM deve vazar para a camada de Service ou Controller.
4. **Models / Entities**:
   - Definição estrutural dos dados persistidos e entidades de domínio.
5. **DTOs / Schemas & Validators**:
   - Definição de contratos de entrada e saída. Validação estrita de tipos e regras estruturais na borda.
6. **Middlewares**:
   - Autenticação, autorização, captura global de erros, injeção de `correlationId`, rate limit e logs.
7. **Configurações**:
   - Módulo centralizado e tipado para leitura de variáveis de ambiente.

---

## 3. Banco de Dados

- **Migrations Obrigatórias**: Nenhuma alteração estrutural deve ser feita manualmente em bancos de dados de produção ou desenvolvimento. Toda alteração de schema deve ser versionada via migrations idempotentes e reversíveis.
- **Integridade Referencial**: Usar sempre foreign keys com constraints explícitas (`ON DELETE RESTRICT` ou `CASCADE` quando estritamente justificado).
- **Estruturas de Dados**:
  - Criar índices para todas as foreign keys e campos frequentemente consultados em filtros e ordenações.
  - Utilizar campos de data e hora padronizados em UTC (`criado_em` / `createdAt`, `atualizado_em` / `updatedAt`).
  - Todas as queries devem ser parametrizadas para impedir SQL Injection.
- **Transações ACID**: Operações que envolvem múltiplas alterações interdependentes devem ser executadas dentro de blocos transacionais.
- **Soft Delete Padronizado**:
  - Quando aplicável à entidade de negócio, implementar soft delete com os campos:
    - `deletado_em` / `deletedAt` (TIMESTAMP WITH TIME ZONE, nulo se ativo)
    - `deletado_por` / `deletedBy` (Identificador do usuário que executou a exclusão)
  - Criar índices parciais nas consultas ativas: `WHERE deletado_em IS NULL`.
  - Prover endpoints específicos para restauração quando a regra de negócio permitir.

---

## 4. Performance

- **Medir Antes de Otimizar**: Não faça micro-otimizações baseadas em suposições; paute decisões em medições e métricas.
- **Paginação Obrigatória**: Toda listagem de dados DEVE ser paginada (por cursor ou offset limitado). Proibido retornar listas sem limite explícito (ex: limite padrão = 20, máximo = 100).
- **Eliminação de N+1**: Usar eager loading (`JOIN`, `include`) ou data loaders para carregar relacionamentos.
- **Seleção Consciente**: Evite `SELECT *` indiscriminado em entidades com colunas grandes (textos longos, blobs).
- **Cache com Justificativa**: Utilizar cache (ex: Redis) apenas para dados de leitura frequente e baixa volatilidade, com TTL explícito e estratégia de invalidação clara.
- **Tarefas Longas e Assíncronas**: Operações que demoram mais de 500ms (envio de e-mails, relatórios, processamento de imagens) devem ser delegadas para filas assíncronas em background.
- **Resiliência e Recursos**:
  - Configurar connection pool com limites adequados.
  - Definir timeouts rígidos em todas as operações de banco e chamadas de rede.

---

## 5. Frontend

- **Stack Padrão (React/Next.js)**:
  - TypeScript em modo estrito (`strict: true`).
  - [Tailwind CSS](https://tailwindcss.com/) para estilização utilitária e design tokens.
  - [shadcn/ui](https://ui.shadcn.com/) / Radix UI para componentes primitivos acessíveis.
- **Reutilização de Componentes**:
  - Antes de criar um novo componente visual, verifique se já existe um componente adequado no design system.
  - Proibido duplicar componentes de botões, inputs, modais e tabelas.
- **Estados Visuais Obrigatórios**:
  Toda tela ou componente interativo DEVE tratar explicitamente os seguintes 6 estados:
  1. `Carregando (Loading)`: Skeletons ou indicadores de progresso não bloqueantes.
  2. `Erro (Error)`: Mensagens claras com ação de retry.
  3. `Vazio (Empty State)`: Instruções amigáveis e botão de ação primária (ex: "Cadastrar primeiro item").
  4. `Sucesso (Success)`: Feedback visual adequado (toasts, alertas).
  5. `Desabilitado (Disabled)`: Estados visuais e bloqueio funcional durante processamento.
  6. `Interativo Padrão (Default)`.
- **Responsividade e Acessibilidade**:
  - Suporte completo a telas: Mobile (< 640px), Tablet (640px - 1024px) e Desktop (> 1024px).
  - Conformidade com WCAG 2.1 Nível AA (navegação por teclado, leitor de tela, tags semânticas `aria-*`).

---

## 6. Tratamento de Erros

- **Contrato Único de Resposta de Erro**:
  Todas as APIs DEVEM retornar erros no formato unificado JSON:

```json
{
  "sucesso": false,
  "codigo": "USUARIO_NAO_ENCONTRADO",
  "mensagem": "O usuário especificado não foi encontrado no sistema.",
  "detalhes": null,
  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479"
}
```

- **Regras para Frontend**:
  - O frontend deve tomar decisões de fluxo utilizando o campo `codigo` (código de erro canônico), NUNCA comparando strings do campo `mensagem`.
- **Segurança de Erros**:
  - NUNCA retorne stack traces, detalhes de queries SQL ou dados internos do servidor para o cliente em ambientes de produção.

---

## 7. Autenticação

- **Arquitetura de Tokens Segura**:
  - Access Token de curta duração (ex: 15 minutos).
  - Refresh Token de longa duração (ex: 7 dias), armazenado em cookie seguro (`HttpOnly`, `Secure`, `SameSite=Strict`) ou banco de dados com suporte a rotação e revogação imediata.
- **Capacidades Mínimas Exigidas**:
  - Fluxo completo de Login, Logout e Refresh Token.
  - Revogação de sessões e logout em todos os dispositivos.
  - Recuperação segura de senha com token temporário e de uso único.
  - Política de senhas fortes e hash seguro utilizando **Argon2id** ou **bcrypt** (work factor >= 12).
  - Rate limiting rigoroso em rotas de autenticação (prevenção de força bruta).
  - Suporte a MFA (TOTP) para operações críticas.

---

## 8. Autorização

- **Backend Authority**: Toda validação de permissão DEVE ser executada no backend. Esconder elementos no frontend é apenas conveniência de interface, não segurança.
- **Princípio do Menor Privilégio e Deny-by-Default**: Todo recurso é restrito por padrão até que uma permissão explícita seja concedida.
- **Padrão Hierárquico de Permissões**:
  - Formato: `modulo.recurso.acao`
  - *Exemplo*:
    - `financeiro.faturas.visualizar`
    - `financeiro.faturas.criar`
    - `financeiro.faturas.editar`
    - `financeiro.faturas.excluir`
    - `financeiro.faturas.restaurar`

---

## 9. Governança e Auditoria

- **Trilha de Auditoria Obrigatória**:
  Toda operação relevante de mutação de dados (criação, edição, exclusão, restauração, concessão de privilégios) DEVE registrar um log de auditoria com:
  - `autor_id` / `quem`: Identificador do usuário ou serviço responsável.
  - `timestamp` / `quando`: Data/hora exata em UTC.
  - `acao`: Verbo da operação (`CRIAR`, `EDITAR`, `EXCLUIR`, `RESTAURAR`).
  - `recurso`: Nome da entidade afetada (ex: `faturas`).
  - `registro_id`: Identificador único do registro alterado.
  - `valor_anterior`: Estado anterior em JSON (para edições/exclusões).
  - `valor_novo`: Estado novo em JSON.
  - `origem_ip` / `user_agent`: Metadados de rede da requisição.
  - `correlationId`: Identificador rastreável da requisição.
  - `resultado`: Sucesso ou Falha.
- **Proteção Estrita de Dados**: NUNCA registre senhas, secrets, tokens ou números completos de cartão em logs ou trilhas de auditoria.

---

## 10. Módulo Central de Configurações

- Comportamentos configuráveis do sistema devem ser administráveis através de um módulo central de configurações organizado por abas:
  ```text
  Configurações
  ├── Geral
  ├── Segurança
  ├── Usuários & Sessões
  ├── Permissões & Perfis
  ├── Notificações
  ├── Integrações & Webhooks
  ├── Auditoria
  └── Módulos de Negócio
      ├── Financeiro
      └── ...
  ```
- **Cuidado**: Não transforme regras de domínio imutáveis em configurações dinâmicas sem necessidade comprovada.

---

## 11. Estratégia de Testes

- **Pirâmide de Testes**:
  1. *Testes Unitários*: Regras de negócio puras em Services, utilitários, validações e DTOs (cobertura prioritária).
  2. *Testes de Integração*: APIs, repositórios de banco de dados, middlewares de permissão e autenticação.
  3. *Testes E2E*: Fluxos críticos de ponta a ponta com Playwright.
  4. *Testes de Performance/Carga*: k6 para cenários de concorrência e alto volume.
- **Ferramental Recomendado**:
  - *Node.js/React*: Vitest, Testing Library, Supertest, Playwright.
  - *Python*: Pytest, HTTPX, Playwright.
  - *Carga*: k6.

---

## 12. Integrações Externas

- **Resiliência Mandatória**:
  - Definir timeouts explícitos em todas as chamadas HTTP externas (ex: max 5000ms).
  - Implementar retries com Exponential Backoff e Jitter para falhas transitórias.
  - Utilizar **Circuit Breaker** para evitar saturação em integrações instáveis.
  - Utilizar chaves de **Idempotência** (`Idempotency-Key`) em requisições mutáveis.
  - Validar estritamente o payload de resposta de serviços externos.

---

## 13. Observabilidade e Produção

- **Logs Estruturados**: Formato JSON com campos canônicos (`timestamp`, `level`, `mensagem`, `correlationId`, `servico`, `ambiente`).
- **Health Checks**:
  - `/health/liveness`: Verifica se o processo está vivo.
  - `/health/readiness`: Verifica se dependências (banco de dados, cache) estão prontas.
- **Docker Multi-Stage**: Imagens de produção mínimas e sem ferramentas de build desnecessárias.
- **Gerenciamento de Segredos**: Nunca comitar arquivos `.env` ou secrets; injetar variáveis via ambiente ou Secrets Manager.

---

## 14. Protocolo de Atuação para Agentes de IA

### 14.1 Ciclo de Execução Obrigatório
1. **Leitura de Contexto**: Ler este documento `AGENTS.md` e os guias pertinentes em `docs/`.
2. **Entendimento da Arquitetura**: Analisar o repositório antes de propor alterações.
3. **Planejamento Técnico**: Identificar todos os arquivos que serão criados ou alterados e planejar a execução.
4. **Implementação Incremental**: Escrever código limpo, coeso e aderente às regras de português de negócio.
5. **Verificação de Qualidade**: Validar testes, segurança, tipagem e performance.
6. **Relatório Claro**: Explicar com precisão as alterações realizadas.

### 14.2 O que a IA NUNCA DEVE Fazer:
❌ **Inventar APIs, endpoints, bibliotecas ou tabelas inexistentes**.  
❌ **Inserir credenciais, API keys ou tokens no código**.  
❌ **Executar migrations destrutivas sem autorização explícita**.  
❌ **Apagar arquivos ou códigos funcionais sem justificativa**.  
❌ **Afirmar falsamente que executou testes que não foram rodados**.  
❌ **Fazer overengineering criando dezenas de interfaces e factories para tarefas triviais**.
