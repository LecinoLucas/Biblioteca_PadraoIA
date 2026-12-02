# Changelog

Todas as alterações notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning (SemVer)](https://semver.org/lang/pt-BR/).

## [2.2.0] - 2026-08-29

### Adicionado
- **Hardening e Classificação das Regras do LES**:
  - Classificação formal em **Nível A** (Princípios Obrigatórios: simplicidade, segurança, testabilidade, observabilidade, limites de arquivos), **Nível B** (Padrões Preferenciais: Modular Monolith, React+TS, shadcn/ui, PostgreSQL) e **Nível C** (Capacidades Opcionais/Condicionais: Redis, Kafka, mensageria, microsserviços, feature flags, distributed locks).
  - Reforço do mecanismo anti-overengineering: *"Preparar para evolução não significa implementar antecipadamente a solução de escala."*
- **Aprimoramento da CLI Oficial (`@lecinolucas/les`)**:
  - `les check`: Quality Gate estritamente determinístico que valida presença de contratos, versão registrada, proteção de secrets e integridade de governança.
  - `les audit`: Diagnóstico estruturado por categorias (Arquitetura, Banco, Segurança, Frontend, Testes, Governança) com transparência total e sem pontuações artificiais ("100/100").
  - Geração automática de manifesto leve `.les/manifest.json` com metadados da stack, versão e domínios.
  - `les update`: Suporte a verificação de versão via `.les/manifest.json` e `AGENTS.md`.
  - Suporte poliglota aprimorado (detecção precisa de stacks Python/FastAPI, monorepos híbridos Python + React e Node.js).
- **Validação e Testes**:
  - Suíte de testes automatizados expandida para 8 cenários determinísticos.
  - Validação E2E em 3 perfis de projeto temporários (Pequeno CRUD, Empresarial e Python + IA).

---

## [2.1.0] - 2026-08-29


### Adicionado
- **LES Frontend Foundation & Executable Design System**:
  - Definição canônica da **LES Frontend Foundation** como base executável e reutilizável para novos projetos.
  - Separação formal entre a Fundação do LES (estrutura, comportamento, tokens, UX) e a Identidade do Projeto (marca, cores, logo).
  - Regra de seleção de componentes (*Biblioteca existente > componente reutilizável > composição > componente de domínio > CSS custom*).
  - Formulação das **7 Perguntas de Corte de Ruído** com base na Regra de Ouro de UX.
  - **Checklist da Frontend Foundation** com 22 itens normativos de validação (DoD).
  - Criação do manual especializado `skills/les-frontend/configuracoes-ui.md` para telas de configurações globais e modulares.
- **Templates Executáveis Oficiais em `templates/frontend/`**:
  - `templates/frontend/tokens-tema.css`: Tokens CSS semânticos para tema Claro e Escuro.
  - `templates/frontend/app-shell-base.tsx`: App Shell corporativo com Sidebar colapsável, Header multiempresa e Breadcrumbs.
  - `templates/frontend/tabela-base.tsx`: Tabela com busca debounce 300ms, paginação, menu `[⋮]` e Mobile Cards.
  - `templates/frontend/seletor-contextual.tsx`: Seletor com cadastro *in-place* e auto-seleção sem perda de contexto.
  - `templates/frontend/valor-sensivel.tsx`: Mascaramento visual com alternância Mostrar/Ocultar (`R$ ••••••••`).
  - `templates/frontend/kpi-card.tsx`: Card de KPI acionável com drill-down e comparativos temporais.
  - `templates/frontend/configuracao-pagina.tsx`: Template de tela de configurações com abas modulares.
- **Atualização da CLI Oficial `@lecinolucas/les` para v2.1.0**.

---

## [2.0.0] - 2026-08-29


### Adicionado
- **LES Frontend & UX 2.0 Standard Unificado**:
  - Transformação da governança de frontend para fazer a IA pensar como um **Product Designer & Engenheiro Frontend Sênior** antes de codificar React.
  - Fluxo mental obrigatório de 11 etapas de UX e a Regra de Ouro: *"Não criar interface apenas para preencher espaço"*.
  - Manual de App Shell corporativo flexível (`app-shell.md`) com Header multiempresa, Breadcrumbs e Sidebar colapsável.
  - Matriz comparativa de superfícies (`modais-e-drawers.md`): Modal vs Drawer lateral vs Página dedicada.
  - Fortalecimento do padrão de **Cadastro Contextual In-Place** (`cadastro-contextual.md`).
  - Mascaramento e privacidade de dados sensíveis e financeiros (`valores-sensiveis.md`).
  - Cobertura obrigatória para os **9 estados de interface** (`estados-interface.md`), incluindo `OFFLINE/UNAVAILABLE`.
  - Padrão estrutural de páginas (`padrao-de-pagina.md`), navegação referencial (`modulos-e-abas.md`) e organização de componentes (`arquitetura-componentes.md`).
  - 8 Prompts especializados de concepção e revisão de UX/Frontend em `prompts/`.
  - Templates de componentes enriquecidos para os 9 estados em `templates/frontend/estados-interface.tsx`.
- **Atualização da CLI Oficial `@lecinolucas/les` para v2.0.0**.

---

## [1.5.0] - 2026-08-29


### Adicionado
- **LES Frontend & UX 2.0 Standard**:
  - Transformação da governança de frontend para fazer a IA pensar como um **Product Designer & Engenheiro Frontend Sênior** antes de codificar.
  - Inclusão do fluxo de 11 etapas de decisão de UX e a Regra de Ouro: *"Não criar interface apenas para preencher espaço"*.
  - Manual de App Shell corporativo (`app-shell.md`) com Header multiempresa, Breadcrumbs e Sidebar colapsável.
  - Matriz comparativa de superfícies (`modais-e-drawers.md`): Modal vs Drawer lateral vs Página dedicada.
  - Fortalecimento do padrão de **Cadastro Contextual In-Place** (`cadastro-contextual.md`).
  - Mascaramento de dados confidenciais e financeiros (`valores-sensiveis.md`).
  - Cobertura obrigatória para os **9 estados de interface** (`estados-interface.md`), incluindo `OFFLINE/UNAVAILABLE`.
  - Padrão estrutural de páginas (`padrao-de-pagina.md`) e organização de componentes (`arquitetura-componentes.md`).
- **8 Prompts Especializados de Concepção e Revisão**:
  - `prompts/frontend-design.md`
  - `prompts/ux-review.md`
  - `prompts/component-review.md`
  - `prompts/dashboard-review.md`
  - `prompts/responsive-review.md`
  - `prompts/accessibility-review.md`
  - `prompts/design-system-review.md`
  - `prompts/frontend-performance-review.md`
- **Atualização da CLI Oficial `@lecinolucas/les` para v1.5.0**.

---

## [1.4.0] - 2026-08-29

### Adicionado
- LES Frontend Standard inicial e Design Tokens semânticos.

---

## [1.3.0] - 2026-08-29

### Adicionado
- CLI Oficial `@lecinolucas/les` com comando `init`, analisadores e testes E2E.

---

## [1.2.0] - 2026-08-29

### Adicionado
- LES Bootstrap Skill Mestre (`skills/les-bootstrap/SKILL.md`).

---

## [1.1.0] - 2026-08-29

### Adicionado
- Modular Monolith, Horizontes H1/H2/H3, EDA, Idempotência, Multi-Tenant e ADRs.

---

## [1.0.0] - 2026-08-29

### Adicionado
- Lançamento inicial do Lucas Engineering Standard (LES).
