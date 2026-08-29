---
name: les-frontend
description: Padrão oficial de Frontend, Design System e UX para desenvolvimento de interfaces com React, TypeScript, Tailwind e shadcn/ui.
---

# Objetivo
Orientar desenvolvedores e agentes de IA (Claude Code, OpenAI Codex, Antigravity) na concepção, construção, refatoração e revisão de interfaces de usuário (UI/UX) profissionais, limpas, acessíveis, responsivas e de alta performance no padrão **Lucas Engineering Standard (LES)**.

---

# Princípio Fundamental de Reutilização

> **Regra de Ouro**: A IA DEVE SEMPRE procurar e reutilizar componentes primitivos, padrões e Design Tokens existentes antes de criar qualquer código visual novo.

Antes de criar:
- Botão, Modal, Dialog, Drawer, Tabela, Card, Formulário, Filtro, Toast, Dropdown ou Gráfico;
a IA deve inspecionar `@/components/ui` e `@/components/compartilhados`. Se um padrão novo for estritamente necessário, deve ser desenhado para se integrar ao Design System e não como código isolado em uma página específica.

---

# Os 12 Princípios Fundamentais de UX do LES

1. **Clareza Antes de Decoração**: Interfaces existem para permitir que usuários executem tarefas com rapidez e sem atrito. Evite elementos meramente visuais sem função.
2. **Menos Ruído Visual**: Espaçamentos generosos, contraste calibrado e hierarquia tipográfica clara.
3. **Informação Progressiva**: Exiba primeiro o essencial. Detalhes, históricos e logs são exibidos sob demanda (Drawers, Modais, Tooltips).
4. **Ações Contextuais**: Evite poluição de botões repetitivos. Agrupe ações em menus suspensos contextuais `[⋮]`.
5. **Feedback Imediato e Explicativo**: O usuário sempre sabe o resultado de sua ação. *Toast confirma; interface contextual explica.*
6. **Cadastro Contextual Fluido**: Seletores permitem cadastrar novas entidades (clientes, contas) sem sair da tela e sem perder dados já preenchidos.
7. **Proteção de Dados Sensíveis**: Valores monetários e documentos são mascarados (`R$ ••••••`) com botão explícito de "Mostrar".
8. **Toda Tela Possui um Objetivo**: Cada página deve ter um título claro, breadcrumb e ação primária destacada.
9. **Componentes com Estados Completos**: Tratar obrigatoriamente os 8 estados de interface (Default, Loading, Success, Empty, Error, Disabled, Readonly, Permission Denied).
10. **Dados Reais e Confiáveis**: Proibido inventar dados em telas funcionais. Em desenvolvimento sem API, identificar explicitamente a origem dos dados mockados.
11. **Responsividade Real**: Mobile não é apenas tabela com scroll horizontal; requer transformação em cards e layouts adequados.
12. **Performance é UX**: Carregamento instantâneo com Skeleton Loaders, paginação obrigatória e debounce em buscas.

---

# Estrutura Modular da Base de Conhecimento Frontend

Esta skill é detalhada nos seguintes guias especializados no diretório `skills/les-frontend/`:

| Documento | Descrição |
| :--- | :--- |
| [`design-system.md`](./design-system.md) | Design Tokens, paleta de cores semântica, tipografia, espaçamentos, radius e modo claro/escuro. |
| [`layout.md`](./layout.md) | Estrutura de casca (Shell), Sidebar colapsável, Header, Breadcrumbs e Page Header. |
| [`navegacao.md`](./navegacao.md) | Hierarquia de navegação modular: Módulo ➔ Abas ➔ Subabas e menus contextuais. |
| [`modulos-e-abas.md`](./modulos-e-abas.md) | Padrão de agrupamento funcional para sistemas de gestão e ERPs. |
| [`modais.md`](./modais.md) | Matriz de decisão: Quando usar Modal (operações curtas) vs Drawer (detalhes/filtros). |
| [`cadastro-contextual.md`](./cadastro-contextual.md) | Fluxo padrão de seleção com criação in-place (`[Selecionar] + [+ Cadastrar]`). |
| [`valores-sensiveis.md`](./valores-sensiveis.md) | Mascaramento de valores financeiros e dados confidenciais com alternância visual. |
| [`formularios.md`](./formularios.md) | Validação com Zod, máscaras de input e mensagens explicativas em 3 partes. |
| [`tabelas.md`](./tabelas.md) | Tabelas completas com busca, filtros, paginação, ordenação e adaptação para mobile. |
| [`dashboards.md`](./dashboards.md) | KPIs interativos com drill-down e gráficos de negócio sem excessos visuais. |
| [`feedback.md`](./feedback.md) | Padrões de Toasts, Alertas inline, Banners e Dialogs de confirmação destrutiva. |
| [`estados-interface.md`](./estados-interface.md) | Os 8 estados obrigatórios de qualquer componente ou página. |
| [`responsividade.md`](./responsividade.md) | Comportamento adaptativo em Mobile (<640px), Tablet (640-1024px) e Desktop (>1024px). |
| [`acessibilidade.md`](./acessibilidade.md) | Conformidade WCAG 2.1 AA, navegação por teclado, ARIA labels e leitores de tela. |
| [`performance-frontend.md`](./performance-frontend.md) | Code splitting, lazy loading, debounce, virtualização e otimização de render. |

---

# Processo de Execução para Agentes de IA

Ao ser solicitado a criar ou refatorar qualquer tela ou componente de frontend:

```text
1. Entender o objetivo da tela e o perfil do usuário.
2. Identificar permissões requeridas (ex: faturas.visualizar, faturas.criar).
3. Mapear dados necessários e chamadas de API tipadas via React Query.
4. Definir hierarquia visual (Page Header -> KPIs/Filtros -> Tabela/Conteúdo).
5. Inspecionar e reutilizar componentes do Design System existente.
6. Aplicar tratamento completo para os 8 estados de interface.
7. Implementar responsividade real (Mobile Cards vs Desktop Table).
8. Validar acessibilidade por teclado (Tab, Enter, Esc) e contraste de cores.
9. Executar e validar testes de componentes e fluxo visual.
```
