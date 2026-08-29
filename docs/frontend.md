# Diretrizes Normativas: LES Frontend Foundation & UX Standard

> **Padrão**: Lucas Engineering Standard (LES)  
> **Versão**: 2.2.0  
> **Status**: Normativo e Canônico  
> **Lema**: *"Primeiro pense no fluxo e na experiência. A interface deve mostrar somente o que ajuda o usuário a executar a tarefa atual."*


---

## 1. O Conceito de LES Frontend Foundation

A **LES Frontend Foundation** é a base arquitetural e executável reutilizável para qualquer aplicação construída sob o padrão LES. Ela transforma o frontend em um ativo padronizado onde a IA e a equipe de engenharia não precisam reinventar layouts, navegações, formulários, tabelas, modais, feedbacks ou estados a cada novo projeto:

```text
LES Frontend Foundation
│
├── Design System       (Tokens semânticos, tipografia, radius, sombras, Light/Dark mode)
├── App Shell           (Sidebar colapsável, Header com multiempresa, Breadcrumbs, Page Header)
├── Navigation          (Módulo ➔ Aba ➔ Subaba com sincronização na URL)
├── Page Structure      (Breadcrumbs ➔ Page Header ➔ Filtros ➔ Conteúdo ➔ Paginação)
├── Components          (Matriz canônica de componentes: ui, layout, forms, tables, feedback, dashboard)
├── Forms               (React Hook Form + Zod, máscaras, validação de borda, feedback em 3 partes)
├── Tables              (Busca debounce 300ms, ordenação, paginação, seleção, menu [⋮], Mobile Cards)
├── Modals & Drawers    (Matriz de superfícies: Modal para ações rápidas, Drawer para contexto/filtros)
├── Feedback            (Toast confirma, Alert explica, Dialog protege, Skeletons carregam)
├── Dashboard & KPIs    (KPIs acionáveis com drill-down e gráficos de dados reais)
├── Permissions         (Controle de visibilidade na UI; backend como autoridade estrita)
├── Configuration       (Padrão de telas de configurações centralizadas e por módulo)
├── Responsive          (Adaptação comportamental: Desktop ➔ Tablet ➔ Mobile Cards e Bottom Sheets)
├── Accessibility       (WCAG 2.1 AA, navegação 100% por teclado, foco visível e ARIA labels)
└── Performance         (Code splitting, virtualização, debounce, "medir antes de otimizar")
```

> **Princípio Central**: **Novo Projeto = Aplicar a Fundação LES + Adaptar Identidade Visual + Implementar Regras de Negócio.**

---

## 2. Separação: Design System vs Identidade do Projeto

A fundação desacopla estritamente as responsabilidades do padrão das especificidades da marca:

```text
┌────────────────────────────────────────────────────────┐
│            LES Frontend Foundation                     │
│  (Estrutura, Comportamento, Componentes, Tokens, UX)   │
└───────────────────────────┬────────────────────────────┘
                            │  customizado por
┌───────────────────────────▼────────────────────────────┐
│            Identidade do Projeto                       │
│  (Nome, Logotipo, Cores Primárias de Marca, Domínio)   │
└────────────────────────────────────────────────────────┘
```

- **O LES define**: Estrutura de App Shell, regras de espaçamento, escala tipográfica, tokens semânticos (`--primary`, `--muted`, `--card`, `--destructive`), estados visuais e comportamento de componentes.
- **O Projeto customiza**: Valores das variáveis CSS do tema, logotipo, favicon e regras de domínio de negócio.

---

## 3. Stack Oficial e Hierarquia de Componentes

### 3.1 Stack Oficial
- **Framework & Linguagem**: React + TypeScript (`strict: true`) + Next.js / Vite.
- **Estilização & Primitivos**: Tailwind CSS + **shadcn/ui** (baseado em Radix UI).
- **Formulários**: React Hook Form + Zod.
- **Gráficos & Ícones**: Recharts + Lucide Icons.

