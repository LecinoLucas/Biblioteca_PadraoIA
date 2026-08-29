# Diretrizes de Navegação e Hierarquia de Telas

> **Padrão**: Lucas Engineering Standard (LES) — Frontend

---

## 1. Princípio da Navegação Modular

A navegação deve refletir a arquitetura modular do backend. Não sobrecarregue a Sidebar com dezenas de itens soltos.

### 1.1 Hierarquia em 3 Níveis
```text
1. MÓDULO (Sidebar): Financeiro
      │
      ├── 2. ABA (Tabs de Topo): Conciliação Bancária
      │         │
      │         ├── 3. SUBABA (Pills/Subtabs): Extrato
      │         ├── 3. SUBABA: Pendências
      │         ├── 3. SUBABA: Divergências
      │         └── 3. SUBABA: Histórico
      │
      └── 2. ABA: Faturas a Receber
```

---

## 2. Regras de Usabilidade para Abas (Tabs)

- As abas representam visões complementares de um mesmo domínio.
- A troca de abas deve ser instantânea (via rotas de subpasta ou query params: `?aba=divergencias`).
- O estado de filtros e paginação de uma aba não deve ser perdido ao alternar temporariamente para outra aba.

---

## 3. Menos Cliques para Tarefas Diárias

- As telas mais utilizadas de um módulo devem ser a primeira aba padrão.
- Evite aninhamentos com mais de 3 níveis de profundidade. Se uma tela exigir mais que 3 níveis, divida-a em submódulos ou use Drawers contextuais.
