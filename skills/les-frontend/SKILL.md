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
| [`padrao-de-pagina.md`](./padrao-de-pagina.md) | Contrato visual padrão: Breadcrumb ➔ Page Header ➔ Filtros ➔ Conteúdo ➔ Paginação. |
