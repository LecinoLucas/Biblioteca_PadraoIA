# Padrão de App Shell Empresarial do LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Visão Geral da Estrutura

O App Shell é a casca unificada que envolve toda a experiência da aplicação, provendo navegação consistente, alternância de contexto organizacional e ferramentas globais:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                       HEADER                                           │
│ [Logo / App]   [🔍 Busca Global ⌘K]   [🏢 Empresa: Matriz ▼]   [🔔 3]   [👤 Perfil ▼]│
├───────────────────┬────────────────────────────────────────────────────────────────────┤
│                   │ BREADCRUMB: Início / Financeiro / Faturas                          │
│      SIDEBAR      ├────────────────────────────────────────────────────────────────────┤
│   (Colapsável)    │ PAGE HEADER: Faturas de Clientes                  [+ Nova Fatura]  │
│                   │ Gerencie cobranças, boletos e recebimentos da empresa.             │
│ [📊 Visão Geral]  ├────────────────────────────────────────────────────────────────────┤
│ [💼 Vendas]       │ ABAS: [Recebimentos] [Pagamentos] [Conciliação] [Bancos]           │
│ [💰 Financeiro]   ├────────────────────────────────────────────────────────────────────┤
│ [📦 Estoque]      │                                                                    │
│ [⚙️ Configurações]│ CONTEÚDO PRINCIPAL DA PÁGINA (Filtros, Tabelas, KPIs, Gráficos)     │
│                   │                                                                    │
│ [◀ Colapsar Menu] │                                                                    │
└───────────────────┴────────────────────────────────────────────────────────────────────┘
```

---

## 2. Elementos Estruturais

### 2.1 Header Global
- **Seletor de Contexto Organizacional**: Permite alternar rapidamente entre Empresas e Filiais (em arquiteturas multi-tenant/multiempresa).
- **Command Palette / Busca Global (`⌘K` / `Ctrl+K`)**: Acesso instantâneo a páginas, atalhos de criação e busca rápida de entidades.
- **Central de Notificações (`🔔`)**: Popover com avisos do sistema e ações pendentes.
- **Menu de Usuário (`👤`)**: Perfil, configurações pessoais, alternância Claro/Escuro (Theme Toggle) e logout.

### 2.2 Sidebar Colapsável
- Contém os módulos de primeiro nível (máximo 7 a 10 itens).
- Suporta modo expandido (ícone + texto) e colapsado (apenas ícones com tooltips automáticos).
- Em telas menores (< 768px), converte-se automaticamente em um **Drawer lateral / Sheet** acionado por botão hambúrguer.

### 2.3 Page Header Padrão
- **Título**: Substantivo objetivo do recurso (`Faturas de Clientes`).
- **Descrição**: Frase curta explicativa sobre a finalidade da tela.
- **Ação Principal**: Botão de destaque alinhado à direita (`[+ Nova Fatura]`).

---

## 3. Flexibilidade e Adaptação ao Domínio

> **Regra de Ouro**: **Não obrigue componentes que não façam sentido para determinado sistema.**

- **Sistemas Single-Tenant**: Omita o seletor de empresa/filial do Header.
- **Aplicações sem Eventos em Tempo Real**: Omita o sino de notificações para não poluir o Header com dados vazios.
- **Navegação Responsiva**: No Mobile (< 640px), o Header condensa ferramentas e a Sidebar torna-se um Sheet inferior/lateral disparado por ícone hambúrguer.

