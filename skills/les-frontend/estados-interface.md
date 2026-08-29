# Diretrizes dos 8 Estados de Interface Obrigatórios

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Cobertura Completa de Estados

Toda tela, tabela ou formulário DEVE tratar explicitamente os seguintes 8 estados:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                         OS 8 ESTADOS DO LES                            │
├───────────────────┬────────────────────────────────────────────────────┤
│ 1. DEFAULT        │ Interface pronta para interação normal.            │
│ 2. LOADING        │ Skeletons proporcionais (sem spinners bloqueantes).│
│ 3. SUCCESS        │ Feedback de êxito visual claro (toasts, badges).   │
│ 4. EMPTY          │ Ilustração, mensagem amigável e botão de ação.     │
│ 5. ERROR          │ Mensagem compreensível + botão de tentar de novo.  │
│ 6. DISABLED       │ Elemento visualmente inativo durante processamento.│
│ 7. READONLY       │ Modo somente leitura sem inputs editáveis.         │
│ 8. PERMISSION_DENIED | Bloqueio claro com mensagem de contato com admin.│
└───────────────────┴────────────────────────────────────────────────────┘
```

---

## 2. Especificação do Empty State (Estado Vazio)

Quando uma consulta retornar zero registros:
- Exibir ícone temático suave.
- Título amigável (`"Nenhuma fatura encontrada"`).
- Subtítulo orientativo (`"Você ainda não emitiu faturas neste período ou os filtros aplicados não retornaram resultados."`).
- Botão de Ação Primária (`[+ Emitir Primeira Fatura]` ou `[Limpar Filtros]`).
