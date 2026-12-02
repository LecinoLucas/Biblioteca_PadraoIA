# Contrato Visual Padrão de Página (Page Layout)

> **Padrão**: Lucas Engineering Standard (LES) — Frontend & UX 2.0

---

## 1. Anatomia Vertical de uma Página Padrão

```text
┌────────────────────────────────────────────────────────────────────────┐
│ 1. BREADCRUMB: Início / Vendas / Clientes                              │
├────────────────────────────────────────────────────────────────────────┤
│ 2. PAGE HEADER                                                         │
│    Clientes Cadastrados                       [+ Cadastrar Cliente]    │
│    Consulte, filtre e gerencie a base de clientes da empresa.          │
├────────────────────────────────────────────────────────────────────────┤
│ 3. BARRA DE FILTROS & BUSCA RÁPIDA                                     │
│    [🔍 Buscar por nome, CPF/CNPJ...]   [Status: Todos ▼]   [Filtros]  │
├────────────────────────────────────────────────────────────────────────┤
│ 4. CONTEÚDO PRINCIPAL (Tabela / Cards / Grade de Dados)                │
│    (Renderiza os 9 estados: Default, Loading, Empty, Error, etc.)      │
├────────────────────────────────────────────────────────────────────────┤
│ 5. CONTROLE DE PAGINAÇÃO                                               │
│    Exibindo 1-20 de 450 clientes         [◀ Anterior] [1] [2] [Próximo ▶]│
└────────────────────────────────────────────────────────────────────────┘
```
