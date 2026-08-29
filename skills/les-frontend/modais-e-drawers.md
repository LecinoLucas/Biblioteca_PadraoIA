# Matriz de Decisão: Modal vs Drawer vs Página

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Matriz Comparativa

```text
┌─────────────────┬─────────────────────────────────────────────────┬──────────────────────┐
│ SUPERFÍCIE      │ QUANDO UTILIZAR                                 │ DIMENSÕES RECOMEND.  │
├─────────────────┼─────────────────────────────────────────────────┼──────────────────────┤
│ MODAL / DIALOG  │ • Confirmações de ações destrutivas             │ max-w-md a max-w-lg  │
│                 │ • Cadastros rápidos e objetivos (< 6 campos)    │ Centralizado         │
│                 │ • Seletores e alertas críticos                  │                      │
├─────────────────┼─────────────────────────────────────────────────┼──────────────────────┤
│ DRAWER / SHEET  │ • Visualização de detalhes completos            │ w-[450px] a w-[650px]│
│                 │ • Históricos de alterações e auditoria          │ Ancorado à Direita   │
│                 │ • Painel avançado de filtros complexos          │                      │
│                 │ • Edição que requer visualização da lista       │                      │
├─────────────────┼─────────────────────────────────────────────────┼──────────────────────┤
│ PÁGINA          │ • Fluxos longos com múltiplos passos (Wizards) │ Largura total        │
│ DEDICADA        │ • Telas de configuração com sub-abas           │ com container        │
│                 │ • Operações que exigem concentração profunda    │                      │
└─────────────────┴─────────────────────────────────────────────────┴──────────────────────┘
```

---

## 2. Requisitos de Usabilidade e Acessibilidade
- **Tecla `Esc`**: Deve fechar o modal/drawer imediatamente (com alerta se houver dados preenchidos não salvos).
- **Focus Trap**: O foco do teclado fica confinado dentro da superfície aberta e retorna ao disparador original ao fechar.
- **Scroll Lock**: O scroll do fundo (`body`) é bloqueado enquanto a superfície estiver visível.
