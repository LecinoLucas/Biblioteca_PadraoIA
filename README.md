# Lucas Engineering Standard (LES) — v1.4.0

[![NPM Version](https://img.shields.io/npm/v/@lecinolucas/les.svg?color=blue)](https://www.npmjs.com/package/@lecinolucas/les)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](./LICENSE)
[![AI-Ready](https://img.shields.io/badge/AI--Ready-AGENTS.md-orange.svg)](./AGENTS.md)
[![Frontend Standard](https://img.shields.io/badge/Frontend--Standard-React%20%7C%20Tailwind%20%7C%20shadcn-teal.svg)](./skills/les-frontend/SKILL.md)
[![CLI](https://img.shields.io/badge/CLI-npx%20%40lecinolucas%2Fles-purple.svg)](./docs/cli.md)

---

## ⏱️ O que é o LES em 1 Minuto?

> **Lucas Engineering Standard (LES)** é o padrão definitivo de engenharia de software e design de interfaces para desenvolvimento assistido por Inteligência Artificial (**Claude Code, OpenAI Codex, Antigravity, GitHub Copilot**). Ele unifica **Arquitetura de Backend Modular** e o **Frontend & UX Standard** em uma única governança viva.

### 🎯 Dois Pilares Fundamentais em Um Só Padrão:
1. **Engineering Standard**: Arquitetura Modular Monolith, isolamento estrito de domínios, Horizontes H1/H2/H3, resiliência, idempotência, segurança OWASP e observabilidade.
2. **Frontend & UX Standard**: Design System baseado em tokens, interfaces limpas e sem poluição visual, informação progressiva, cadastro contextual (*in-place*), privacidade de valores sensíveis (`R$ ••••••`) e tratamento obrigatório dos 8 estados de tela.

---

## ⚡ Início Rápido

Na raiz de qualquer projeto (novo ou existente), execute:

```bash
npx @lecinolucas/les init
```

```text
================================================================================
  Lucas Engineering Standard (LES) — CLI Oficial v1.4.0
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

## 🎨 O LES Frontend & UX Standard

A IA que constrói seu frontend segue agora o guia mestre [`skills/les-frontend/SKILL.md`](./skills/les-frontend/SKILL.md) e seus 15 manuais especializados:

```text
skills/les-frontend/
├── SKILL.md                 # Visão geral e 12 princípios de UX
├── design-system.md         # Design tokens, cores semânticas e Dark Mode
├── layout.md                # App Shell: Sidebar colapsável, Header e Breadcrumbs
├── navegacao.md             # Hierarquia de 3 níveis: Módulo ➔ Aba ➔ Subaba
├── modulos-e-abas.md        # Organização de telas empresariais e ERPs
├── modais.md                # Matriz: Modal (ações curtas) vs Drawer (detalhes)
├── cadastro-contextual.md   # Seleção + criação in-place ([+ Cadastrar])
├── valores-sensiveis.md     # Mascaramento de finanças (R$ •••••• / Mostrar)
├── formularios.md           # Validações Zod, máscaras e mensagens em 3 partes
├── tabelas.md               # Busca com debounce, paginação e Mobile Cards
├── dashboards.md            # KPIs com drill-down e gráficos de negócio
├── feedback.md              # Toast confirma; interface contextual explica
├── estados-interface.md     # Os 8 estados obrigatórios de qualquer tela
├── responsividade.md        # Breakpoints (Mobile, Tablet, Desktop)
├── acessibilidade.md        # WCAG 2.1 AA, navegação por teclado e ARIA
└── performance-frontend.md  # Code splitting, virtualização e lazy loading
```

---

## 🏛️ Os 12 Princípios Fundamentais de UX do LES

1. **Reutilização Obrigatória**: A IA reutiliza componentes primitivos do shadcn/ui e Design Tokens antes de inventar qualquer código novo.
2. **Clareza Antes de Decoração**: Menos ruído visual e zero ornamentos sem utilidade funcional.
3. **Informação Progressiva**: Exibir primeiro o essencial; detalhes complexos em Drawers sob demanda.
4. **Ações Contextuais**: Ações de linha em tabelas agrupadas no menu `[⋮]` para não poluir o layout.
5. **Cadastro Contextual In-Place**: Seletores permitem cadastrar entidades (`[+ Cadastrar novo cliente]`) sem sair da tela e selecionam o item salvo automaticamente.
6. **Proteção de Valores Sensíveis**: Valores monetários e dados confidenciais mascarados por padrão com alternância visual (`Mostrar`).
7. **Os 8 Estados Obrigatórios**: Toda tela trata Default, Loading (Skeleton), Success, Empty State, Error, Disabled, Readonly e Permission Denied.
8. **Feedback Explicativo**: *Toast confirma. Interface contextual explica.* Mensagens de erro com *o que/por que/como resolver*.
9. **Toda Tela Possui um Objetivo**: Título substantivo claro, breadcrumb e ação primária destacada.
10. **Dados Reais e Confiáveis**: Proibido inventar dados mockados em telas de produção.
11. **Responsividade Real**: Em telas menores, tabelas convertem-se em cards verticais ergonômicos.
12. **Performance é UX**: Carregamento instantâneo via Skeletons, paginação obrigatória e debounce de 300ms.

---

## 🤖 Como Utilizar com Agentes de IA

### 1. Claude Code
```bash
cd meu-projeto
npx @lecinolucas/les init
claude
```
> O Claude Code consome o `CLAUDE.md` e o `AGENTS.md`, aplicando automaticamente os padrões de backend e o Frontend Standard em cada modificação.

### 2. OpenAI Codex / GitHub Copilot
```bash
cd meu-projeto
npx @lecinolucas/les init
```
> `AGENTS.md` atua como a fonte de verdade normativa para o workspace.

### 3. Google Antigravity
> Invoque diretamente as skills especializadas:
> - [`skills/les-bootstrap/SKILL.md`](./skills/les-bootstrap/SKILL.md)
> - [`skills/les-frontend/SKILL.md`](./skills/les-frontend/SKILL.md)
> - [`skills/arquitetura-modular/SKILL.md`](./skills/arquitetura-modular/SKILL.md)

---

## 🔍 Prompts Especializados de Revisão

Para auditorias de qualidade com agentes de IA, utilize os prompts em `prompts/`:
- [`prompts/frontend-review.md`](./prompts/frontend-review.md): Revisão de arquitetura de componentes, tipagem e Zod.
- [`prompts/ux-review.md`](./prompts/ux-review.md): Diagnóstico de ruído visual, informação progressiva e usabilidade.
- [`prompts/design-system-review.md`](./prompts/design-system-review.md): Conformidade estrita com Design Tokens e Dark Mode.
- [`prompts/architecture-review.md`](./prompts/architecture-review.md): Fronteiras de módulos e regras de backend.

---

## 🗺️ Roadmap Oficial do LES

- **v1.0**: Fundação da Engenharia (18 docs, 17 skills, 7 prompts, templates).
- **v1.1**: Modular Monolith, Horizontes H1/H2/H3, EDA, Idempotência, Multi-Tenant e ADRs.
- **v1.2**: Bootstrap Skill (`skills/les-bootstrap/SKILL.md`).
- **v1.3**: CLI Oficial (`@lecinolucas/les`) com comando `init`, analisadores e testes E2E.
- **v1.4 (Atual)**: **LES Frontend & UX Standard** (`skills/les-frontend/`), Design Tokens, 12 princípios de UX e prompts de revisão de design.
- **v1.5**: Comando `audit` com análise estática de conformidade arquitetural e de componentes.
- **v1.6**: Quality Gate `check` integrado a pipelines de CI/CD.

---

## 📄 Licença

Distribuído sob licença **MIT**. Consulte [`LICENSE`](./LICENSE).
