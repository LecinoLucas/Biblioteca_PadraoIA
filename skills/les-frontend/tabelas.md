# Diretrizes de Tabelas, Listagens e Paginação

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Anatomia Completa de uma Tabela no LES

```text
┌────────────────────────────────────────────────────────────────────────┐
│ [🔍 Buscar por nome, documento ou código...]   [Filtros (2) ▼] [Exportar]│
├────────────────────────────────────────────────────────────────────────┤
│ ☐ | Nome Cliente     | CPF/CNPJ          | Status  | Vencimento | Ações│
├────────────────────────────────────────────────────────────────────────┤
│ ☐ | Hospital Central | 12.345.678/0001-90| [Ativo] | 15/09/2026 | [⋮]  │
│ ☐ | Farmácia Popular | 98.765.432/0001-10| [Pendente]| 20/09/2026 | [⋮]  │
│ ☐ | Clínica Bem Estar| 45.678.901/0001-20| [Inativo]| 01/08/2026 | [⋮]  │
├────────────────────────────────────────────────────────────────────────┤
│ Exibindo 1-20 de 450 registros           [◀ Anterior] [1] [2] [3] [Próximo ▶]│
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Requisitos Obrigatórios de Listagens

1. **Busca com Debounce**: O campo de busca de texto deve aplicar debounce de **300ms** antes de disparar requisição à API.
2. **Filtros Rápidos e Painel Avançado**:
   - Filtros frequentes ficam em pills visíveis (`Status: Todos ▼`).
   - Filtros secundários ficam em um Drawer lateral acionado pelo botão `[Filtros]`.
3. **Paginação Obrigatória**:
   - Sempre informar o total de registros (`Exibindo X-Y de Z`).
   - Seletor de limite por página (`20`, `50`, `100`).
4. **Ações Contextuais `[⋮]`**:
   - Menu dropdown contendo: Visualizar Detalhes, Editar, Duplicar, Exportar e Excluir.
5. **Ordenação por Coluna**: Cabeçalhos clicáveis com indicadores visuais (`▲` / `▼`).

---

## 3. Adaptação Mobile (Table ➔ Cards)

Em telas menores (< 768px), tabelas com muitas colunas **NÃO DEVEM** depender apenas de scroll horizontal. A listagem deve se transformar em **Cards Verticais**:

```text
┌──────────────────────────────────────────┐
│ Hospital Central                    [⋮] │
│ 12.345.678/0001-90                       │
│ Status: [Ativo]   Vencimento: 15/09/2026 │
└──────────────────────────────────────────┘
```
