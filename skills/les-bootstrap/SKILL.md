---
name: les-bootstrap
description: Skill mestre de inicialização e adaptação do Lucas Engineering Standard (LES) para projetos novos ou existentes.
---

# Objetivo
Inicializar ou reavaliar a governança de engenharia de um projeto (novo ou existente), adaptando os princípios e padrões do **Lucas Engineering Standard (LES)** à realidade e escopo do projeto, e gerando os arquivos de governança locais:
- `AGENTS.md` (Fonte de verdade viva do projeto)
- `CLAUDE.md` (Ponto de entrada rápido para Claude Code)
- `docs/arquitetura.md` (Documentação da arquitetura real do projeto)
- `docs/decisoes/` (ADRs para exceções ou escolhas estruturais)

Após a execução desta skill, o projeto passa a ser governado exclusivamente pelos seus próprios arquivos gerados, dispensando a consulta contínua ao repositório LES para tarefas cotidianas.

---

# Quando Usar
- **Primeira Inicialização de um Projeto Novo**: Para desenhar a arquitetura, definir módulos, stack e padrões antes de iniciar o código.
- **Onboarding em Projeto Existente**: Para mapear a arquitetura real, identificar débitos técnicos e gerar as regras de convivência e evolução sem reescrever o código existente.
- **Reavaliação Arquitetural**: Quando o projeto atingir um novo horizonte de crescimento (H2 ou H3) e necessitar de ajuste formal de diretrizes.

> **Importante**: Esta skill NÃO deve ser executada a cada tarefa simples. Ela é uma skill de inicialização e alinhamento de governança.

---

# Processo de Execução Passo a Passo

```text
               ┌───────────────────────────────┐
               │    Invocação: les-bootstrap   │
               └───────────────┬───────────────┘
                               │
               ┌───────────────▼───────────────┐
               │    Identificar Cenário:       │
               │    Projeto Novo vs Existente  │
               └───────┬───────────────┬───────┘
                       │               │
       ┌───────────────▼┐             ┌▼────────────────┐
       │  PROJETO NOVO  │             │ PROJETO EXIST.  │
       │  Inicialização │             │  Inicialização  │
       │    Completa    │             │   Adaptativa    │
       └───────┬────────┘             └────────┬────────┘
               │                               │
               └───────────────┬───────────────┘
                               │
            ┌──────────────────▼──────────────────┐
            │   Classificar Horizontes (H1/H2/H3) │
            │   Aplicar Modular Monolith First    │
            └──────────────────┬──────────────────┘
                               │
            ┌──────────────────▼──────────────────┐
            │   Gerar Arquivos do Projeto:        │
            │   1. AGENTS.md                      │
            │   2. CLAUDE.md                      │
            │   3. docs/arquitetura.md            │
            │   4. docs/decisoes/ (se exceções)   │
            └──────────────────┬──────────────────┘
                               │
            ┌──────────────────▼──────────────────┐
            │   Apresentar Resumo de Inicialização│
            └─────────────────────────────────────┘
```

---

## 1. Fluxo para PROJETO NOVO (Inicialização Completa)

Ao iniciar um projeto do zero, a IA deve analisar os requisitos e definir:
1. **Objetivo de Negócio**: Problema resolvido, personas e fluxos vitais.
2. **Stack Tecnológica**:
   - Backend: Node.js (TypeScript) ou Python (FastAPI).
   - Frontend: React + Next.js + Tailwind CSS + shadcn/ui.
   - Banco de Dados: PostgreSQL relacional com migrations.
3. **Arquitetura Base**: **Modular Monolith** como padrão H1.
4. **Mapeamento de Módulos**: Identificar módulos coesos (ex: `usuarios`, `autenticacao`, `financeiro`).
5. **Autenticação & Autorização**: Modelo de tokens e permissões `modulo.recurso.acao`.
6. **Integrações & Processamento Assíncrono**: Identificar serviços externos e necessidades de filas/jobs.
7. **IA como Provider**: Caso utilize LLMs, aplicar interface `ProvedorIA` desacoplada com fallback.
8. **Estratégia de Testes**: Pirâmide adaptada (Vitest/Pytest + Supertest + Playwright).
9. **Observabilidade & Deploy**: Logs em JSON, health checks e Docker multi-stage.

---

## 2. Fluxo para PROJETO EXISTENTE (Inicialização Adaptativa)

Se o projeto já possuir código-fonte, a IA **NÃO DEVE** propor refatorações em massa ou reestruturação destrutiva. A IA deve:
1. **Mapear a Arquitetura Real**: Identificar framework, ORM, rotas, convenções e banco de dados em uso.
2. **Identificar Módulos e Dependências**: Como o código está organizado atualmente.
3. **Mapear Débitos Técnicos e Riscos**: Pontos de acoplamento, consultas sem índice ou falta de autenticação.
4. **Preservar Funcionalidades**: Garantir que as regras do LES sejam aplicadas progressivamente (H1 -> H2), sem quebrar o que já funciona.
5. **Gerar Documentação Fiel**: O `AGENTS.md` e `docs/arquitetura.md` devem descrever a arquitetura real do projeto, estabelecendo regras para novos desenvolvimentos.

---

## 3. Especificação do `AGENTS.md` a ser Gerado

O `AGENTS.md` do projeto deve ser conciso, direto e cobrir exatamente as seções abaixo:

