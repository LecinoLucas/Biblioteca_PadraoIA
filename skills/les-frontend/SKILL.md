---
name: les-frontend
description: Padrão oficial LES Frontend & UX 2.0 para concepção, arquitetura, design de produto e engenharia de interfaces com React, TypeScript, Tailwind e shadcn/ui.
---

# Objetivo
Capacitar agentes de IA (Claude Code, OpenAI Codex, Antigravity) e engenheiros a **pensar como um Product Designer / UX Senior e Engenheiro Frontend Senior antes de escrever código React**.

A IA não deve simplesmente receber um requisito e gerar telas. Ela deve projetar a experiência com foco em **baixa carga cognitiva, fluxo natural, informação progressiva, consistência de Design System, acessibilidade, responsividade real e performance**.

---

# 🧠 O Fluxo de Raciocínio Obrigatório da IA

Antes de escrever qualquer linha de código React, a IA DEVE executar mental e estruturadamente o seguinte fluxo de 11 etapas:

```text
1. Requisito ──────────────► Compreender a regra de negócio e o valor entregue.
   │
2. Usuário ────────────────► Identificar o perfil de quem opera a tela e suas dores.
   │
3. Fluxo ──────────────────► Mapear a jornada passo a passo sem becos sem saída.
   │
4. Arquitetura da Info ────► Hierarquia visual (Page Header ➔ Filtros ➔ Conteúdo).
   │
5. Reutilização ───────────► Inspecionar shadcn/ui e Design Tokens existentes.
   │
6. Modal / Drawer / Página ─► Escolher a superfície correta para cada operação.
   │
7. Estados da Interface ───► Cobrir os 9 estados (Default, Loading, Error, etc.).
   │
8. Permissões ─────────────► Adaptar ações conforme autorização (backend valida).
   │
9. Responsividade ─────────► Ergonomia em Mobile, Tablet e Desktop.
   │
10. Performance ───────────► Debounce, paginação, skeletons e code splitting.
   │
11. Implementação & DoD ───► Código limpo (< 300 linhas), tipado e validado.
```

---

# 🏆 A Regra de Ouro de UX do LES

> **"Não criar interface apenas para preencher espaço."**

Todo elemento visual (botão, card, tabela, gráfico ou badge) DEVE possuir uma função clara e indispensável. Se um elemento não ajuda o usuário a tomar uma decisão ou executar uma tarefa, ele é **ruído cognitivo** e deve ser removido.

---

# 📐 Estrutura Modular da Base de Conhecimento Frontend & UX 2.0

