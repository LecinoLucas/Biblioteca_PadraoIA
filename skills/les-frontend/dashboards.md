# Diretrizes de Dashboards e Gráficos Empresariais

> **Padrão**: Lucas Engineering Standard (LES) — Frontend  
> **Biblioteca Recomendada**: Recharts / Tremor

---

## 1. Princípios de UX para Dashboards

1. **KPIs Acionáveis e Interativos**: Cards de métricas não devem ser estáticos. Ao clicar em um KPI, abrir Drawer de detalhes ou filtrar a listagem abaixo.
2. **Variação Comparativa**: Exibir sempre a variação percentual em relação ao período anterior (`↑ 12% vs mês anterior`).
3. **Gráficos que Respondem Perguntas de Negócio**:
   - *Linha / Área*: Evolução temporal (Faturamento ao longo dos meses).
   - *Barra*: Comparações categóricas (Vendas por filial ou produto).
   - *Donut / Pizza*: Distribuição proporcional (apenas com menos de 5 categorias).
4. **Proibição de Dados Falsos em Produção**: Nunca gere números aleatórios para simular funcionalidades.

---

## 2. Anatomia de um Card de KPI

```text
┌────────────────────────────────────────┐
│ Receita Total             [ℹ️ Tooltip] │
│ R$ 1.284.950,00                        │
│ 🟢 +14.2% em relação ao mês anterior   │
└────────────────────────────────────────┘
```
