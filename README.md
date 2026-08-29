# Lucas Engineering Standard (LES)

[![Versão](https://img.shields.io/badge/vers%C3%A3o-1.0.0-blue.svg)](./CHANGELOG.md)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](./LICENSE)
[![Padrão de Agentes](https://img.shields.io/badge/AI--Ready-AGENTS.md-orange.svg)](./AGENTS.md)

O **Lucas Engineering Standard (LES)** é um padrão de engenharia de software reutilizável, modular e rigoroso, projetado para guiar equipes de desenvolvimento e **agentes de Inteligência Artificial autônomos (Claude Code, OpenAI Codex, Antigravity, GitHub Copilot Workspace)** na concepção, construção e manutenção de aplicações de alta qualidade.

---

## 🎯 O Problema que o LES Resolve

Com o avanço dos agentes de IA no desenvolvimento de software, surgiram desafios críticos:
- **Inconsistência Arquitetural**: IAs geram padrões diferentes a cada prompt se não forem estritamente instruídas.
- **Overengineering Desnecessário**: Criação de camadas e abstrações excessivas que dificultam a manutenção.
- **Vulnerabilidades de Segurança**: Falhas de autorização, falta de sanitização e vazamento de dados sensíveis.
- **Erros Sem Padrão**: Dificuldade de tratamento no frontend devido a formatos de resposta inconsistentes.
- **Falta de Governança e Rastreabilidade**: Ausência de logs de auditoria estruturados e controles administrativos.

O LES atua como a **espinha dorsal de engenharia**, garantindo que qualquer desenvolvedor ou agente de IA produza código limpo, previsível, seguro e performático.

---

## 🏛️ Princípios Fundamentais

1. **Simplicidade e Pragmatismo**: Menos código é melhor do que código complexo. Evite abstrações pré-maturas.
2. **Responsabilidade Única**: Arquivos concisos (< 300 linhas recomendadas, limite de 500 linhas) e foco estrito por camada.
3. **Código de Negócio em Português**: Nomes de entidades, métodos de domínio e variáveis em português; tecnologias e bibliotecas em seus termos universais.
4. **Segurança por Padrão (Secure by Design)**: *Deny-by-default*, autenticação robusta (Access + Refresh token revogável), autorização granular no backend e prevenção OWASP Top 10.
5. **Performance Baseada em Evidências**: Medir antes de otimizar; paginação obrigatória, consultas indexadas e eliminação de N+1 queries.
6. **Governança & Rastreabilidade**: Logs estruturados em JSON, `correlationId` ponta a ponta e auditoria completa de alterações relevantes.
7. **AI-First**: Estrutura otimizada para leitura contextual por agentes autônomos de IA.

---

## 📂 Estrutura do Repositório

```text
lucas-engineering-standard/
│
├── README.md                      # Visão geral, princípios e guia de utilização
├── LICENSE                        # Licença MIT
├── CONTRIBUTING.md                # Diretrizes para contribuição e governança
├── CHANGELOG.md                   # Histórico de versões (SemVer)
├── AGENTS.md                      # Contrato mestre normativo para agentes de IA
├── CLAUDE.md                      # Configurações e diretrizes para Claude Code
│
├── docs/                          # Manuais técnicos detalhados
│   ├── arquitetura.md             # Camadas, limites e fluxo de dados
│   ├── backend.md                 # Padrões REST, controllers, services, repositories
│   ├── frontend.md                # React, TypeScript, shadcn/ui, Tailwind, acessibilidade
│   ├── banco-de-dados.md          # Migrations, integridade, índices, soft delete
│   ├── seguranca.md               # OWASP Top 10, sanitização, secrets e proteção
│   ├── autenticacao.md            # Sessões, refresh token, revogação, MFA, rate limit
│   ├── autorizacao.md             # PBAC/RBAC, menor privilégio e deny-by-default
│   ├── governanca.md              # Rastreabilidade, conformidade e compliance
│   ├── auditoria.md               # Schema de logs de auditoria e retenção
│   ├── configuracao.md            # Módulo central de configurações em abas
│   ├── tratamento-de-erros.md     # Contrato unificado de erro com correlationId
│   ├── testes.md                  # Pirâmide de testes (Unitários, Integração, E2E, Carga)
│   ├── performance.md             # Diretrizes de medição, cache, queries e pools
│   ├── observabilidade.md         # Logs estruturados, métricas Prometheus, tracing
│   ├── integracoes.md             # Resiliência, timeouts, circuit breaker, idempotência
│   ├── producao.md                # 12-Factor, multi-stage Docker, backup, rollback
│   ├── ci-cd.md                   # Pipelines automatizados de validação e entrega
│   └── inteligencia-artificial.md # Diretrizes de conduta e restrições para agentes de IA
│
├── skills/                        # Skills operacionais especializadas (SKILL.md)
│   ├── planejamento/              # Decomposição de escopo e análise de impacto
│   ├── arquitetura/               # Desenho de módulos, camadas e contratos
│   ├── backend/                   # Implementação de APIs, services e repositórios
│   ├── frontend/                  # Componentização, layout responsivo e acessibilidade
│   ├── banco-de-dados/            # Criação de migrations, índices e constraints
│   ├── autenticacao/              # Implementação de login, refresh token e sessões
│   ├── seguranca/                 # Auditoria OWASP, sanitização e proteção de borda
│   ├── governanca/                # Estruturação de permissões e controle administrativo
│   ├── testes/                    # Criação de testes unitários e de integração
│   ├── e2e/                       # Testes de ponta a ponta com Playwright
│   ├── performance/               # Otimização de queries, profiling e k6
│   ├── integracoes/               # Clientes HTTP resilientes e webhooks seguros
│   ├── docker/                    # Dockerfiles multi-stage e compose de desenvolvimento
│   ├── ci-cd/                     # Pipelines GitHub Actions para CI e CD
│   ├── observabilidade/           # Setup de logs estruturados e health checks
│   ├── code-review/               # Checklist rigoroso de revisão de código
│   └── production-readiness/      # Verificação final de prontidão para deploy
│
├── prompts/                       # Prompts padronizados para guiar agentes
│   ├── novo-projeto.md            # Bootstrap completo de novo repositório
│   ├── nova-feature.md            # Análise de impacto e implementação de feature
│   ├── code-review.md             # Análise multidimensional de código
│   ├── security-review.md         # Varredura de vulnerabilidades e secrets
│   ├── performance-review.md      # Identificação de gargalos e N+1
│   ├── e2e-testing.md             # Escrita de suítes de testes de ponta a ponta
│   └── production-check.md        # Validação de produção antes de release
│
└── templates/                     # Modelos prontos para acelerar novos projetos
    ├── projeto/                   # .editorconfig, .gitignore, env.example, README
    ├── backend/                   # DTOs, Controllers, Services e Repositórios base
    ├── frontend/                  # Componente base com estados e acessibilidade
    ├── docker/                    # Dockerfiles multi-stage para Node e Python
    └── ci/                        # Workflows de CI/CD para GitHub Actions
```

---

## 🚀 Como Utilizar em Novos Projetos

### 1. Inicializando um Projeto com o LES
Ao iniciar um novo projeto, copie a estrutura base e aponte para o LES:
1. Copie os arquivos de `templates/projeto/` para a raiz do seu novo projeto.
2. Adicione o arquivo `AGENTS.md` na raiz do novo projeto (ou crie um link para este padrão).
3. Utilize o prompt [`prompts/novo-projeto.md`](./prompts/novo-projeto.md) com seu agente de IA para desenhar o escopo inicial.

---

## 🤖 Como Utilizar com Agentes de IA

### Com Claude Code
O Claude Code lê automaticamente o arquivo [`CLAUDE.md`](./CLAUDE.md) e [`AGENTS.md`](./AGENTS.md) presentes na raiz do projeto.
Para executar tarefas específicas, instrua o Claude a carregar as skills correspondentes:
```bash
claude "Execute o planejamento da feature de faturamento seguindo skills/planejamento/SKILL.md e prompts/nova-feature.md"
```

### Com OpenAI Codex / GitHub Copilot
Forneça o arquivo `AGENTS.md` como contexto de sistema ou instrução primária de workspace. Em chats interativos, use os arquivos da pasta `prompts/` como mensagens de inicialização.

### Com Antigravity / Gemini
O Antigravity consome nativamente os arquivos `AGENTS.md` e as pastas em `skills/` para orquestrar subagentes especializados em cada fase do ciclo de desenvolvimento.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](./LICENSE) para mais informações.