### 3.2 Regra de Seleção de Componentes
Ao criar qualquer elemento visual, siga estritamente a hierarquia:
```text
Biblioteca existente (shadcn/ui)
       ↓
Componente reutilizável (components/ui/ ou shared/)
       ↓
Composição / Adaptação de componentes
       ↓
Componente específico de domínio (modulos/<modulo>/componentes/)
       ↓
CSS customizado (permitido apenas via Tailwind utility tokens)
```

---

## 4. A Regra de Ouro de UX e as 7 Perguntas de Corte

> **"A interface deve mostrar somente o que ajuda o usuário a executar a tarefa atual."**

Antes de adicionar qualquer informação, botão, card, tabela ou elemento visual, a IA deve responder às **7 Perguntas de Corte de Ruído**:
1. *Isso é indispensável para a tarefa atual?*
2. *Isso ajuda ativamente o fluxo do usuário?*
3. *Pode aparecer apenas sob demanda?*
4. *Pode ser acionado de forma contextual?*
5. *Pode ser colocado no menu de ações secundárias `[⋮]`?*
6. *Pode ser exibido em Modal ou Drawer lateral?*
7. *Existe outro lugar mais adequado e focado para essa informação?*

Se a resposta indicar ruído ou redundância, **o elemento NÃO deve ser colocado na tela**.

---

## 5. As 11 Perguntas de UX Antes de Escrever React

1. **Quem utiliza?** (Perfil e objetivos do usuário).
2. **Qual é o objetivo principal?** (Tarefa primária a ser concluída rapidamente).
3. **Qual é a ação principal?** (Botão de destaque primário alinhado no Page Header).
4. **Quais informações são essenciais na primeira dobra?** (Dados vitais de tomada de decisão).
5. **Quais ações são secundárias?** (Agrupadas no menu contextual `[⋮]`).
6. **Quais permissões existem?** (Ex: `visualizar`, `criar`, `editar`, `excluir`, `exportar`, `aprovar`, `configurar`).
7. **Quais estados visuais existem?** (Cobrir os 9 estados).
8. **O que pode ser Modal?** (Ações curtas < 6 campos, confirmações).
9. **O que pode ser Drawer lateral?** (Detalhamento, filtros avançados, históricos).
10. **O que deve ser uma Página dedicada?** (Wizards, fluxos longos, telas de configuração).
11. **O que pode ser reutilizado da Foundation?** (`components/ui/`, `components/layout/`, `components/tables/`).

---

## 6. App Shell Padrão Empresarial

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
│ [💼 Vendas]       │ FILTROS / ABAS: [🔍 Buscar...]   [Status: Todos ▼]   [Filtros (2)] │
│ [💰 Financeiro]   ├────────────────────────────────────────────────────────────────────┤
│ [📦 Estoque]      │                                                                    │
│ [⚙️ Configurações]│ CONTEÚDO PRINCIPAL (Tabelas, Cards, KPIs, Gráficos)                │
│                   │ (Trata os 9 estados: Default, Loading, Empty, Error, etc.)         │
│ [◀ Colapsar Menu] │                                                                    │
└───────────────────┴────────────────────────────────────────────────────────────────────┘
```

- **Sidebar**: Colapsável para modo ícones com tooltips automáticos. Agrupa módulos de primeiro nível e respeita permissões. Em mobile (< 640px), converte-se em Drawer lateral acionado por hambúrguer.
- **Header**: Usuário, alternador de Tema Light/Dark, Busca global (`⌘K`/`Ctrl+K`), seletor de Empresa/Filial (quando multiempresa) e notificações.
- **Flexibilidade**: Proibido forçar elementos que não façam sentido para o sistema (ex: omitir seletor multiempresa em sistemas de filial única).

---

## 7. Arquitetura de Navegação (`Módulo ➔ Aba ➔ Subaba`)

```text
Módulo (Sidebar)
 ├── Visão geral
 ├── Cadastros
 ├── Operações
 ├── Relatórios
 └── Configurações
      ├── Geral
      ├── Permissões
      ├── Integrações
      └── Preferências
