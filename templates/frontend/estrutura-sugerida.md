# Estrutura de Diretórios Recomendada para Frontend (React/Next.js)

```text
src/
├── app/                      # Rotas e páginas do Next.js (App Router)
│   ├── (autenticacao)/
│   │   └── login/page.tsx
│   └── (dashboard)/
│       └── faturamento/page.tsx
├── components/
│   ├── ui/                   # Componentes primitivos do shadcn/ui (Button, Dialog, Input...)
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   └── input.tsx
│   └── compartilhados/       # Componentes de layout e blocos reutilizáveis
│       ├── cabecalho.tsx
│       ├── barra-lateral.tsx
│       ├── estado-vazio.tsx
│       └── estado-carregamento.tsx
├── hooks/                    # Custom hooks e React Query hooks
│   └── use-faturamento.ts
├── servicos/                 # Clientes de API e comunicação HTTP
│   └── api-cliente.ts
├── tipos/                    # Definições de tipos e interfaces de negócio
│   └── faturamento.tipos.ts
└── lib/                      # Utilitários de classes e formatação (cn, formatadores)
    └── utils.ts
```
