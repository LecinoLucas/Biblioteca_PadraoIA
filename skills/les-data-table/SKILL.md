---
name: les-data-table
description: Padrão empresarial para tabelas de dados do LES. Define busca com debounce, ordenação, paginação, menu de ações contextuais, estados de carregamento e adaptação para Mobile Cards.
---

# Diretrizes de Tabelas de Dados no LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Template de Referência**: `templates/frontend/tabela-base.tsx`

---

## 1. Requisitos Obrigatórios para Tabelas Empresariais

Toda tabela no padrão LES deve contemplar:

1. **Busca com Debounce**: 300ms de atraso na digitação antes de chamar a API, poupando tráfego e renderizações.
2. **Filtros em Camadas**: Filtros frequentes como pills visíveis no topo; filtros avançados em Drawer lateral.
3. **Ordenação por Coluna**: Indicadores visuais nos cabeçalhos (`▲` / `▼`) com suporte a ordenação remota.
4. **Paginação Clara**: Exibição do total de registros (`Exibindo 1-20 de 450`) e controles de navegação acessíveis.
5. **Seleção em Lote**: Checkboxes para ações em massa (excluir, exportar, alterar status) quando aplicável.
6. **Ações de Linha no Menu `[⋮]`**: Botões de ação secundária agrupados no dropdown `[⋮]` para evitar poluição visual de múltiplos botões por linha.
7. **Skeletons Proporcionais**: Durante o carregamento, renderizar linhas de Skeleton que espelham o número de colunas.
8. **Empty State Útil**: Quando a tabela estiver vazia, exibir ilustração suave, mensagem explicativa e botão de ação primária (`[+ Criar primeiro registro]`).

---

## 2. Estratégia de Responsividade: Mobile Cards

Em telas menores (`< 768px`), o overflow horizontal cru (`overflow-x: auto`) prejudica a usabilidade operacional. 

**Solução Obrigatória**:
- Ocultar a tabela tradicional.
- Renderizar uma lista de **Cards Verticais** com os 3 campos mais relevantes em destaque e o menu `[⋮]` no topo do card.
- Manter paginação e busca ativas e funcionais.
