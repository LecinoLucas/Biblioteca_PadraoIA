---
name: les-component-architecture
description: Padrão arquitetural de componentes do LES. Define a organização de camadas, limites de responsabilidade, regra de seleção e divisão de arquivos para evitar arquivos-deus.
---

# Arquitetura de Componentes do LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Regra Canônica**: *"Duplicação visual ou funcional sem justificativa é considerada falha arquitetural."*

---

## 1. Separação Estrita de Camadas

O frontend deve ser estruturado em camadas claras e com responsabilidade única:

```text
src/
├── components/
│   ├── ui/               # 1. Primitivos shadcn/ui (Button, Dialog, Input, Select, Sheet, Tooltip)
│   ├── layout/           # 2. Layouts e Casca (AppShell, Sidebar, Header, Breadcrumbs, PageHeader)
│   ├── forms/            # 3. Componentes de Formulário (CurrencyInput, MaskedInput, SelectContextual)
│   ├── tables/           # 4. Componentes Tabulares (DataTableBase, PaginationControl, TableFilterDrawer)
│   ├── feedback/         # 5. Estados e Feedback (Skeletons, EmptyState, InlineAlert, OfflineNotice)
│   ├── dashboard/        # 6. Métricas e KPIs (KpiCard, TrendIndicator, ChartWrapper, DrillDownDrawer)
│   └── shared/           # 7. Utilitários Visuais (MaskedValue, StatusBadge, ConfirmDialog, ThemeToggle)
│
├── hooks/                # 8. Custom Hooks reutilizáveis (useDebounce, usePermission, useLocalStorage)
├── lib/ / utils/         # 9. Funções utilitárias puras (formatadores, validadores, cn)
├── types/                # 10. Tipos TypeScript globais compartilhados
│
└── modulos/              # 11. Módulos de Domínio Autônomos
    └── faturamento/
        ├── paginas/      # Páginas que compõem a rota (FaturasPage.tsx, NovaFaturaPage.tsx)
        ├── componentes/  # Componentes específicos deste domínio (FaturaResumoCard.tsx)
        ├── hooks/        # Hooks de orquestração do módulo (useFaturas.ts)
        ├── schemas/      # Schemas Zod de validação (faturaSchema.ts)
        └── servicos/     # Chamadas de API tipadas (faturaServico.ts)
```

---

## 2. Regra de Seleção e Reutilização de Componentes

Ao conceber qualquer elemento visual, siga estritamente a sequência:

```text
1. Inspecionar shadcn/ui existente (@/components/ui/)
       ↓ (se não existir componente primitivo)
2. Inspecionar componentes compartilhados (@/components/forms/, tables/, feedback/)
       ↓ (se precisar combinar elementos)
3. Compor a partir de componentes existentes
       ↓ (se a regra for 100% exclusiva de um módulo)
4. Criar Componente de Domínio em modulos/<modulo>/componentes/
       ↓ (apenas como último recurso estritamente justificado)
5. Criar CSS Customizado (via tokens semânticos do Tailwind)
```

---

## 3. Prevenção a "Arquivos-Deus" e Limite de Linhas

- **Limite Recomendado**: Máximo de **300 linhas** por arquivo.
- **Limite Absoluto**: Nenhum arquivo deve ultrapassar **500 linhas**.
- **Regras para Divisão Preventiva**:
  1. Se uma página `.tsx` contiver formulário longo, extrair o formulário para `componentes/FormularioX.tsx`.
  2. Se uma tabela tiver colunas e ações complexas, extrair a definição das colunas e o menu de ações para arquivos separados (`colunasTabelaX.tsx`, `AcoesTabelaX.tsx`).
  3. Se houver lógica de estado e chamadas de API acumuladas, extrair para um hook (`useModuloX.ts`).
  4. Extrair schemas de validação Zod para a pasta `schemas/`.
