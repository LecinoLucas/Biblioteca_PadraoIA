# Arquitetura de Componentes e Estrutura de Pastas

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Estrutura Canônica de Diretórios

```text
src/
├── componentes/
│   ├── ui/               # Componentes primitivos shadcn/ui (Button, Dialog, Input, Select)
│   ├── layout/           # AppShell, Sidebar, Header, Breadcrumbs, PageHeader
│   ├── formularios/      # CurrencyInput, MaskedInput, FormSection, SelectContextual
│   ├── tabelas/          # DataTableBase, PaginationControl, TableFilterDrawer
│   ├── modais/           # ModalBase, DrawerBase, AlertConfirmDialog
│   ├── feedback/         # Skeletons, EmptyState, InlineAlert, OfflineNotice
│   └── dominio/          # Componentes compartilhados acoplados a entidades de negócio
│
├── modulos/              # Módulos de domínio autônomos
│   └── faturamento/
│       ├── paginas/
│       │   └── FaturasPagina.tsx
│       ├── componentes/
│       │   ├── FaturasTabela.tsx
│       │   ├── FaturaDetalhesDrawer.tsx
│       │   └── FaturaModalCadastro.tsx
│       ├── hooks/
│       │   └── useFaturas.ts
│       └── servicos/
│           └── faturamento-api.ts
```

---

## 2. Regras de Engenharia
- **Limite de Linhas**: Máximo 300 linhas por componente (máx absoluto 500).
- **Isolamento de Responsabilidade**: Componentes visuais não fazem queries diretas de banco; consomem *custom hooks* ou serviços de API tipados.
