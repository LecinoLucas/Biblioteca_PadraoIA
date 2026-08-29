# Lucas Engineering Standard (LES) — v1.5.0

[![NPM Version](https://img.shields.io/npm/v/@lecinolucas/les.svg?color=blue)](https://www.npmjs.com/package/@lecinolucas/les)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](./LICENSE)
[![AI-Ready](https://img.shields.io/badge/AI--Ready-AGENTS.md-orange.svg)](./AGENTS.md)
[![Frontend & UX 2.0](https://img.shields.io/badge/Frontend--UX--2.0-Design%20System%20%7C%20shadcn-teal.svg)](./skills/les-frontend/SKILL.md)
[![CLI](https://img.shields.io/badge/CLI-npx%20%40lecinolucas%2Fles-purple.svg)](./docs/cli.md)

---

## ⏱️ O que é o LES em 1 Minuto?

> **Lucas Engineering Standard (LES)** é o padrão definitivo de engenharia de software e design de interfaces para desenvolvimento assistido por Inteligência Artificial (**Claude Code, OpenAI Codex, Antigravity, GitHub Copilot**). Ele unifica **Arquitetura de Backend Modular** e o **Frontend & UX 2.0 Standard** em uma única governança viva.

### 🎯 Dois Pilares Fundamentais em Um Só Padrão:
1. **Engineering Standard**: Arquitetura Modular Monolith, isolamento estrito de domínios, Horizontes H1/H2/H3, resiliência, idempotência, segurança OWASP e observabilidade.
2. **Frontend & UX 2.0 Standard**: Pensar como um Product Designer / UX Senior antes de escrever código React. Design System baseado em tokens, App Shell corporativo, informação progressiva, cadastro contextual (*in-place*), privacidade de dados sensíveis (`R$ ••••••`) e tratamento obrigatório dos 9 estados de interface.

---

## ⚡ Início Rápido

Na raiz de qualquer projeto (novo ou existente), execute:

```bash
npx @lecinolucas/les init
```

```text
================================================================================
  Lucas Engineering Standard (LES) — CLI Oficial v1.5.0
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

✔ Inicialização concluída com sucesso!
```

---

## 🎨 O LES Frontend & UX 2.0 Standard

A IA que constrói seu frontend segue o guia mestre [`skills/les-frontend/SKILL.md`](./skills/les-frontend/SKILL.md) e seus 18 manuais especializados:

```text
skills/les-frontend/
├── SKILL.md                 # Visão geral e os 12 princípios de UX
├── app-shell.md             # App Shell: Sidebar colapsável, Header com Multiempresa, Breadcrumbs
├── fluxo-de-decisao.md      # As 11 perguntas de UX antes de codificar
├── modais-e-drawers.md      # Matriz: Modal (ações curtas) vs Drawer (detalhes/filtros) vs Página
├── cadastro-contextual.md   # Seleção + criação in-place ([+ Cadastrar]) sem perda de dados
├── permissoes-ui.md         # Visibilidade e desabilitação condicional baseada em permissões
├── acoes-contextuais.md     # Ação principal + menu [⋮] para eliminar poluição visual
├── valores-sensiveis.md     # Mascaramento de finanças e documentos (R$ •••••• / Mostrar)
├── dashboards.md            # KPIs com drill-down e gráficos de negócio sem dados falsos
├── tabelas.md               # Busca com debounce (300ms), paginação e Mobile Cards
├── formularios.md           # Validações Zod, máscaras e feedback em 3 partes
├── estados-interface.md     # Os 9 estados obrigatórios de qualquer tela
├── feedback.md              # Toast confirma; interface contextual explica
├── responsividade.md        # Ergonomia em Mobile, Tablet e Desktop
├── acessibilidade.md        # WCAG 2.1 AA, navegação por teclado e foco visível
├── performance-frontend.md  # Code splitting, virtualização, skeletons e debounce
├── arquitetura-componentes.md # Estrutura de pastas (ui, layout, formularios, tabelas, modais, dominio)
└── padrao-de-pagina.md      # Contrato visual: Breadcrumb ➔ Page Header ➔ Filtros ➔ Conteúdo ➔ Paginação
```

---

## 🏛️ Os 12 Princípios Fundamentais de UX do LES

1. **Reutilização Obrigatória**: A IA reutiliza componentes primitivos do shadcn/ui e Design Tokens antes de inventar código novo.
2. **Clareza Antes de Decoração**: *Não criar interface apenas para preencher espaço.* Zero elementos meramente decorativos.
3. **Informação Progressiva**: Exibir primeiro o essencial; detalhes complexos em Drawers sob demanda.
4. **Ações Contextuais**: Ações de linha em tabelas agrupadas no menu `[⋮]` para não poluir o layout.
5. **Cadastro Contextual In-Place**: Seletores permitem cadastrar entidades (`[+ Cadastrar novo cliente]`) sem sair da tela e selecionam o item salvo automaticamente.
6. **Proteção de Valores Sensíveis**: Valores monetários e dados confidenciais mascarados por padrão com alternância visual (`Mostrar`).
7. **Os 9 Estados Obrigatórios**: Toda tela trata Default, Loading (Skeleton), Success, Empty State, Error, Disabled, Readonly, Permission Denied e Offline/Unavailable.
8. **Feedback Explicativo**: *Toast confirma. Interface contextual explica.* Mensagens de erro com *o que / por que / como resolver*.
9. **Toda Tela Possui um Objetivo**: Título substantivo claro, breadcrumb e ação primária destacada.
10. **Dados Reais e Confiáveis**: Proibido inventar dados mockados em telas de produção.
11. **Responsividade Real**: Em telas menores, tabelas convertem-se em cards verticais ergonômicos e modais em Bottom Sheets.
12. **Performance é UX**: Carregamento instantâneo via Skeletons, paginação obrigatória e debounce de 300ms.

---

## 🔍 Prompts Especializados de Revisão e Concepção

Para auditorias de qualidade com agentes de IA, utilize os prompts em `prompts/`:
- [`prompts/frontend-design.md`](./prompts/frontend-design.md): Concepção guiada pelas 11 perguntas de UX e hierarquia visual.
- [`prompts/ux-review.md`](./prompts/ux-review.md): Diagnóstico de ruído visual, informação progressiva e usabilidade.
- [`prompts/component-review.md`](./prompts/component-review.md): Arquitetura de componentes, hooks e tipagem estrita.
- [`prompts/dashboard-review.md`](./prompts/dashboard-review.md): Auditoria de KPIs acionáveis, gráficos e veracidade de dados.
- [`prompts/responsive-review.md`](./prompts/responsive-review.md): Validação ergonômica em Mobile, Tablet e Desktop.
- [`prompts/accessibility-review.md`](./prompts/accessibility-review.md): Conformidade WCAG 2.1 AA e navegação por teclado.
- [`prompts/design-system-review.md`](./prompts/design-system-review.md): Conformidade estrita com Design Tokens e Dark Mode.
- [`prompts/frontend-performance-review.md`](./prompts/frontend-performance-review.md): Validação de debounce, lazy loading e virtualização.

---

## 🗺️ Roadmap Oficial do LES

- **v1.0**: Fundação da Engenharia (18 docs, 17 skills, 7 prompts, templates).
- **v1.1**: Modular Monolith, Horizontes H1/H2/H3, EDA, Idempotência, Multi-Tenant e ADRs.
- **v1.2**: Bootstrap Skill (`skills/les-bootstrap/SKILL.md`).
- **v1.3**: CLI Oficial (`@lecinolucas/les`) com comando `init`, analisadores e testes E2E.
- **v1.4**: LES Frontend Standard básico.
- **v1.5 (Atual)**: **LES Frontend & UX 2.0 Standard** com pensamento de Product Design, App Shell, 11 perguntas de UX, cadastro contextual, dados sensíveis e 8 prompts especializados.
- **v1.6**: Comando `audit` com análise estática de conformidade arquitetural e de componentes.
- **v1.7**: Quality Gate `check` integrado a pipelines de CI/CD.

---

## 📄 Licença

Distribuído sob licença **MIT**. Consulte [`LICENSE`](./LICENSE).