| Documento Especializado | Conteúdo e Diretrizes |
| :--- | :--- |
| [`app-shell.md`](./app-shell.md) | Padrão corporativo de casca: Sidebar colapsável, Header com multiempresa, Breadcrumbs e Page Header. |
| [`design-system.md`](./design-system.md) | Design Tokens, variáveis semânticas, tipografia escalonada, radius e modo Claro/Escuro. |
| [`fluxo-de-decisao.md`](./fluxo-de-decisao.md) | As 11 perguntas de UX que a IA deve responder antes de implementar uma tela. |
| [`modais-e-drawers.md`](./modais-e-drawers.md) | Matriz de decisão: quando usar Modal, Drawer lateral ou Página dedicada. |
| [`cadastro-contextual.md`](./cadastro-contextual.md) | Padrão de seleção com criação *in-place* (`[+ Cadastrar novo...]`) sem perda de dados preenchidos. |
| [`permissoes-ui.md`](./permissoes-ui.md) | Controle de visibilidade/desabilitação de ações contextuais baseado em permissões. |
| [`acoes-contextuais.md`](./acoes-contextuais.md) | Padrão `[ Ação Principal ] [ ⋮ ]` com menus contextuais e tooltips para botões de ícone. |
| [`valores-sensiveis.md`](./valores-sensiveis.md) | Mascaramento de valores financeiros e documentos (`R$ ••••••`) com alternância visual. |
| [`dashboards.md`](./dashboards.md) | KPIs acionáveis com drill-down, variação comparativa e gráficos sem dados falsos. |
| [`tabelas.md`](./tabelas.md) | Tabelas com busca (debounce 300ms), paginação, filtros e conversão em Cards no mobile. |
| [`formularios.md`](./formularios.md) | React Hook Form + Zod, máscaras, feedback em 3 partes e prevenção de duplo clique. |
| [`estados-interface.md`](./estados-interface.md) | Os 9 estados obrigatórios de qualquer tela ou componente relevante. |
| [`feedback.md`](./feedback.md) | *Toast confirma. Interface contextual explica.* Banners, alertas inline e alert dialogs. |
| [`responsividade.md`](./responsividade.md) | Ergonomia adaptativa por breakpoints (Mobile `<640px`, Tablet `640-1024px`, Desktop `>1024px`). |
| [`acessibilidade.md`](./acessibilidade.md) | Conformidade WCAG 2.1 AA, navegação completa por teclado, foco visível e ARIA labels. |
| [`performance-frontend.md`](./performance-frontend.md) | *Medir antes de otimizar*, lazy loading, virtualização de listas e otimização de re-renders. |
| [`arquitetura-componentes.md`](./arquitetura-componentes.md) | Organização de pastas (`components/ui`, `layout`, `formularios`, `tabelas`, `modais`, `dominio`). |
| [`modulos-e-abas.md`](./modulos-e-abas.md) | Arquitetura de navegação referencial (`Módulo ➔ Aba ➔ Subaba`) e persistência na URL. |
| [`configuracoes-ui.md`](./configuracoes-ui.md) | Telas de configurações globais e por módulo organizadas em abas semânticas. |
| [`padrao-de-pagina.md`](./padrao-de-pagina.md) | Contrato visual padrão: Breadcrumb ➔ Page Header ➔ Filtros ➔ Conteúdo ➔ Paginação. |

---

# 🛠️ Skills Especializadas de Frontend & UI Architecture

Para aprofundamento específico em cada domínio da Foundation:
- [`skills/les-frontend-foundation`](../les-frontend-foundation/SKILL.md): Contrato mestre da arquitetura visual e fluxo mental de 16 passos.
- [`skills/les-component-architecture`](../les-component-architecture/SKILL.md): Separação de camadas e prevenção a arquivos-deus.
- [`skills/les-design-system`](../les-design-system/SKILL.md): Padrão de tokens semânticos, Dark Mode e espaçamentos.
- [`skills/les-data-table`](../les-data-table/SKILL.md): Tabelas com debounce, ordenação, paginação e Mobile Cards.
- [`skills/les-form-patterns`](../les-form-patterns/SKILL.md): React Hook Form + Zod, máscaras e feedback em 3 partes.
- [`skills/les-modal-patterns`](../les-modal-patterns/SKILL.md): Dimensionamento de modais e cadastro contextual in-place.
- [`skills/les-dashboard`](../les-dashboard/SKILL.md): KPIs acionáveis com drill-down e gráficos de dados reais.
- [`skills/les-ux-review`](../les-ux-review/SKILL.md): As 7 perguntas de corte de ruído e auditoria de qualidade visual.

---

# 📦 Templates Executáveis da LES Frontend Foundation

Para acelerar o desenvolvimento sem reinventar código, utilize os templates em `templates/frontend/`:
- `templates/frontend/tokens-tema.css`: Variáveis CSS de Design Tokens para modo Claro e Escuro.
- `templates/frontend/app-shell-base.tsx`: Componente AppShell corporativo com Sidebar e Header.
- `templates/frontend/tabela-base.tsx`: Tabela com busca debounce (300ms), paginação e Mobile Cards.
- `templates/frontend/seletor-contextual.tsx`: Seletor com cadastro *in-place* e auto-seleção.
- `templates/frontend/valor-sensivel.tsx`: Componente para mascaramento visual (`Mostrar` / `Ocultar`).
- `templates/frontend/kpi-card.tsx`: Card de KPI com variação comparativa e drill-down em Drawer.
- `templates/frontend/estados-interface.tsx`: Componentes reutilizáveis para os 9 estados de tela.
- `templates/frontend/configuracao-pagina.tsx`: Template de tela de configurações modulares.