```markdown
# AGENTS.md — Contrato do Projeto [Nome do Projeto]

## Projeto
[Objetivo, escopo e premissas fundamentais]

## Stack
[Linguagens, frameworks, banco, ORM, bibliotecas de UI e runtime]

## Arquitetura
[Modular Monolith, limites de camadas, horizonte atual H1/H2]

## Estrutura
[Árvore de diretórios real do projeto]

## Módulos
[Lista dos módulos de negócio e suas responsabilidades]

## Banco de Dados
[PostgreSQL, migrations, foreign keys, índices, soft delete se aplicável]

## Segurança
[OWASP Top 10, sanitização, secrets via env, rate limit, CORS]

## Autenticação
[Access Token curto + Refresh rotativo em HttpOnly, política de senhas, MFA]

## Autorização
[Permissões no formato modulo.recurso.acao, deny-by-default no backend]

## LES Frontend Foundation & UX
[Fundação executável reutilizável, Design System semântico, App Shell flexível, 11 perguntas de UX, cadastro contextual in-place, dados sensíveis mascarados, templates de templates/frontend/, 9 estados de tela]


## Governança

[Conventional commits, branches, ADRs para decisões relevantes]

## Configuração
[Módulo central de configurações em abas, sem expor segredos]

## Tratamento de Erros
[Contrato padronizado: sucesso, codigo, mensagem, detalhes, correlationId]

## Testes
[Vitest/Pytest, Supertest, Playwright, foco em regras críticas]

## Performance
[Paginação obrigatória, sem N+1, queries parametrizadas, medição prévia]

## Observabilidade
[Logs estruturados JSON com correlationId, /health/liveness e /health/readiness]

## Integrações
[Timeouts rígidos, retry com backoff/jitter, idempotencyKey em mutações]

## IA (se aplicável)
[Interface ProvedorIA desacoplada, fallback automático, controle de tokens/custo]

## Produção
[Docker multi-stage, variáveis de ambiente, zero-downtime migrations]

## Definition of Done (DoD)
[Checklist obrigatório de conclusão de features adaptado ao projeto]

## Regras para Agentes de IA
[Código de negócio em português, arquivos < 500 linhas, não inventar APIs/tabelas, testes reais]

## Exceções Arquiteturais
[Lista de desvios autorizados com link para os ADRs em docs/decisoes/]
```

---

## 4. Especificação do `CLAUDE.md` a ser Gerado

```markdown
# CLAUDE.md — Instruções para Claude Code

Leia `AGENTS.md` antes de qualquer alteração. Ele é a fonte primária de verdade deste projeto.

## Fluxo de Desenvolvimento
1. Entender o requisito de negócio.
2. Identificar os módulos afetados.
3. Avaliar impacto em banco, backend, frontend e permissões.
4. Planejar a alteração antes de codificar.
5. Implementar com código de negócio em português e responsabilidade única.
6. Executar e validar testes automatizados.
7. Revisar segurança (OWASP), performance e tratamento de erros.
8. Validar a Definition of Done (DoD).
9. Relatar com clareza as alterações realizadas.

## Comandos Rápidos
- Dev: `npm run dev` (ou comando equivalente)
- Testes: `npm test`
- Linter: `npm run lint`
- Build: `npm run build`
```

---

## 5. Especificação do `docs/arquitetura.md` a ser Gerado

Deve documentar estritamente a arquitetura **REAL** do projeto:
- Diagrama textual/Mermaid do fluxo de dados e camadas.
- Lista de módulos e seus contratos públicos.
- Esquema de banco de dados e relacionamentos.
- Estratégia de autenticação e autorização.
- Filas, eventos ou integrações existentes (apenas o que existir).
- Horizontes de evolução (H1 atual e preparação para H2).

---

## 6. Registro de Exceções (ADRs)

Se o projeto necessitar violar ou flexibilizar alguma regra canônica do LES (ex: usar banco não-relacional, arquitetura serverless ou framework específico):
1. **NÃO ignore silenciosamente**.
2. Crie um ADR em `docs/decisoes/ADR-001-nome-da-decisao.md` contendo:
   - Contexto e Problema
   - Alternativas Avaliadas
   - Decisão e Justificativa
   - Consequências e Trade-offs
3. Referencie o ADR na seção `## Exceções Arquiteturais` do `AGENTS.md`.

---

# Regras Estritas de Execução da Skill

- ❌ **Proibido Copiar Cegamente**: Nunca copie toda a documentação do repositório LES para o projeto alvo. Gere apenas os arquivos adaptados (`AGENTS.md`, `CLAUDE.md`, `docs/arquitetura.md`).
- ❌ **Proibido Overengineering**: Não force Redis, Kafka, microsserviços ou Kubernetes se o projeto não necessitar.
- ❌ **Proibido Alteração Destrutiva**: Em projetos existentes, preserve a estrutura funcional e adapte as diretrizes.

---

# Checklist de Conclusão da Inicialização

- [ ] O cenário (Novo vs Existente) foi corretamente identificado?
- [ ] As decisões foram mapeadas no Horizonte H1 sem complexidade prematura de H3?
- [ ] O arquivo `AGENTS.md` foi gerado com todas as 21 seções preenchidas de forma específica?
- [ ] O arquivo `CLAUDE.md` foi gerado com os comandos e fluxo do projeto?
- [ ] O documento `docs/arquitetura.md` descreve apenas componentes reais?
- [ ] Eventuais exceções foram documentadas através de ADRs?

---

# Formato do Relatório Final de Inicialização

Ao concluir a execução da skill, a IA deve apresentar:

```text
Projeto inicializado com sucesso via Lucas Engineering Standard (LES).

- Stack: [Linguagens, frameworks e banco]
- Arquitetura: [Modular Monolith H1]
- Módulos Mapeados: [Lista dos módulos]
- Padrões Aplicados: [Código em português, DTOs, Erros padronizados, etc.]
- Decisões & Horizontes: [H1 implementado, H2 planejado]
- Exceções Registradas: [Nenhuma ou lista de ADRs]
- Próximos Passos: [Instruções de início de desenvolvimento]
```