```

- **Profundidade Máxima**: `Módulo ➔ Aba ➔ Subaba` quando realmente justificável.
- **Persistência na URL**: Toda aba e filtro relevante deve refletir seu estado em query params (`/financeiro?aba=operacoes&subaba=extrato`).

---

## 8. Matriz de Superfícies: Modal vs Drawer vs Página

| Superfície | Cenários de Uso | Dimensão Típica |
| :--- | :--- | :--- |
| **Modal / Dialog** | • Cadastro rápido (< 6 campos)<br>• Confirmações destrutivas<br>• Alertas e seletores pontuais | `max-w-md` a `max-w-lg`<br>Centralizado |
| **Drawer / Sheet** | • Visualização de detalhes completos de registros<br>• Painel avançado de filtros<br>• Históricos e logs de auditoria<br>• Edições contextuais | `w-[450px]` a `w-[650px]`<br>Ancorado à direita |
| **Página Dedicada** | • Fluxos complexos com etapas (Wizards)<br>• Formulários extensos com muitas seções<br>• Telas de configuração estruturadas | Container centralizado com largura total |

---

## 9. Cadastro Contextual In-Place

Em campos de seleção de entidades (`Cliente`, `Fornecedor`, `Produto`, `Categoria`), oferecer criação rápida *in-place*:

```text
Cliente: [ Selecionar cliente ▼ ] [+ Cadastrar novo cliente]
```

- Ao clicar: abre modal rápido sem sair da página.
- Ao salvar: modal fecha, o novo item é **selecionado automaticamente** e **nenhum dado digitado no formulário de origem é perdido**.
- Se o usuário não tiver permissão para criar: o botão `[+ Cadastrar]` é omitido ou exibido desabilitado com tooltip explicativo.

---

## 10. Ações Contextuais e Menus `[⋮]`

- Botões principais de alta frequência ficam visíveis (`[ Ação Principal ]`).
- Ações secundárias e de linha ficam agrupadas no menu contextual `[⋮]`: *Visualizar*, *Editar*, *Duplicar*, *Arquivar*, *Restaurar*, *Excluir*, *Exportar*.
- Botões que contêm exclusivamente ícone devem ter `aria-label`, tooltip em hover e altura mínima de 44px em mobile.

---

## 11. Proteção e Mascaramento de Valores Sensíveis

- **Monetário**: `R$ ••••••••` ⇄ `R$ 1.450.280,50` (Botão `Mostrar` / `Ocultar`).
- **CPF/CNPJ**: Mascaramento parcial (`•••.•••.•••-••` / `••.•••.•••/••••-••`).
- **Cartões**: Apenas 4 últimos dígitos (`•••• 4321`).
- Preferência de visibilidade salva em `localStorage` para persistência na sessão.

---

## 12. Dashboards e KPIs Acionáveis

- **Anatomia do KPI**: Valor formatado + Período + Variação percentual (`+12.4% vs mês anterior`) + Tendência.
- **Drill-down**: Ao clicar no KPI, abrir Drawer/Modal com dados detalhados reais e link para a listagem filtrada.
- **Gráficos com Propósito**: Linhas/Áreas para tempo, Barras para comparações. Proibido gráficos puramente decorativos ou com dados falsos (`Math.random()`).
- **Carregamento**: Skeleton Loaders correspondentes ao layout dos cards.

---

## 13. Tabelas Empresariais Padrão

Toda tabela na fundação LES deve contemplar:
1. **Busca com Debounce**: 300ms antes de chamar a API.
2. **Filtros Rápidos e Avançados**: Pills visíveis para filtros comuns; Drawer lateral para múltiplos critérios.
3. **Ordenação e Paginação**: Indicadores de ordenação (`▲`/`▼`) e seletor de limite (`20`, `50`, `100`).
4. **Seleção em Lote**: Checkboxes para ações em massa quando aplicável.
5. **Ações Contextuais**: Menu `[⋮]` em cada linha.
6. **Mobile Cards**: Em telas `< 768px`, a tabela converte-se em cards verticais ergonômicos.

---

## 14. Telas de Configuração Padronizadas

```text
Configurações Globais
│
├── Geral          (Nome do sistema, fuso horário, logotipo)
├── Usuários       (Gestão de acessos e convites)
├── Permissões     (Perfis e papéis granulares)
├── Empresa/Filial (Contextos organizacionais)
├── Notificações   (Canais de e-mail, SMS, webhooks)
├── Integrações    (Credenciais de APIs e serviços externos)
├── Segurança      (Políticas de senha, MFA, sessões)
├── Aparência      (Tema Claro/Escuro, densidade visual)
└── Módulos        (Ativação e parâmetros por módulo de negócio)
```

- Quando um módulo possuir configurações próprias volumosas, organizar em abas internas (`Módulo ➔ Configurações ➔ Geral | Regras | Permissões | Integrações`).

---

## 15. Os 9 Estados de Interface Obrigatórios

| Estado | Comportamento Obrigatório |
| :--- | :--- |
| **1. DEFAULT** | Interface carregada e pronta para interação normal. |
| **2. LOADING** | Skeleton Loaders proporcionais que espelham o layout final. |
| **3. SUCCESS** | Feedback positivo transitório (Toast, badge ou banner). |
| **4. EMPTY** | Ilustração suave, título claro, explicação e botão de ação primária. |
| **5. ERROR** | Alerta contextual explicando *o que / por que / como resolver* + retry. |
| **6. DISABLED** | Botões e campos inativos durante processamento para evitar duplo envio. |
| **7. READONLY** | Visualização de dados sem campos editáveis para perfis de leitura. |
| **8. PERMISSION_DENIED** | Bloqueio informativo orientando contato com o administrador. |
| **9. OFFLINE** | Aviso de conectividade instável com botão de reconexão. |

---

## 16. Sistema de Feedback e Mensagens Úteis

- **Toast**: Confirmação rápida e transitória (`"Fatura salva com sucesso!"`).
- **Inline Alert**: Problema contextual associado a um campo ou seção.
- **Alert Dialog**: Confirmação de ações críticas irreversíveis (`"Excluir cliente?"`).
- **Mensagem de Erro em 3 Partes**:
  1. *O que aconteceu?*
  2. *Por que aconteceu?*
  3. *Como resolver?*

---

## 17. Ícones, Acessibilidade e Responsividade

- **Lucide Icons**: Ícones semânticos consistentes com `aria-label` e tooltips.
- **Acessibilidade (WCAG 2.1 AA)**: 100% operável via teclado (`Tab`, `Enter`, `Espaço`, `Esc`, `Setas`), foco visível (`focus-visible:ring-2`), contraste mínimo 4.5:1, modais com focus trap e scroll lock.
- **Responsividade**: Mobile First com ergonomia do polegar, Bottom Sheets para modais no mobile e cards verticais para tabelas.

---

## 18. Matriz Canônica de Componentes

### 18.1 Estrutura de Diretórios
```text
src/
├── components/
│   ├── ui/               # Primitivos shadcn/ui (button, dialog, input, select, sheet, table, tabs, tooltip)
│   ├── layout/           # AppShell, Sidebar, Header, Breadcrumbs, PageHeader
│   ├── navigation/       # ModuloNav, TabNav, SubtabNav
│   ├── forms/            # CurrencyInput, MaskedInput, FormSection, SelectContextual
│   ├── tables/           # DataTableBase, PaginationControl, TableFilterDrawer
│   ├── feedback/         # Skeletons, EmptyState, InlineAlert, OfflineNotice, ToastProvider
│   ├── dashboard/        # KpiCard, ChartCard, TrendIndicator, DrillDownDrawer
│   └── shared/           # MaskedValue, StatusBadge, ConfirmDialog, ThemeToggle
│
└── modulos/              # Módulos de domínio autônomos (< 300 linhas por arquivo)
    └── faturamento/
        ├── paginas/
        ├── componentes/
        ├── hooks/
        └── servicos/
