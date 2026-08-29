# Changelog

Todas as alterações notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning (SemVer)](https://semver.org/lang/pt-BR/).

## [1.4.0] - 2026-08-29

### Adicionado
- **LES Frontend & UX Standard (`skills/les-frontend/`)**:
  - Nova skill principal modularizada para governança de design, UX e desenvolvimento frontend com React, TypeScript, Tailwind CSS e shadcn/ui.
  - Documentos especializados:
    - `design-system.md`: Design Tokens, paleta de cores semântica e suporte nativo a Light/Dark mode.
    - `layout.md`: App Shell, Sidebar colapsável, Header, Breadcrumbs e Page Header.
    - `navegacao.md`: Hierarquia modular de 3 níveis (Módulo ➔ Aba ➔ Subaba).
    - `modulos-e-abas.md`: Agrupamento funcional para ERPs e sistemas empresariais.
    - `modais.md`: Matriz de decisão (Modal vs Drawer lateral), focus trap e acessibilidade por teclado.
    - `cadastro-contextual.md`: Padrão de seleção com criação *in-place* sem perda de contexto.
    - `valores-sensiveis.md`: Mascaramento de dados confidenciais e financeiros (`R$ ••••••` / `Mostrar`).
    - `formularios.md`: Validação Zod, máscaras automáticas e mensagens de erro em 3 partes.
    - `tabelas.md`: Listagens completas com busca (debounce 300ms), paginação obrigatória e Mobile Cards.
    - `dashboards.md`: KPIs interativos com drill-down e gráficos de negócio sem excessos visuais.
    - `feedback.md`: Padrões de Toasts, Alertas inline, Banners e Dialogs de confirmação destrutiva.
    - `estados-interface.md`: Os 8 estados obrigatórios (Default, Loading, Success, Empty, Error, Disabled, Readonly, Permission Denied).
    - `responsividade.md`: Ergonomia multi-dispositivo (Mobile, Tablet, Desktop).
    - `acessibilidade.md`: Conformidade WCAG 2.1 AA, navegação por teclado e leitores de tela.
    - `performance-frontend.md`: Code splitting, lazy loading, virtualização e otimização de render.
- **Prompts Especializados de Design e UX**:
  - `prompts/frontend-review.md`: Revisão de arquitetura de componentes e tipagem.
  - `prompts/ux-review.md`: Diagnóstico de ruído visual, fluidez e usabilidade.
  - `prompts/design-system-review.md`: Validação de conformidade com Design Tokens.
- **Evolução da CLI (`@lecinolucas/les` v1.4.0)**:
  - Detecção aprimorada de stacks frontend (Tailwind, shadcn/ui, Radix UI, Lucide, Recharts).
  - Atualização dos geradores de `AGENTS.md` para incluir as diretrizes do Frontend & UX Standard.

---

## [1.3.0] - 2026-08-29

### Adicionado
- **CLI Oficial `@lecinolucas/les`**:
  - Implementação completa em TypeScript com comando `npx @lecinolucas/les init`.
  - Suporte a flags `--yes`, `--force` (com backup `.bak`) e `--ai` (JSON para LLMs).
  - Suíte de testes automatizados E2E validada com 100% de sucesso.
  - Manual da CLI em `docs/cli.md`.

---

## [1.2.0] - 2026-08-29

### Adicionado
- **LES Bootstrap Skill Mestre (`skills/les-bootstrap/SKILL.md`)**:
  - Inicialização adaptativa e desacoplada para novos projetos e sistemas existentes.

---

## [1.1.0] - 2026-08-29

### Adicionado
- Modular Monolith, Horizontes H1/H2/H3, EDA, Idempotência, Multi-Tenant, Zero-Downtime Migrations e ADRs (ADR-001 a ADR-003).

---

## [1.0.0] - 2026-08-29

### Adicionado
- Lançamento inicial do Lucas Engineering Standard (LES).
