# Diretrizes de Layout e Estrutura de Aplicação (App Shell)

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Estrutura Canônica do App Shell

```text
┌──────────────────────────────────────────────────────────────────────────┐
│                               HEADER                                     │
│ [Logo da Empresa]   [Busca Global ⌘K]   [Filial: Matriz ▼]   [Perfil/Avatar]│
├─────────────────┬────────────────────────────────────────────────────────┤
│                 │ BREADCRUMB: Início / Financeiro / Faturas               │
│     SIDEBAR     ├────────────────────────────────────────────────────────┤
│                 │ PAGE HEADER: Faturas de Clientes   [+ Nova Fatura]     │
│ [Módulo Vendas] ├────────────────────────────────────────────────────────┤
│ [Módulo Financ.]│ ABAS DO MÓDULO: [Recebimentos] [Pagamentos] [Bancos]   │
│ [Módulo Estoque]├────────────────────────────────────────────────────────┤
│ [Configurações] │                                                        │
│                 │ CONTEÚDO PRINCIPAL (Tabelas, Filtros, KPIs, Cards)     │
│ [Colapsar ◀]    │                                                        │
└─────────────────┴────────────────────────────────────────────────────────┘
```

---

## 2. Componentes Estruturais Obrigatórios

### 2.1 Sidebar (Barra Lateral)
- Exibe os **Módulos Principais** da aplicação (máximo 7 a 10 módulos de primeiro nível).
- Deve suportar colapso para modo compacto (apenas ícones com tooltip) para economizar espaço em telas menores.
- Em mobile (< 768px), transforma-se em um Drawer lateral acionado por botão hambúrguer.

### 2.2 Header (Barra Superior)
- Identificador da organização / filial ativa com menu seletor (se multiempresa).
- Campo de busca rápida / Command Palette (`Ctrl+K` / `Cmd+K`).
- Menu de usuário com opções de perfil, alternância de tema e logout.

### 2.3 Breadcrumbs (Trilha de Navegação)
- Exibe o caminho hierárquico claro (`Início / Financeiro / Faturas / Detalhes #1234`).
- Todos os níveis anteriores devem ser links clicáveis.

### 2.4 Page Header (Cabeçalho da Página)
- **Título**: Substantivo claro e objetivo (`Faturas Emitidas`).
- **Descrição Curta**: Subtítulo explicativo opcional (`Gerencie cobranças, boletos e recebimentos da empresa.`).
- **Área de Ações Primárias**: Alinhada à direita, contendo o botão de ação principal (`[+ Nova Fatura]`).
