---
name: les-dashboard
description: Padrão empresarial para dashboards, KPIs acionáveis e visualização de dados do LES. Garante que métricas e gráficos apoiem decisões reais de negócio sem poluição visual.
---

# Diretrizes de Dashboards e Métricas no LES

> **Padrão**: Lucas Engineering Standard (LES) — Frontend Foundation 2.1  
> **Pergunta Obrigatória**: *"Qual decisão o usuário consegue tomar olhando este gráfico ou KPI?"*

---

## 1. Princípios de Usabilidade para Dashboards

1. **Decisão Antes de Decoração**: Todo card, KPI ou gráfico DEVE apoiar diretamente uma tomada de decisão operacional ou estratégica. Gráficos puramente decorativos são proibidos.
2. **Dados Reais e Confiáveis**: Proibido utilizar geradores aleatórios (`Math.random()`) em interfaces produtivas. Em desenvolvimento, utilize mocks realistas estruturados.
3. **Carregamento com Skeletons**: Dashboards devem usar Skeleton Loaders correspondentes ao grid final para evitar layout shifts bruscos.

---

## 2. Anatomia do Cartão de KPI Acionável

```text
┌────────────────────────────────────────────────────────┐
│ RECEITA TOTAL LIQUIDA                     [ ℹ ] [ > ]  │
│ R$ 1.450.280,50                                        │
│ ↑ +12.4% vs mês anterior                               │
└────────────────────────────────────────────────────────┘
```

- **Título**: Descritor curto em caixa alta sutil.
- **Valor Formatado**: Tipografia destacada, com suporte a mascaramento de valores sensíveis (`ValorSensivel`).
- **Comparativo Temporal**: Variação percentual explícita com indicador de direção e cor semântica (Verde para favorável, Vermelho para desfavorável).
- **Ação de Drill-Down**: Ao clicar no KPI, abrir Drawer lateral contendo o detalhamento dos registros e atalho para a listagem completa filtrada.

---

## 3. Matriz de Escolha de Gráficos (Recharts)

| Tipo de Gráfico | Cenário de Uso Recomendado | Quando NÃO Usar |
| :--- | :--- | :--- |
| **Linhas / Áreas** | Evolução contínua ao longo do tempo (ex: receita diária nos últimos 30 dias). | Comparações de categorias pontuais. |
| **Barras Verticais** | Comparação entre categorias discretas (ex: vendas por vendedor). | Séries temporais muito longas (> 50 pontos). |
| **Barras Horizontais** | Rankings com rótulos de texto longos (ex: top 10 produtos mais vendidos). | Poucos dados (< 3 itens). |
| **Donut / Distribuição** | Proporção percentual de um total. **Máximo de 5 fatias**. | Séries com muitas categorias ou valores próximos. |
| **Tabela Analítica** | Exibição de dados consolidados com múltiplas colunas e ordenação. | Quando uma visualização gráfica for mais clara. |
