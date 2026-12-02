# Lecino Lucas Engineering Standard (LES) — v2.2.0

[![NPM Version](https://img.shields.io/npm/v/@lecinolucas/les.svg?color=blue)](https://www.npmjs.com/package/@lecinolucas/les)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](./LICENSE)
[![AI-Ready](https://img.shields.io/badge/AI--Ready-AGENTS.md-orange.svg)](./AGENTS.md)
[![Frontend Foundation](https://img.shields.io/badge/Frontend--Foundation-Design%20System%20%7C%20shadcn-teal.svg)](./docs/frontend.md)
[![CLI](https://img.shields.io/badge/CLI-npx%20%40lecinolucas%2Fles-purple.svg)](./docs/cli.md)

> *"Design for evolution, not for imaginary scale."*

---

## 📖 1. O que é o LES?

O **Lecino Lucas Engineering Standard (LES)** é um padrão operacional de engenharia de software e arquitetura de interface para desenvolvimento assistido por Inteligência Artificial (**Claude Code, OpenAI Codex, Antigravity, GitHub Copilot**) e equipes de desenvolvimento.

Ele unifica **Backend Modular (Modular Monolith)** e a **LES Frontend Foundation** em um contrato executável vivo (`AGENTS.md`), garantindo que qualquer sistema pareça desenhado e construído por uma única equipe de produto.

---

## 🎯 2. Qual problema ele resolve?

- **Alucinação e Fragmentação por IAs**: Evita que agentes de IA inventem layouts divergentes, criem classes CSS arbitrárias, usem bibliotecas conflitantes ou adotem microsserviços prematuros.
- **Overengineering Prematuro**: Impede a introdução antecipada de filas, Redis, Kafka ou microsserviços sem problema real comprovado.
- **Reinvenção de Roda no Frontend**: Fornece componentes e templates executáveis prontos (App Shell, Tabelas com Debounce, Seletores Contextuais in-place, Mascaramento de Valores Sensíveis, KPIs com Drill-Down).
- **Falta de Governança Viva**: Substitui wikis estáticas esquecidas por contratos locais executáveis (`AGENTS.md` e `.les/manifest.json`).

---

## 👥 3. Para quem serve?

- **Desenvolvedores e Engenheiros**: Que utilizam IA diariamente e desejam manter código coeso, tipado, testável e sustentável.
- **Líderes Técnicos e Arquitetos**: Que precisam de consistência visual e arquitetural entre dezenas de módulos e squads.
- **Projetos Novos (Greenfield)**: Para iniciar em minutos com arquitetura modular e Frontend Foundation já configurados.
- **Projetos Existentes (Brownfield)**: Para mapear a stack real e estabelecer regras claras de convivência e evolução sem reescrita.

---

## 🚫 4. O que o LES NÃO é?

- **NÃO é um framework invasivo**: O LES não obriga runtime proprietário. Ele organiza código em React, TypeScript, Node.js, Python, PostgreSQL, etc.
- **NÃO força microsserviços**: O padrão adota **Modular Monolith First** (Horizonte H1).
- **NÃO instala Redis, Kafka ou Kubernetes por padrão**: Tecnologias distribuídas são tratadas como capacidades opcionais de Nível C (somente com necessidade comprovada).
- **NÃO substitui o julgamento de engenharia**: O LES fornece princípios, contratos e ferramentas de validação; as decisões de produto continuam humanas.

---

## ⚡ 5. Início Rápido (Quick Start)

Na raiz de qualquer projeto (novo ou existente), execute:

```bash
npx @lecinolucas/les init
```

```text
================================================================================
  Lucas Engineering Standard (LES) — CLI Oficial v2.2.0
  "Design for evolution, not for imaginary scale."
================================================================================

ℹ Analisando diretório: /meu-projeto
  Cenário Detectado: Projeto Existente (Adaptativo)
  Linguagem / Runtime: TypeScript / Node.js
  Backend: Node.js (Fastify / Express)
  Frontend: React + Next.js + Tailwind CSS + shadcn/ui
  Banco / ORM: PostgreSQL (Prisma / Kysely)
  Módulos Mapeados: autenticacao, faturamento, clientes, dashboard
ℹ Gerando arquivos de governança do LES...
✔ Criado: AGENTS.md
✔ Criado: CLAUDE.md
✔ Criado: docs/arquitetura.md
✔ Criado: docs/decisoes/ (ADRs)
✔ Criado: .les/manifest.json

✔ Inicialização concluída com sucesso!
```

Após o `init`, abra o seu agente de IA preferido (**Claude Code**, **Codex**, **Antigravity**). O agente lerá automaticamente o `AGENTS.md` e seguirá as regras locais.

---

## 🎛️ 6. Comandos da CLI Oficial

| Comando | Finalidade |
| :--- | :--- |
| `npx @lecinolucas/les init` | Analisa a stack e gera o contrato local (`AGENTS.md`, `CLAUDE.md`, `docs/arquitetura.md`, `.les/manifest.json`). |
| `npx @lecinolucas/les check` | Executa o Quality Gate determinístico validando presença e conformidade dos arquivos obrigatórios. |
| `npx @lecinolucas/les audit` | Executa auditoria estruturada por categorias (Arquitetura, Banco, Segurança, Frontend, Testes, Governança). |
| `npx @lecinolucas/les update` | Compara a versão local do projeto com a versão mais recente do LES. |

---

## 🏛️ 7. Classificação das Regras do LES

Para evitar dogmatismos e simplificar a adoção:

- **Nível A — Princípios Obrigatórios**: Simplicidade, segurança (*deny-by-default*, zero secrets), manutenibilidade, testabilidade, observabilidade mínima (logs com `correlationId`), separação de responsabilidades e limite de arquivos < 300 linhas (máx 500).
- **Nível B — Padrões Preferenciais**: Modular Monolith First, React + TypeScript (quando React for a stack), shadcn/ui como base visual, PostgreSQL relacional, migrations versionadas e soft delete contextual.
- **Nível C — Capacidades Opcionais / Condicionais**: Redis, Kafka, mensageria assíncrona, microsserviços, multi-tenant isolado, distributed locks, feature flags e circuit breaker. Adotados **apenas quando justificados por métricas reais**.


---

## 🎨 LES Frontend Foundation & Base de Conhecimento

A IA que constrói seu frontend segue o guia normativo [`docs/frontend.md`](./docs/frontend.md), o guia mestre [`skills/les-frontend/SKILL.md`](./skills/les-frontend/SKILL.md) e seus 20 manuais especializados:

```text
skills/les-frontend/
├── SKILL.md                 # Visão geral e os 12 princípios de UX
├── app-shell.md             # App Shell: Sidebar colapsável, Header com Multiempresa, Breadcrumbs
├── fluxo-de-decisao.md      # As 11 perguntas de UX antes de codificar
├── modais-e-drawers.md      # Matriz: Modal (ações curtas) vs Drawer (detalhes/filtros) vs Página
├── cadastro-contextual.md   # Seleção + criação in-place ([+ Cadastrar]) sem perda de dados
├── permissoes-ui.md         # Visibilidade e desabilitação condicional baseada em permissões
├── acoes-contextuais.md     # Ação principal + menu [⋮] para eliminar poluição visual
├── valores-sensiveis.md     # Mascaramento de finanças e documentos (R$ •••••••• / Mostrar)
├── dashboards.md            # KPIs com drill-down e gráficos de negócio sem dados falsos
├── tabelas.md               # Busca com debounce (300ms), paginação e Mobile Cards
├── formularios.md           # Validações Zod, máscaras e feedback em 3 partes
├── estados-interface.md     # Os 9 estados obrigatórios de qualquer tela
├── feedback.md              # Toast confirma; interface contextual explica
├── configuracoes-ui.md      # Telas de configurações globais e modulares
├── responsividade.md        # Ergonomia em Mobile, Tablet e Desktop
├── acessibilidade.md        # WCAG 2.1 AA, navegação por teclado e foco visível
├── performance-frontend.md  # Code splitting, virtualização, skeletons e debounce
├── arquitetura-componentes.md # Estrutura de pastas (ui, layout, forms, tables, modais, shared)
├── modulos-e-abas.md        # Arquitetura referencial de navegação (Módulo ➔ Aba ➔ Subaba)
└── padrao-de-pagina.md      # Contrato visual: Breadcrumb ➔ Page Header ➔ Filtros ➔ Conteúdo ➔ Paginação
```

---

## 📦 Templates Executáveis Prontos para Uso (`templates/frontend/`)

- [`templates/frontend/tokens-tema.css`](./templates/frontend/tokens-tema.css): Variáveis CSS de Design Tokens para modo Claro e Escuro.
- [`templates/frontend/app-shell-base.tsx`](./templates/frontend/app-shell-base.tsx): AppShell com Sidebar colapsável, Header multiempresa, alternador de tema e Breadcrumbs.
- [`templates/frontend/tabela-base.tsx`](./templates/frontend/tabela-base.tsx): Tabela com busca debounce (300ms), paginação, menu `[⋮]` e Mobile Cards.
- [`templates/frontend/seletor-contextual.tsx`](./templates/frontend/seletor-contextual.tsx): Seletor com cadastro *in-place* e auto-seleção sem perda de dados.
- [`templates/frontend/valor-sensivel.tsx`](./templates/frontend/valor-sensivel.tsx): Mascaramento de finanças e dados pessoais (`Mostrar` / `Ocultar`).
- [`templates/frontend/kpi-card.tsx`](./templates/frontend/kpi-card.tsx): Card de KPI com variação percentual e drill-down em Drawer.
- [`templates/frontend/estados-interface.tsx`](./templates/frontend/estados-interface.tsx): Componentes auxiliares para os 9 estados de tela.
- [`templates/frontend/configuracao-pagina.tsx`](./templates/frontend/configuracao-pagina.tsx): Painel de configurações modulares em abas.

---

## 🏛️ Os 12 Princípios Fundamentais de UX do LES

1. **Reutilização Obrigatória**: A IA reutiliza componentes primitivos do shadcn/ui e Design Tokens antes de inventar código novo.
2. **Clareza Antes de Decoração**: *A interface deve mostrar somente o que ajuda o usuário a executar a tarefa atual.* Zero elementos meramente decorativos.
3. **Informação Progressiva**: Exibir primeiro o essencial; detalhes complexos em Drawers sob demanda.
4. **Ações Contextuais**: Ações de linha em tabelas agrupadas no menu `[⋮]` para não poluir o layout.
5. **Cadastro Contextual In-Place**: Seletores permitem cadastrar entidades (`[+ Cadastrar novo cliente]`) sem sair da tela e selecionam o item salvo automaticamente.
6. **Proteção de Valores Sensíveis**: Valores monetários e dados confidenciais mascarados por padrão com alternância visual (`Mostrar`).
7. **Os 9 Estados Obrigatórios**: Toda tela trata Default, Loading (Skeleton), Success, Empty State, Error, Disabled, Readonly, Permission Denied e Offline.
8. **Feedback Explicativo**: *Toast confirma. Interface contextual explica.* Mensagens de erro com *o que / por que / como resolver*.
9. **Toda Tela Possui um Objetivo**: Título substantivo claro, breadcrumb e ação primária destacada.
10. **Dados Reais e Confiáveis**: Proibido inventar dados mockados em telas de produção.
11. **Responsividade Real**: Em telas menores, tabelas convertem-se em cards verticais ergonômicos e modais em Bottom Sheets.
12. **Performance é UX**: Carregamento instantâneo via Skeletons, paginação obrigatória e debounce de 300ms.

---

## 🔍 Prompts Especializados de Concepção e Revisão

Para criação e auditoria de qualidade com agentes de IA, utilize os prompts em `prompts/`:
- [`prompts/new-screen.md`](./prompts/new-screen.md): Concepção de nova tela seguindo o Page Contract e os 9 estados.
- [`prompts/new-module.md`](./prompts/new-module.md): Criação de novo módulo respeitando limites de fronteira e navegação.
- [`prompts/new-component.md`](./prompts/new-component.md): Criação de novo componente com validação de reutilização prévia.
- [`prompts/frontend-architecture-review.md`](./prompts/frontend-architecture-review.md): Revisão de camadas e prevenção a arquivos-deus.
- [`prompts/ux-audit.md`](./prompts/ux-audit.md): Auditoria com as 7 perguntas de corte de ruído e DoD de UX.
- [`prompts/visual-consistency-review.md`](./prompts/visual-consistency-review.md): Garantia do princípio de produto desenhado por equipe única.
- [`prompts/dashboard-review.md`](./prompts/dashboard-review.md): Auditoria de KPIs acionáveis com drill-down e gráficos reais.
- [`prompts/accessibility-review.md`](./prompts/accessibility-review.md): Conformidade WCAG 2.1 AA e navegação por teclado.
- [`prompts/design-system-review.md`](./prompts/design-system-review.md): Conformidade estrita com Design Tokens e Dark Mode.
- [`prompts/frontend-performance-review.md`](./prompts/frontend-performance-review.md): Validação de debounce, lazy loading e virtualização.

---

## 🛠️ Skills Especializadas da LES Frontend Foundation

- [`skills/les-frontend-foundation`](./skills/les-frontend-foundation/SKILL.md): Contrato mestre da arquitetura visual e fluxo mental de 16 passos.
- [`skills/les-component-architecture`](./skills/les-component-architecture/SKILL.md): Separação de camadas e limites de arquivos.
- [`skills/les-design-system`](./skills/les-design-system/SKILL.md): Padrão de tokens semânticos, Dark Mode e espaçamentos.
- [`skills/les-data-table`](./skills/les-data-table/SKILL.md): Tabelas com busca debounce, ordenação, paginação e Mobile Cards.
- [`skills/les-form-patterns`](./skills/les-form-patterns/SKILL.md): React Hook Form + Zod, máscaras e feedback em 3 partes.
- [`skills/les-modal-patterns`](./skills/les-modal-patterns/SKILL.md): Dimensionamento de modais e cadastro contextual in-place.
- [`skills/les-dashboard`](./skills/les-dashboard/SKILL.md): KPIs acionáveis com drill-down e gráficos de dados reais.
- [`skills/les-ux-review`](./skills/les-ux-review/SKILL.md): As 7 perguntas de corte de ruído e auditoria de qualidade visual.


---

## 🗺️ Roadmap Oficial do LES

- **v1.0**: Fundação da Engenharia (18 docs, 17 skills, 7 prompts, templates).
- **v1.1**: Modular Monolith, Horizontes H1/H2/H3, EDA, Idempotência, Multi-Tenant e ADRs.
- **v1.2**: Bootstrap Skill (`skills/les-bootstrap/SKILL.md`).
- **v1.3**: CLI Oficial (`@lecinolucas/les`) com comando `init`, analisadores e testes E2E.
- **v2.0**: LES Frontend & UX 2.0 Standard Unificado.
- **v2.1**: **LES Frontend Foundation & Executable Design System** com templates executáveis (AppShell, DataTable, SelectContextual, MaskedValue, KpiCard) e componentes corporativos.
- **v2.2 (Atual)**: **Hardening, Classificação Níveis A/B/C, Quality Gate `check` determinístico, `audit` categorizado transparente, `.les/manifest.json` e suporte poliglota (Node/React/Python)**.


---

## 📄 Licença

Distribuído sob licença **MIT**. Consulte [`LICENSE`](./LICENSE).