```

### 18.2 Catálogo de Componentes Empresariais Reutilizáveis
- `TabelaDados`: Listagem completa com busca debounce, filtros, ordenação e paginação.
- `FiltrosTabela`: Drawer lateral e pills rápidas de filtragem.
- `CabecalhoPagina`: Breadcrumbs, título substantivo, descrição e ação primária.
- `CartaoKpi`: Card métrico com variação temporal e gatilho de drill-down.
- `GraficoLinha` / `GraficoBarras` / `GraficoPizza`: Visualizações Recharts alimentadas com dados reais.
- `ModalCadastro`: Modal in-place para criação rápida de entidades.
- `DrawerDetalhes`: Painel lateral deslizante para inspeção aprofundada de registros.
- `SeletorEntidade` / `CadastroContextual`: Combobox com `[+ Cadastrar novo...]` e auto-seleção.
- `EstadoVazio` / `EstadoErro` / `EstadoCarregamento`: Telas de tratamento para os 9 estados.
- `ConfirmacaoExclusao`: Dialog modal para confirmação de ações destrutivas.
- `MenuAcoes`: Menu dropdown `[⋮]` para ações de linha em tabelas.
- `IndicadorStatus`: Badges com variantes semânticas (`sucesso`, `aviso`, `erro`, `neutro`).
- `ValorSensivel`: Mascaramento visual com botão `Mostrar` / `Ocultar`.


---

## 19. Frontend Foundation Checklist

Antes de considerar qualquer entrega concluída, valide o checklist normativo:

- [ ] 1. **App Shell**: Casca padronizada com Header, Sidebar e Breadcrumbs
- [ ] 2. **Sidebar**: Colapsável, com ícones, tooltips e permissões respeitadas
- [ ] 3. **Header**: Usuário, contexto organizacional, tema Light/Dark e busca
- [ ] 4. **Breadcrumb**: Trilha navegável refletindo a hierarquia real
- [ ] 5. **Navegação**: Hierarquia `Módulo ➔ Aba ➔ Subaba` sincronizada na URL
- [ ] 6. **Padrão de Página**: Breadcrumbs ➔ Page Header ➔ Filtros ➔ Conteúdo ➔ Paginação
- [ ] 7. **Modais & Drawers**: Superfície correta (Modal < 6 campos vs Drawer para detalhes)
- [ ] 8. **Cadastro Contextual**: Seleção com criação in-place sem perda de dados
- [ ] 9. **Ações Contextuais**: Agrupadas no menu `[⋮]` com aria-labels
- [ ] 10. **Valores Sensíveis**: Mascaramento visual com botão Mostrar/Ocultar
- [ ] 11. **KPIs & Dashboards**: KPIs acionáveis com drill-down e gráficos de dados reais
- [ ] 12. **Tabelas**: Busca debounce 300ms, paginação, filtros e Mobile Cards
- [ ] 13. **Formulários**: React Hook Form + Zod, validação de borda e mensagens em 3 partes
- [ ] 14. **Os 9 Estados**: Default, Loading, Success, Empty, Error, Disabled, Readonly, Denied, Offline
- [ ] 15. **Feedback**: Toasts de confirmação e alertas explicativos
- [ ] 16. **Permissões**: UI adaptativa e segurança validada no backend
- [ ] 17. **Configurações**: Organizadas em abas descobríveis
- [ ] 18. **Responsividade**: Mobile, Tablet e Desktop desde a primeira entrega
- [ ] 19. **Acessibilidade**: WCAG 2.1 AA, teclado 100%, foco visível e ARIA
- [ ] 20. **Performance**: Code splitting, virtualização, debounce e sem re-renders inúteis
- [ ] 21. **Light/Dark Mode**: Contraste perfeito nos dois temas
- [ ] 22. **Limite de Arquivos**: Código coeso com arquivos < 300 linhas (máx 500)


