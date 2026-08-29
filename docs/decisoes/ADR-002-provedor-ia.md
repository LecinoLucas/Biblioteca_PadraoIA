# ADR-002: Arquitetura de IA como Provider Desacoplado

- **Status**: Aceito
- **Data**: 2026-08-29
- **Autores**: Lucas Engineering Standard Contributors
- **Módulo**: Integração de IA

---

## 1. Contexto
A rápida evolução dos modelos de linguagem (Gemini, Claude, OpenAI) torna o acoplamento de código a uma única API proprietária um risco estratégico e operacional de dependência e disponibilidade.

## 2. Alternativas Avaliadas
- **Chamada Direta à API do Fornecedor**: Implementação rápida, porém com alto acoplamento e impossibilidade de fallback dinâmico.
- **Interface Provider com Adapters**: Camada intermediária que padroniza requisições e suporta fallback transparente.

## 3. Decisão
Adotamos a interface `ProvedorIA` desacoplada com adapters concretos para cada fornecedor, timeouts rígidos, controle de custos (FinOps) e fallback automático.

## 4. Consequências
- **Positivas**: Liberdade para trocar de modelo, resiliência contra indisponibilidade de um provedor, controle centralizado de gastos.
- **Negativas**: Necessidade de normalizar formatos de resposta e parâmetros específicos de cada modelo.
