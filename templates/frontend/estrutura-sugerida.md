# Estrutura Canônica de Diretórios para Frontend (LES Frontend & UX 2.0)

```text
src/
├── app/ (ou paginas/)        # Rotas da aplicação (Next.js App Router / React Router)
│   ├── (autenticacao)/
│   │   └── login/page.tsx
│   └── (dashboard)/
│       ├── layout.tsx         # AppShell corporativo com Sidebar e Header
│       └── financeiro/page.tsx
│
├── componentes/              # Design System e biblioteca de UI
│   ├── ui/                   # Primitivos shadcn/ui (Button, Dialog, Input, Select, Sheet)
│   ├── layout/               # AppShell, Sidebar, Header, Breadcrumbs, PageHeader
│   ├── formularios/          # CurrencyInput, MaskedInput, FormSection, SelectContextual
│   ├── tabelas/              # DataTableBase, PaginationControl, TableFilterDrawer
│   ├── modais/               # ModalBase, DrawerBase, AlertConfirmDialog
│   ├── feedback/             # Skeletons, EmptyState, InlineAlert, OfflineNotice
│   └── dominio/              # Componentes de negócio compartilhados (ex: ClienteSeletor)
│
├── modulos/                  # Módulos de domínio autônomos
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
│
├── hooks/                    # Hooks transversais de infraestrutura (useAuth, useTheme, useDebounce)
├── servicos/                 # Cliente HTTP base com interceptors e correlationId
├── tipos/                    # DTOs e contratos de resposta padronizados
└── lib/                      # Utilitários de Tailwind/shadcn (cn, formatadores monetários)
```

