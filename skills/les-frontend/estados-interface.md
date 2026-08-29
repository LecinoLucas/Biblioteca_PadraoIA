# Diretrizes dos 9 Estados de Interface Obrigatórios

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Cobertura Completa de Estados

Toda tela, tabela, card ou formulário DEVE tratar explicitamente os seguintes **9 estados**:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                         OS 9 ESTADOS DO LES                            │
├──────────────────────┬─────────────────────────────────────────────────┤
│ 1. DEFAULT           │ Interface pronta para interação normal.         │
│ 2. LOADING           │ Skeletons proporcionais (sem spinners bloqueantes).│
│ 3. SUCCESS           │ Feedback de êxito visual claro (toasts, badges).│
│ 4. EMPTY             │ Ilustração, mensagem amigável e botão de ação.  │
│ 5. ERROR             │ Mensagem contextual + botão de tentar de novo.  │
│ 6. DISABLED          │ Elemento inativo durante envio/processamento.   │
│ 7. READONLY          │ Modo visualização para perfis sem permissão.    │
│ 8. PERMISSION_DENIED │ Bloqueio claro orientando contato com admin.    │
│ 9. OFFLINE/UNAVAILABLE│ Aviso de conexão instável ou serviço indisponível.│
└──────────────────────┴─────────────────────────────────────────────────┘
```

---

## 2. Especificações de UX por Estado

### 2.1 Estado Vazio (Empty State)
Quando uma consulta retornar zero registros:
- Exibir ícone temático suave e centrado.
- Título amigável e claro (`"Nenhuma fatura encontrada"`).
- Subtítulo orientativo (`"Você ainda não emitiu faturas neste período ou os filtros aplicados não retornaram resultados."`).
- Botão de Ação Primária (`[+ Emitir Primeira Fatura]` ou `[Limpar Filtros]`).

### 2.2 Estado de Carregamento (Loading Skeleton)
- Proibido usar spinners que bloqueiem a tela toda.
- Utilizar **Skeleton Loaders** com dimensões e posições idênticas às linhas de tabela, cards ou inputs reais.

### 2.3 Estado de Permissão Negada (Permission Denied)
- Renderizar mensagem clara de ausência de permissão (`"Acesso Restrito"`).
- Orientar o usuário a solicitar acesso ao administrador ou exibir botão de retorno ao Dashboard.

### 2.4 Estado Offline / Indisponível (Offline / Unavailable)
- Exibir banner no topo ou card de alerta suave indicando perda momentânea de conexão ou instabilidade de serviço, com botão de reconectar.

